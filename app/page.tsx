import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search, ShoppingCart, UserRound, ShieldCheck, Download, Headphones } from "lucide-react";

const categories = [
  ["🎨","Design Assets","2,400+ products"],["📚","Courses & Learning","850+ products"],["🧩","Templates","1,200+ products"],
  ["💻","Software & Tools","620+ products"],["🎮","Games & 3D","430+ products"],["📖","E-books","970+ products"]
];
const products = [
  {icon:"✦",type:"DESIGN BUNDLE",name:"Modern Brand Identity Kit",price:"₹799",rating:"★ 4.9 · 128 reviews"},
  {icon:"⌘",type:"WEBSITE TEMPLATE",name:"SaaS Landing Page UI Kit",price:"₹1,299",rating:"★ 4.8 · 94 reviews"},
  {icon:"▶",type:"ONLINE COURSE",name:"Practical AI Creator Masterclass",price:"₹1,499",rating:"★ 5.0 · 216 reviews"},
  {icon:"◈",type:"3D ASSET",name:"Premium 3D Icon Collection",price:"₹599",rating:"★ 4.9 · 76 reviews"}
];
export default function Home() {
  return <main className="site-shell">
    <div className="top-strip">WELCOME TO THE DIGITAL PRODUCT HUB · DISCOVER SOMETHING GREAT TODAY</div>
    <header className="nav-wrap"><nav className="nav">
      <Link href="/" className="brand" aria-label="SiteMarket home"><Image src="/sitemarket-logo.svg" alt="SiteMarket — Digital Product Hub" width={250} height={82} priority style={{width:"250px",height:"auto"}} /></Link>
      <label className="search"><Search size={18}/><input aria-label="Search products" placeholder="Search digital products, courses, templates..."/></label>
      <div className="nav-actions"><Link className="icon-link" href="/cart"><ShoppingCart size={19}/><span>Cart</span></Link><Link className="icon-link" href="/login"><UserRound size={19}/><span>Sign in</span></Link><Link className="pill-btn" href="/seller/register">Start selling</Link></div>
    </nav></header>
    <section className="hero"><div className="hero-panel"><div className="hero-copy">
      <span className="eyebrow">✦ THE MARKETPLACE FOR DIGITAL CREATORS</span>
      <h1>Ideas become <span style={{color:"#72e7f0"}}>digital</span> experiences.</h1>
      <p>Explore premium courses, creative assets, software, templates and tools — all in one inspiring marketplace.</p>
      <div className="hero-cta"><Link href="/marketplace" className="btn-white">Explore marketplace <ArrowRight size={17} style={{verticalAlign:"middle",marginLeft:8}}/></Link><Link href="/seller/register" className="btn-glass">Become a seller</Link></div>
    </div><div className="hero-orbit" aria-hidden="true"><div className="orbit-core">S</div></div></div></section>
    <section className="section"><div className="section-head"><div><div className="section-kicker">Browse collections</div><h2>Find your next favourite</h2><p className="muted">Curated digital products for work, learning and creativity.</p></div><Link href="/categories" className="muted">View all categories →</Link></div>
      <div className="category-grid">{categories.map(([icon,name,count])=><Link href="/marketplace" className="category-card" key={name}><div className="category-visual">{icon}</div><strong>{name}</strong><span>{count}</span></Link>)}</div>
    </section>
    <section className="section"><div className="section-head"><div><div className="section-kicker">Handpicked for you</div><h2>Trending digital products</h2><p className="muted">Discover useful resources made by independent creators.</p></div><Link href="/marketplace" className="muted">Explore all →</Link></div>
      <div className="product-grid">{products.map((p,i)=><article className="product-card" key={p.name}><div className="product-art"><div className="art-tile">{p.icon}</div></div><div className="product-info"><div className="product-type">{p.type}</div><h3>{p.name}</h3><div className="rating">{p.rating}</div><div className="product-bottom"><span className="price">{p.price}</span><Link href="/login" className="tag">View product</Link></div></div></article>)}</div>
    </section>
    <section className="section"><div className="trust-row">
      <div className="trust"><div className="trust-icon"><ShieldCheck/></div><div><strong>Secure checkout</strong><span>Protected payments and order records</span></div></div>
      <div className="trust"><div className="trust-icon"><Download/></div><div><strong>Easy digital access</strong><span>Your purchases, in one library</span></div></div>
      <div className="trust"><div className="trust-icon"><Headphones/></div><div><strong>Creator support</strong><span>Help when you need it</span></div></div>
    </div></section>
    <section className="section"><div className="cta-band"><div><h2>Have something valuable to share?</h2><p>Build your storefront and reach customers around the world.</p></div><Link href="/seller/register" className="btn-white">Open your seller account <ArrowRight size={17} style={{verticalAlign:"middle",marginLeft:8}}/></Link></div></section>
    <footer className="footer"><div className="footer-inner"><div><Link href="/" className="brand" aria-label="SiteMarket home"><Image src="/sitemarket-logo.svg" alt="SiteMarket — Digital Product Hub" width={220} height={72} style={{width:"220px",height:"auto"}} /></Link><p style={{maxWidth:360,lineHeight:1.7,color:"#aebfe2",fontSize:13}}>A home for digital products, independent creators and curious minds.</p><small>© {new Date().getFullYear()} SiteMarket. All rights reserved.</small></div><div><strong>Explore</strong><p><Link href="/marketplace">Marketplace</Link></p><p><Link href="/categories">Categories</Link></p><p><Link href="/seller/register">Sell on SiteMarket</Link></p></div><div><strong>Help & policies</strong><p><Link href="/help">Help centre</Link></p><p><Link href="/legal/privacy">Privacy policy</Link></p><p><Link href="/legal/terms">Terms of service</Link></p></div></div></footer>
  </main>;
}