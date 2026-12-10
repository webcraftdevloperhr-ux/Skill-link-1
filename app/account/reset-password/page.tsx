"use client";
import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
export default function ResetPassword(){const [password,setPassword]=useState("");const [message,setMessage]=useState("");const [busy,setBusy]=useState(false);
 async function submit(e:React.FormEvent){e.preventDefault();setBusy(true);setMessage("");try{const {error}=await createClient().auth.updateUser({password});if(error)throw error;setMessage("Password updated. You can now sign in.");}catch(err){setMessage(err instanceof Error?err.message:"Unable to update password.");}finally{setBusy(false);}}
 return <main className="min-h-screen bg-[#f5f8ff] grid place-items-center p-5"><section className="bg-white border rounded-3xl p-8 w-full max-w-md"><Link href="/" className="font-black text-2xl text-blue-700">✦ SiteMarket</Link><h1 className="text-2xl font-black mt-8">Choose a new password</h1><form onSubmit={submit} className="mt-6 space-y-4"><input required minLength={8} type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="New password" className="w-full border rounded-xl p-3"/><button disabled={busy} className="w-full bg-blue-700 text-white rounded-xl p-3 font-bold">{busy?"Saving…":"Update password"}</button></form>{message&&<p className="text-sm mt-4 text-blue-700">{message}</p>}</section></main>;
}