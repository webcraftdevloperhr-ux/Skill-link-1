import Link from "next/link";
import type { ReactNode } from "react";

type ModuleItem={title:string;description:string;href?:string;status?:string};
export function Workspace({kind,title,description,email,modules,notice,children}:{kind:string;title:string;description:string;email:string;modules:ModuleItem[];notice:string;children?:ReactNode}){
 return <main className="min-h-screen bg-[#090909] text-[#f5f0e5]">
  <header className="border-b border-[#c5a15a33] bg-[#101010]"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
   <Link href="/" className="text-xl font-black tracking-tight text-[#e4c47b]">SiteMarket<span className="text-[#f5f0e5]">.</span></Link>
   <nav className="flex items-center gap-4 text-sm"><Link href="/marketplace" className="text-[#c9c0ae] hover:text-[#e4c47b]">Marketplace</Link><form action="/auth/signout" method="post"><button className="font-semibold text-[#e4c47b]">Sign out</button></form></nav>
  </div></header>
  <div className="mx-auto max-w-7xl px-5 py-8 md:py-12">
   <div className="mb-8 flex flex-wrap items-end justify-between gap-5"><div><p className="mb-3 text-[11px] font-extrabold uppercase tracking-[.24em] text-[#d6b66f]">{kind} workspace</p><h1 className="text-3xl font-black tracking-tight md:text-5xl">{title}</h1><p className="mt-3 max-w-2xl text-sm leading-7 text-[#b8b0a2] md:text-base">{description}</p></div><div className="rounded-2xl border border-[#c5a15a44] bg-[#17140e] px-4 py-3"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-[#b99a5c]">Signed in as</p><p className="mt-1 max-w-[260px] truncate text-sm font-semibold text-[#f5f0e5]">{email}</p></div></div>
   <section className="mb-7 rounded-2xl border border-[#c5a15a55] bg-gradient-to-r from-[#211b10] to-[#121212] p-5 md:p-6"><p className="text-sm font-bold text-[#e4c47b]">Workspace setup</p><p className="mt-2 text-sm leading-7 text-[#c7bdab]">{notice}</p></section>
   {children}
   <div className="mb-3 flex items-end justify-between gap-4"><div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#b99a5c]">Workspace navigation</p><h2 className="mt-2 text-2xl font-extrabold">Your tools and sections</h2></div></div>
   <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">{modules.map((m,i)=><article key={m.title} className="group rounded-2xl border border-[#c5a15a33] bg-[#141414] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#d6b66f] hover:shadow-[0_18px_40px_#0008]"><div className="flex items-start justify-between gap-3"><div><p className="text-[10px] font-bold uppercase tracking-[.2em] text-[#b99a5c]">0{i+1}</p><h3 className="mt-3 text-lg font-bold text-[#f5f0e5]">{m.title}</h3></div><span className="rounded-full border border-[#c5a15a44] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#d6b66f]">{m.status||"Coming soon"}</span></div><p className="mt-3 min-h-12 text-sm leading-6 text-[#aaa294]">{m.description}</p>{m.href?<Link href={m.href} className="mt-5 inline-flex text-sm font-bold text-[#e4c47b] hover:text-white">Open section <span className="ml-2">↗</span></Link>:<p className="mt-5 text-xs font-semibold text-[#756d60]">Available after setup</p>}</article>)}</section>
   <footer className="mt-12 border-t border-[#c5a15a2b] pt-5 text-xs text-[#80796d]">SiteMarket · Digital Product Hub <span className="float-right">A workspace for your next move.</span></footer>
  </div>
 </main>
}
