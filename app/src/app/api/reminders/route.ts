import { NextRequest } from "next/server";
import { createServiceClient } from "@/lib/supabase/server";
import { Resend } from "resend";
import { REMINDER_TYPES } from "@/lib/constants";

export async function GET(request: NextRequest) {
  const resend = new Resend(process.env.RESEND_API_KEY);

  const authHeader = request.headers.get("authorization");
  if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
    return Response.json({ error: "Unauthorized" }, { status: 401 });
  }

  const supabase = createServiceClient();
  const today = new Date();
  let totalSent = 0;

  for (const [reminderType, daysOut] of Object.entries(REMINDER_TYPES)) {
    const targetDate = new Date(today);
    targetDate.setDate(today.getDate() + daysOut);
    const targetDateStr = targetDate.toISOString().split("T")[0];

    const { data: cores } = await supabase
      .from("cores")
      .select(`
        id,
        part_name,
        supplier,
        deposit_amount,
        return_deadline,
        user_id,
        profiles!inner(email)
      `)
      .eq("status", "pending")
      .eq("return_deadline", targetDateStr);

    if (!cores || cores.length === 0) continue;

    for (const core of cores) {
      const { data: existing } = await supabase
        .from("reminders_sent")
        .select("id")
        .eq("core_id", core.id)
        .eq("reminder_type", reminderType)
        .single();

      if (existing) continue;

      const profile = core.profiles as unknown as { email: string };
      if (!profile?.email) continue;

      try {
        await resend.emails.send({
          from: "Core Cash <noreply@yourdomain.com>",
          to: profile.email,
          subject: `Core return due in ${daysOut} day${daysOut > 1 ? "s" : ""}: ${core.part_name}`,
          html: `
            <h2>Core Return Reminder</h2>
            <p>Your <strong>${core.part_name}</strong> core${core.supplier ? ` from ${core.supplier}` : ""} is due back in <strong>${daysOut} day${daysOut > 1 ? "s" : ""}</strong>.</p>
            <p><strong>Deposit at risk:</strong> $${Number(core.deposit_amount).toFixed(2)}</p>
            <p><strong>Return by:</strong> ${core.return_deadline}</p>
            <p>Don't lose this deposit — return the core today!</p>
            <hr>
            <p style="color: #666; font-size: 12px;">Sent by Core Cash</p>
          `,
        });

        await supabase.from("reminders_sent").insert({
          core_id: core.id,
          reminder_type: reminderType,
        });

        totalSent++;
      } catch (err) {
        console.error(`Failed to send reminder for core ${core.id}:`, err);
      }
    }
  }

  return Response.json({ sent: totalSent });
}
