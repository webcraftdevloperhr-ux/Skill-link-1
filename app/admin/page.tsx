import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboard() {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getUser();
  if (error || !data.user) redirect("/login?next=%2Fadmin");

  const { data: roles, error: roleError } = await supabase
    .from("user_roles")
    .select("role")
    .eq("user_id", data.user.id);

  const isAdmin = !roleError && (roles ?? []).some(
    (entry) => entry.role === "admin" || entry.role === "super_admin"
  );

  if (!isAdmin) {
    return (
      <main className="min-h-screen bg-[#090909] px-5 py-10 text-[#f5f0e5]">
        <div className="mx-auto max-w-3xl rounded-3xl border border-[#c5a15a55] bg-[#141414] p-7 md:p-10">
          <p className="text-xs font-extrabold uppercase tracking-[.22em] text-[#d6b66f]">SiteMarket · Administration</p>
          <h1 className="mt-4 text-3xl font-black md:text-4xl">Admin access restricted</h1>
          <p className="mt-4 leading-7 text-[#b8b0a2]">This signed-in account does not have an administrator role.</p>
          <div className="mt-7 rounded-2xl border border-[#c5a15a33] bg-[#201a10] p-5">
            <h2 className="font-bold text-[#e4c47b]">Protected workspace</h2>
            <p className="mt-2 text-sm leading-7 text-[#c7bdab]">Administrator access is checked against the server-managed user_roles table. A profile field or browser-side UID cannot grant admin permissions.</p>
          </div>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/account" className="rounded-xl bg-[#d6b66f] px-5 py-3 font-bold text-[#17130b]">Back to my account</Link>
            <Link href="/marketplace" className="rounded-xl border border-[#c5a15a55] px-5 py-3 font-bold text-[#e4c47b]">Visit marketplace</Link>
          </div>
        </div>
      </main>
    );
  }

  const modules = [
    ["Customers & accounts", "Review customer accounts and account status."],
    ["Seller verification", "Review seller applications before marketplace access."],
    ["Products & categories", "Moderate listings and organize the catalogue."],
    ["Orders & payments", "Review order and payment records after secure payment integration."],
    ["Affiliates & commissions", "Manage partner approvals and commission rules."],
    ["Payout requests", "Review payout requests with an auditable approval process."],
    ["Support & content", "Manage customer support and storefront content."],
    ["Reports & settings", "Review marketplace activity and platform configuration."]
  ];

  return (
    <main className="min-h-screen bg-[#090909] px-5 py-10 text-[#f5f0e5]">
      <div className="mx-auto max-w-6xl">
        <header className="rounded-3xl border border-[#c5a15a55] bg-[#141414] p-7 md:p-10">
          <p className="text-xs font-extrabold uppercase tracking-[.22em] text-[#d6b66f]">SiteMarket · Secure administration</p>
          <h1 className="mt-4 text-3xl font-black md:text-5xl">Admin workspace</h1>
          <p className="mt-3 text-[#b8b0a2]">Signed in as {data.user.email || "SiteMarket administrator"}.</p>
          <p className="mt-5 rounded-2xl border border-[#c5a15a33] bg-[#201a10] p-4 text-sm leading-7 text-[#e4c47b]">Your administrator role has been verified. The modules below are workspace entry points; operational management actions will activate as their secure backend workflows are implemented.</p>
        </header>
        <section className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {modules.map(([title, description]) => (
            <article key={title} className="rounded-2xl border border-[#c5a15a33] bg-[#141414] p-5">
              <h2 className="font-bold text-[#e4c47b]">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#b8b0a2]">{description}</p>
              <span className="mt-4 inline-flex rounded-full border border-[#c5a15a44] px-3 py-1 text-xs text-[#d6b66f]">Backend setup pending</span>
            </article>
          ))}
        </section>
        <div className="mt-8"><Link href="/account" className="inline-flex rounded-xl bg-[#d6b66f] px-5 py-3 font-bold text-[#17130b]">Back to account</Link></div>
      </div>
    </main>
  );
}
