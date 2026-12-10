"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";

type Item={slug:string;name:string;price:number;image:string;category:string};
export default function CheckoutClient({email,name}:{email:string;name:string}) {
  const [items,setItems]=useState<Item[]>([]);
  const [fullName,setFullName]=useState(name);
  const [contactEmail,setContactEmail]=useState(email);
  const [phone,setPhone]=useState("");
  const [coupon,setCoupon]=useState("");
  const [couponMessage,setCouponMessage]=useState("");
  useEffect(()=>{try{const parsed=JSON.parse(localStorage.getItem("sitemarket_cart")||"[]");setItems(Array.isArray(parsed)?parsed:[]);}catch{setItems([]);}},[]);
  const subtotal=useMemo(()=>items.reduce((sum,p)=>sum+(Number(p.price)||0),0),[items]);
  return <main className="min-h-screen bg-[#f4f7ff] text-slate-900">
    <header className="bg-white border-b border-blue-100"><div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between"><Link href="/" className="text-2xl font-black tracking-tight text-blue-800">SiteMarket</Link><div className="text-sm text-emerald-700 font-semibold">SECURE CHECKOUT</div></div></header>
    <div className="max-w-6xl mx-auto px-5 py-8 md:py-12">
      <Link href="/cart" className="text-sm text-blue-700 font-semibold">← Back to cart</Link>
      <div className="mt-5 mb-8"><p className="text-xs tracking-[.2em] text-blue-700 font-bold">REVIEW & PAYMENT</p><h1 className="text-3xl md:text-4xl font-black mt-2">Review your order</h1><p className="text-slate-500 mt-2">Your account is signed in. Confirm your contact details and review the order below.</p></div>
      {items.length===0?<section className="bg-white border rounded-3xl p-10 text-center"><div className="text-5xl">🛍️</div><h2 className="text-xl font-bold mt-4">Your cart is waiting for you</h2><p className="text-slate-500 mt-2">Add a digital product before starting checkout.</p><Link href="/marketplace" className="inline-block mt-5 rounded-xl bg-blue-700 px-6 py-3 text-white font-bold">Explore products</Link></section>:<div className="grid lg:grid-cols-[1.15fr_.85fr] gap-6 items-start">
        <div className="space-y-6">
          <section className="bg-white border border-blue-100 rounded-3xl p-6 md:p-7 shadow-sm"><div className="flex items-center gap-3 mb-6"><span className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 grid place-items-center font-black">1</span><div><h2 className="text-xl font-extrabold">Your details</h2><p className="text-xs text-slate-500">Your account keeps your order and digital access together.</p></div></div>
            <div className="grid sm:grid-cols-2 gap-4"><label className="text-sm font-semibold">Full name<input value={fullName} onChange={e=>setFullName(e.target.value)} required className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-blue-500" placeholder="Enter your name"/></label><label className="text-sm font-semibold">Email address<input value={contactEmail} onChange={e=>setContactEmail(e.target.value)} type="email" required className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-blue-500 bg-slate-50"/></label><label className="text-sm font-semibold sm:col-span-2">Mobile number <span className="text-slate-400 font-normal">(optional for now)</span><input value={phone} onChange={e=>setPhone(e.target.value)} type="tel" className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-3 outline-blue-500" placeholder="Your mobile number"/></label></div>
          </section>
          <section className="bg-white border border-blue-100 rounded-3xl p-6 md:p-7 shadow-sm"><div className="flex items-center gap-3 mb-5"><span className="w-9 h-9 rounded-xl bg-blue-50 text-blue-700 grid place-items-center font-black">2</span><div><h2 className="text-xl font-extrabold">Choose a payment method</h2><p className="text-xs text-slate-500">Available payment options will appear here once payment setup is complete.</p></div></div>
            <div className="grid sm:grid-cols-3 gap-3">{["UPI","Credit / Debit Card","Net Banking"].map(method=><div key={method} className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-center"><div className="text-2xl mb-2">{method==="UPI"?"📱":method.includes("Card")?"💳":"🏦"}</div><p className="text-sm font-bold">{method}</p><p className="text-[11px] text-slate-400 mt-1">Coming soon</p></div>)}</div>
            <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4"><p className="font-bold text-amber-900 text-sm">Payment setup in progress</p><p className="text-xs text-amber-800 mt-1">Online payments will be enabled after merchant verification and secure payment checks are configured. No payment will be collected in this preview.</p></div>
            <button type="button" disabled className="w-full mt-5 rounded-xl bg-slate-300 text-slate-600 font-bold py-4 cursor-not-allowed">Payments are not available yet</button>
          </section>
        </div>
        <aside className="bg-white border border-blue-100 rounded-3xl p-6 md:p-7 shadow-sm lg:sticky lg:top-6"><h2 className="text-xl font-extrabold">Your order</h2><p className="text-xs text-slate-500 mt-1">{items.length} digital {items.length===1?"product":"products"}</p><div className="mt-5 space-y-4">{items.map(p=><div key={p.slug} className="flex gap-3 items-center"><img src={p.image} alt="" className="w-16 h-14 rounded-xl object-cover bg-slate-100"/><div className="min-w-0 flex-1"><p className="text-sm font-bold leading-snug">{p.name}</p><p className="text-xs text-slate-500">{p.category}</p></div><b className="text-sm whitespace-nowrap">₹{Number(p.price).toLocaleString("en-IN")}</b></div>)}</div>
          <div className="mt-6 pt-5 border-t border-slate-100"><label className="text-sm font-bold">Have a discount code?</label><div className="flex gap-2 mt-2"><input value={coupon} onChange={e=>{setCoupon(e.target.value);setCouponMessage("");}} placeholder="Enter your code" className="min-w-0 flex-1 rounded-xl border border-slate-200 px-3 py-3 text-sm outline-blue-500"/><button onClick={()=>setCouponMessage(coupon.trim()?"Coupon validation will be available soon.":"Enter a coupon code first.")} className="rounded-xl bg-blue-50 text-blue-700 px-4 text-sm font-bold">Apply</button></div>{couponMessage&&<p className="text-xs text-slate-500 mt-2">{couponMessage}</p>}</div>
          <div className="space-y-3 mt-6 text-sm"><div className="flex justify-between"><span className="text-slate-500">Subtotal</span><b>₹{subtotal.toLocaleString("en-IN")}</b></div><div className="flex justify-between"><span className="text-slate-500">Digital delivery</span><b className="text-emerald-700">Free</b></div><div className="flex justify-between border-t pt-4 text-lg font-black"><span>Total</span><span>₹{subtotal.toLocaleString("en-IN")}</span></div></div>
          <p className="text-[11px] text-slate-400 mt-5 leading-relaxed">By continuing, you agree to SiteMarket’s Terms and Purchase Policy. Order confirmation and digital delivery will be available after secure payments are enabled.</p>
        </aside>
      </div>}
    </div>
  </main>;
}
