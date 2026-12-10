import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import type { User } from "@supabase/supabase-js";

export default async function Account(){
  let user: User | null = null;
  let connectionError = "";
  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();
    if (error) connectionError = error.message;
    user = data?.user ?? null;
  } catch (error) {
    connectionError = error instanceof Error ? error.message : "Could not connect to the account service.";
  }

  if (!user && !connectionError) redirect("/login");
  const displayName = typeof user?.user_metadata?.display_name === "string" ? user.user_metadata.display_name : "";
  const firstName = displayName.trim().split(/\s+/)[0] || "there";

  return <main className="min-h-screen bg-[#f4f7ff]">
    <header className="bg-white border-b border-blue-100">
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        <Link href="/" aria-label="SiteMarket home"><Image src="/sitemarket-logo.svg" alt="SiteMarket — Digital Product Hub" width={210} height={70} priority style={{width:210,height:"auto"}} /></Link>
        <div className="flex gap-4 items-center text-sm font-semibold"><Link href="/marketplace" className="text-slate-600 hover:text-blue-700">Marketplace</Link>{user ? <form action="/auth/signout" method="post"><button className="text-red-600">Sign out</button></form> : <Link href="/login" className="text-blue-700">Sign in</Link>}</div>
      </div>
    </header>
    <div className="max-w-6xl mx-auto p-5 md:p-8">
      {connectionError ? <section className="max-w-2xl mx-auto mt-12 bg-white border border-amber-200 rounded-3xl p-7 shadow-sm">
        <p className="text-xs tracking-widest font-bold text-amber-700">ACCOUNT CONNECTION ISSUE</p>
        <h1 className="text-2xl font-black mt-3">We couldn’t load your account</h1>
        <p className="text-slate-600 mt-2">Your account page is available, but we couldn’t verify your sign-in session with the account service.</p>
        <p className="text-sm bg-amber-50 text-amber-900 rounded-xl p-3 mt-4 break-words">{connectionError}</p>
        <p className="text-sm text-slate-500 mt-4">Please check that the Supabase project is active and that NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY are set correctly in Vercel for Production. After changing them, redeploy the site.</p>
        <div className="flex gap-3 mt-6"><Link href="/account" className="rounded-xl bg-blue-700 text-white px-5 py-3 font-bold">Try again</Link><Link href="/login" className="rounded-xl border px-5 py-3 font-bold">Back to sign in</Link></div>
      </section> : <><section className="rounded-3xl p-7 md:p-9 text-white" style={{background:"linear-gradient(120deg,#10265b,#2457d6)"}}>
        <p className="text-xs tracking-[.2em] font-bold text-cyan-200">YOUR SITEmARKET SPACE</p>
        <h1 className="text-3xl md:text-4xl font-black mt-3">Welcome back, {firstName}.</h1>
        <p className="text-blue-100 mt-2">{user?.email} · Your personal marketplace account</p>
      </section>
      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {[["My purchases","Your purchased resources","/account"],["Wishlist","Saved products","/marketplace"],["Seller workspace","Manage your creator journey","/seller/dashboard"],["Affiliate workspace","Explore partner tools","/affiliate/dashboard"]].map(([title,desc,href])=><Link key={title} href={href} className="bg-white border border-blue-100 rounded-2xl p-5 hover:shadow-md hover:border-blue-300 transition"><p className="font-bold text-lg">{title}</p><p className="text-sm text-slate-500 mt-2">{desc}</p><span className="text-sm text-blue-700 font-bold inline-block mt-5">View space →</span></Link>)}
      </section>
      <section className="bg-white border border-blue-100 rounded-2xl p-6 mt-6">
        <h2 className="font-black text-xl">Your account</h2><p className="text-sm text-slate-500 mt-2">Keep your account up to date and discover resources for your next project.</p>
        <div className="flex flex-wrap gap-3 mt-5"><Link href="/marketplace" className="rounded-xl bg-blue-700 text-white px-5 py-3 font-bold">Explore marketplace</Link><Link href="/seller/dashboard" className="rounded-xl border border-blue-200 px-5 py-3 font-bold text-blue-700">Seller workspace</Link></div>
      </section></>}
    </div>
  </main>;
}
