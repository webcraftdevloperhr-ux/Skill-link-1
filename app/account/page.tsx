import Link from "next/link";
import Image from "next/image";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { LayoutDashboard, ShoppingBag, Heart, Store, Settings, LogOut, Compass, Download, ArrowUpRight, UserRound, ShieldCheck } from "lucide-react";

export default async function Account(){
 const supabase=await createClient();
 const {data,error}=await supabase.auth.getUser();
 if(error||!data.user) redirect("/login?next=%2Faccount");
 const name=typeof data.user.user_metadata?.display_name==="string"?data.user.user_metadata.display_name:"Member";
 const first=name.trim().split(/\\s+/)[0]||"Member";
 const links=[[ "Overview","/account",LayoutDashboard],[ "My purchases","/account#purchases",ShoppingBag],[ "Wishlist","/wishlist",Heart],[ "Seller workspace","/seller/dashboard",Store],[ "Explore marketplace","/marketplace",Compass]] as const;
 return <main className="sm-customer-dashboard">
  <aside className="sm-customer-sidebar"><Link href="/" className="sm-customer-logo"><Image src="/sitemarket-logo.svg" alt="SiteMarket" width={180} height={45} priority/></Link><p className="sm-customer-label">MY WORKSPACE</p>{links.map(([label,href,Icon],i)=><Link key={label} href={href} className={i===0?"sm-customer-nav active":"sm-customer-nav"}><Icon size={17}/>{label}</Link>)}<div className="sm-customer-side-bottom"><Link href="/help" className="sm-customer-nav"><Settings size={17}/>Help & settings</Link><form action="/auth/signout" method="post"><button className="sm-customer-nav"><LogOut size={17}/>Sign out</button></form></div></aside>
  <div className="sm-customer-main"><header className="sm-customer-topbar"><span>My workspace <b>/ Overview</b></span><div><Link href="/marketplace">Continue shopping <ArrowUpRight size={15}/></Link><span className="sm-customer-avatar">{first.slice(0,1).toUpperCase()}</span></div></header>
   <div className="sm-customer-content"><section className="sm-customer-welcome"><div><span>YOUR SITEMARKET ACCOUNT</span><h1>Welcome back, {first}.</h1><p>Your digital collection, saved picks and creator tools — all in one place.</p><small><ShieldCheck size={14}/> Signed in as {data.user.email}</small></div><div className="sm-customer-welcome-art"><UserRound size={54}/></div></section>
    <div className="sm-customer-section-title"><div><span>QUICK ACCESS</span><h2>Your workspace</h2></div><p>Pick up where you left off</p></div>
    <section className="sm-customer-cards">
     <Link href="/account#purchases" className="sm-customer-card"><span className="sm-customer-card-icon"><ShoppingBag size={21}/></span><h3>My purchases</h3><p>View your order history and purchased digital resources.</p><b>View purchases <ArrowUpRight size={14}/></b></Link>
     <Link href="/wishlist" className="sm-customer-card"><span className="sm-customer-card-icon orange"><Heart size={21}/></span><h3>Wishlist</h3><p>Return to products you have saved for later.</p><b>Open wishlist <ArrowUpRight size={14}/></b></Link>
     <Link href="/seller/dashboard" className="sm-customer-card"><span className="sm-customer-card-icon"><Store size={21}/></span><h3>Seller workspace</h3><p>Explore your creator tools and seller onboarding.</p><b>Open workspace <ArrowUpRight size={14}/></b></Link>
    </section>
    <section className="sm-customer-purchases" id="purchases"><div><span>YOUR LIBRARY</span><h2>Purchased products</h2><p>Once an order is confirmed, your digital downloads will appear here.</p></div><div className="sm-customer-empty"><span><Download size={25}/></span><strong>Your library is ready for your first purchase</strong><p>Discover e-books, graphics, website resources and templates from the marketplace.</p><Link href="/marketplace">Explore products <ArrowUpRight size={15}/></Link></div></section>
    <section className="sm-customer-bottom"><div><h2>Find something useful for your next project.</h2><p>Browse curated digital products and creator resources.</p></div><Link href="/best-deals">Explore best deals <ArrowUpRight size={16}/></Link></section>
    <footer className="sm-customer-footer">© {new Date().getFullYear()} SiteMarket <span>Customer workspace</span></footer>
   </div>
  </div>
 </main>;
}
