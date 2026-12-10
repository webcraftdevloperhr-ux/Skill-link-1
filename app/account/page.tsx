import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
export default async function Account(){
 const supabase=await createClient();
 const {data:{user}}=await supabase.auth.getUser();
 if(!user) redirect("/login");
 const displayName = typeof user.user_metadata?.display_name === "string" ? user.user_metadata.display_name : "";
 return <main className="min-h-screen bg-[#f5f8ff] p-6"><div className="max-w-4xl mx-auto"><Link href="/" className="font-black text-2xl text-blue-700">✦ SiteMarket</Link><section className="bg-white border rounded-3xl p-8 mt-9"><p className="text-xs tracking-widest text-blue-600 font-bold">YOUR ACCOUNT</p><h1 className="text-3xl font-black mt-2">Welcome{displayName ? ", "+displayName : ""}.</h1><p className="text-slate-500 mt-2">{user.email}</p><div className="grid sm:grid-cols-2 gap-4 mt-8"><Link href="/marketplace" className="border rounded-2xl p-5 font-bold hover:border-blue-400">Explore marketplace →</Link><Link href="/seller/register" className="border rounded-2xl p-5 font-bold hover:border-blue-400">Become a seller →</Link></div><form action="/auth/signout" method="post" className="mt-8"><button className="text-sm text-red-600 font-semibold">Sign out</button></form></section></div></main>;
}