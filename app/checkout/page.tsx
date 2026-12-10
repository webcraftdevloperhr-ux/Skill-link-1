import { redirect } from "next/navigation";
import CheckoutClient from "./checkout-client";
import { createClient } from "@/lib/supabase/server";

export default async function CheckoutPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=%2Fcheckout");
  const name = typeof user.user_metadata?.display_name === "string" ? user.user_metadata.display_name : "";
  return <CheckoutClient email={user.email ?? ""} name={name} />;
}
