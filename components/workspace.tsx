import Link from "next/link";
import Image from "next/image";
import {ArrowUpRight,BarChart3,Bell,BookOpen,Boxes,ChevronRight,CircleHelp,Download,ExternalLink,FileText,Heart,LayoutDashboard,LogOut,Package,Plus,Settings,ShieldCheck,ShoppingBag,Store,Wallet,Users,MousePointerClick,Link2} from "lucide-react";
import type { ReactNode } from "react";
type ModuleItem={title:string;description:string;href?:string;status?:string};
const icons=[LayoutDashboard,Package,ShoppingBag,Wallet,Users,Settings,Link2,BarChart3];
export function Workspace({kind,title,description,email,modules,notice,children}:{kind:string;title:string;description:string;email:string;modules:ModuleItem[];notice:string;children?:ReactNode}){
 const isSeller=kind==="Seller";
 const isAffiliate=kind==="Affiliate";
 const quick=isSeller?[{label:"My products",icon:Package,href:"/seller/dashboard"},{label:"Marketplace",icon:Store,href:"/marketplace"},{label:"My account",icon:Users,href:"/account"}]:[{label:"Referral tools",icon:Link2,href:"/affiliate/dashboard"},{label:"Marketplace",icon:Store,href:"/marketplace"},{label:"My account",icon:Users,href:"/account"}];
 const stats=isSeller?[["Published products","—","Awaiting product database"],["Orders received","—","Verified order records only"],["Available earnings","—","Settlement setup pending"],["Store visits","—","Analytics not connected"]]:[["Referral clicks","—","Tracking not connected"],["Verified sales","—","Attribution not connected"],["Eligible commission","—","Rules not configured"],["Payout balance","—","Payout setup pending"]];
 return <main className="sm-workspace min-h-screen">
  <aside className="sm-work-sidebar"><Link href="/" className="sm-work-logo"><Image src="/sitemarket-logo.svg" alt="SiteMarket" width={180} height={42} priority/></Link><div className="sm-work-side-label">WORKSPACE</div><Link href={isSeller?"/seller/dashboard":"/affiliate/dashboard"} className="sm-work-side-link active"><LayoutDashboard size={17}/> Overview</Link>{quick.map((item)=>{const Icon=item.icon;return <Link href={item.href} key={item.label} className="sm-work-side-link"><Icon size={17}/>{item.label}<ChevronRight size={14} className="ml-auto opacity-40"/></Link>})}<div className="sm-work-side-bottom"><Link href="/help" className="sm-work-side-link"><CircleHelp size={17}/> Help centre</Link><form action="/auth/signout" method="post"><button className="sm-work-side-link w-full"><LogOut size={17}/> Sign out</button></form></div></aside>
  <div className="sm-work-main"><header className="sm-work-topbar"><div><span className="sm-work-mobile-brand">SiteMarket</span><span className="sm-work-top-context">{kind} workspace</span></div><div className="sm-work-top-actions"><Link href="/marketplace" className="sm-work-view-store"><ExternalLink size={14}/> Visit marketplace</Link><span className="sm-work-avatar">{(email[0]||"U").toUpperCase()}</span></div></header>
   <div className="sm-work-content"><section className="sm-work-welcome"><div><p className="sm-work-kicker">{isSeller?"CREATOR STUDIO":"PARTNER CENTRE"} <span>•</span> SITEmARKET</p><h1>{title}</h1><p>{description}</p><div className="sm-work-userline"><span className="sm-work-online-dot"/> Signed in as <strong>{email}</strong></div></div><div className="sm-work-welcome-art">{isSeller?<Store size={60}/>:<BarChart3 size={60}/>}<span className="sm-work-art-orbit"/></div></section>
    <div className="sm-work-section-title"><div><span>YOUR PERFORMANCE</span><h2>Workspace overview</h2></div><span className="sm-work-demo-note">Live data appears when connected</span></div>
    <section className="sm-work-stats">{stats.map(([label,value,sub],i)=><article key={label} className="sm-work-stat"><span className="sm-work-stat-icon">{i===0?<Package size={18}/>:i===1?<ShoppingBag size={18}/>:i===2?<Wallet size={18}/>:<BarChart3 size={18}/>}</span><span className="sm-work-stat-label">{label}</span><strong>{value}</strong><small>{sub}</small></article>)}</section>
    <section className="sm-work-notice"><span><ShieldCheck size={19}/></span><div><strong>Workspace setup status</strong><p>{notice}</p></div></section>
    {children}
    <div className="sm-work-section-title sm-work-tools-title"><div><span>YOUR WORKSPACE</span><h2>{isSeller?"Manage your store":"Grow your referrals"}</h2></div><span className="sm-work-tools-count">{modules.length} sections</span></div>
    <section className="sm-work-modules">{modules.map((m,i)=>{const Icon=icons[i%icons.length];return <article key={m.title} className="sm-work-module"><div className="sm-work-module-top"><span className="sm-work-module-icon"><Icon size={19}/></span><span className="sm-work-status">{m.status||"Coming soon"}</span></div><h3>{m.title}</h3><p>{m.description}</p>{m.href?<Link href={m.href}>Open section <ArrowUpRight size={15}/></Link>:<span className="sm-work-module-pending">Available after setup</span>}</article>})}</section>
    <footer className="sm-work-footer">© {new Date().getFullYear()} SiteMarket <span>Digital Product Hub</span></footer>
   </div>
  </div>
 </main>
}
