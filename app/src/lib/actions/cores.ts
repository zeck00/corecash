"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { createCoreSchema, updateCoreSchema, refundSchema } from "@/lib/validators";

export async function createCore(formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const raw = {
    part_name: formData.get("part_name"),
    supplier: formData.get("supplier"),
    deposit_amount: formData.get("deposit_amount"),
    return_deadline: formData.get("return_deadline"),
    vin: formData.get("vin"),
    notes: formData.get("notes"),
  };

  const parsed = createCoreSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const { error } = await supabase.from("cores").insert({
    user_id: user.id,
    part_name: parsed.data.part_name,
    supplier: parsed.data.supplier || null,
    deposit_amount: parsed.data.deposit_amount,
    return_deadline: parsed.data.return_deadline.toISOString().split("T")[0],
    vin: parsed.data.vin || null,
    notes: parsed.data.notes || null,
  });

  if (error) {
    return { error: error.message };
  }

  redirect("/dashboard");
}

export async function updateCore(id: string, formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const raw = {
    part_name: formData.get("part_name"),
    supplier: formData.get("supplier"),
    deposit_amount: formData.get("deposit_amount"),
    return_deadline: formData.get("return_deadline"),
    vin: formData.get("vin"),
    notes: formData.get("notes"),
  };

  const parsed = updateCoreSchema.safeParse(raw);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const { error } = await supabase
    .from("cores")
    .update({
      part_name: parsed.data.part_name,
      supplier: parsed.data.supplier || null,
      deposit_amount: parsed.data.deposit_amount,
      return_deadline: parsed.data.return_deadline.toISOString().split("T")[0],
      vin: parsed.data.vin || null,
      notes: parsed.data.notes || null,
    })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) {
    return { error: error.message };
  }

  revalidatePath("/dashboard");
  redirect(`/cores/${id}`);
}

export async function markReturned(id: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { error } = await supabase
    .from("cores")
    .update({ status: "returned", returned_at: new Date().toISOString() })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) return { error: error.message };
  revalidatePath("/dashboard");
  revalidatePath(`/cores/${id}`);
}

export async function markRefunded(id: string, formData: FormData) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const parsed = refundSchema.safeParse({
    refund_amount: formData.get("refund_amount"),
  });
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const { error } = await supabase
    .from("cores")
    .update({
      status: "refunded",
      refund_amount: parsed.data.refund_amount,
      returned_at: new Date().toISOString(),
    })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) return { error: error.message };
  revalidatePath("/dashboard");
  revalidatePath(`/cores/${id}`);
}

export async function markDisputed(id: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { error } = await supabase
    .from("cores")
    .update({ status: "disputed" })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) return { error: error.message };
  revalidatePath("/dashboard");
  revalidatePath(`/cores/${id}`);
}

export async function markLost(id: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { error } = await supabase
    .from("cores")
    .update({ status: "lost" })
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) return { error: error.message };
  revalidatePath("/dashboard");
  revalidatePath(`/cores/${id}`);
}

export async function deleteCore(id: string) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { error } = await supabase
    .from("cores")
    .delete()
    .eq("id", id)
    .eq("user_id", user.id);

  if (error) return { error: error.message };
  redirect("/dashboard");
}
