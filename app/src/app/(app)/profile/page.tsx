import type { Metadata } from "next";
import { createClient } from "@/lib/supabase/server";
import { ProfileForm } from "./form";
import { logout } from "@/lib/actions/auth";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";

export const metadata: Metadata = {
  title: "Profile",
  robots: { index: false, follow: false },
};

export default async function ProfilePage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const { data: profile } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", user!.id)
    .single();

  return (
    <div>
      <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-stone-400 font-heading mb-1">
        Account
      </p>
      <h1 className="font-heading font-black text-xl tracking-tight mb-6">
        Profile
      </h1>

      <div className="rounded-md border-2 border-stone-200 bg-card p-4 mb-4">
        <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-stone-400 font-heading mb-3">
          Shop Details
        </p>
        <ProfileForm
          defaultValues={{
            shop_name: profile?.shop_name || "",
            email: user!.email || "",
          }}
        />
      </div>

      <form action={logout}>
        <Button
          variant="outline"
          className="w-full border-2 cursor-pointer text-xs font-bold uppercase tracking-wide text-stone-500 hover:text-stone-700"
          type="submit"
        >
          <LogOut className="h-3.5 w-3.5 mr-1.5" />
          Sign Out
        </Button>
      </form>
    </div>
  );
}
