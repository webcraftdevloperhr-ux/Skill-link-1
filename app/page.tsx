import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search, ShoppingCart, UserRound, ShieldCheck, Download, Headphones } from "lucide-react";

const categories = [
  ["https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=640&auto=format&fit=crop","Design Assets","Creative graphics and brand kits"],
  ["https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=640&auto=format&fit=crop","Courses & Learning","Practical lessons and masterclasses"],
  ["https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=640&auto=format&fit=crop","Templates","Ready-to-use digital templates"],
  ["https://images.unsplash.com/photo-1518770660439-4636190af475?w=640&auto=format&fit=crop","Software & Tools","Tools for creators and teams"],
  ["https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=640&auto=format&fit=crop","Games & 3D","Game assets and 3D resources"],
  ["https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=640&auto=format&fit=crop","E-books","Guides, workbooks and digital books"]
];
const products = [
  {slug:"modern-brand-identity-kit",image:"https://images.unsplash.com/photo-1558655146-d09347e92766?w=900&auto=format&fit=crop",type:"DESIGN BUNDLE",name:"Modern Brand Identity Kit",price:"₹799",rating:"★ 4.9 · 128 reviews"},
  {slug:"saas-landing-page-ui-kit",image:"https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=900&auto=format&fit=crop",type:"WEBSITE TEMPLATE",name:"SaaS Landing Page UI Kit",price:"₹1,299",rating:"★ 4.8 · 94 reviews"},
  {slug:"practical-ai-creator-masterclass",image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&auto=format&fit=crop",type:"ONLINE COURSE",name:"Practical AI Creator Masterclass",price:"₹1,499",rating:"★ 5.0 · 216 reviews"},
  {slug:"premium-3d-icon-collection",image:"https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?w=900&auto=format&fit=crop",type:"3D ASSET",name:"Premium 3D Icon Collection",price:"₹599",rating:"★ 4.9 · 76 reviews"}
];
export default function Home() {
  return <main className="site-shell">
    <div className="top-strip">THE DIGITAL PRODUCT HUB · MADE FOR PEOPLE WHO CREATE</div>
    <header className="nav-wrap"><nav className="nav">
      <Link href="/" className="brand" aria-label="SiteMarket home"><Image src="/sitemarket-logo.svg" alt="SiteMarket — Digital Product Hub" width={250} height={82} priority style={{width:"250px",height:"auto"}} /></Link>
      <label className="search"><Search size={18}/><input aria-label="Search products" placeholder="Search digital products, courses, templates..."/></label>
      <div className="nav-actions"><Link className="icon-link" href="/cart"><ShoppingCart size={19}/><span>Cart</span></Link><Link className="icon-link" href="/login"><UserRound size={19}/><span>Sign in</span></Link><Link className="pill-btn" href="/seller/register">Start selling</Link></div>
    </nav></header>
    <section className="hero"><div className="hero-panel"><div className="hero-copy">
      <span className="eyebrow">CURATED TOOLS FOR YOUR NEXT BIG IDEA</span>
      <h1>Find the tools to <span style={{color:"#72e7f0"}}>make it happen.</span></h1>
      <p>From practical courses to standout creative assets, discover digital resources that help you learn, create and move your ideas forward.</p>
      <div className="hero-cta"><Link href="/marketplace" className="btn-white">Explore marketplace <ArrowRight size={17} style={{verticalAlign:"middle",marginLeft:8}}/></Link><Link href="/seller/register" className="btn-glass">Become a seller</Link></div>
    </div><div className="hero-orbit" aria-hidden="true"><div className="orbit-core">S</div></div></div></section>
    <section className="section"><div className="section-head"><div><div className="section-kicker">EXPLORE THE COLLECTIONS</div><h2>A collection for every kind of creator</h2><p className="muted">Explore thoughtfully grouped resources for building, learning and creating.</p></div><Link href="/categories" className="muted">View all categories →</Link></div>
      <div className="category-grid">{categories.map(([image,name,count])=><Link href="/marketplace" className="category-card" key={name}><div className="category-photo"><img src={image} alt={name} loading="lazy"/></div><strong>{name}</strong><span>{count}</span></Link>)}</div>
    </section>
    <section className="section"><div className="section-head"><div><div className="section-kicker">THE EDITOR’S PICKS</div><h2>Discover your next essential</h2><p className="muted">Explore useful digital resources selected to spark better work and fresh ideas.</p></div><Link href="/marketplace" className="muted">Explore all →</Link></div>
      <div className="product-grid">{products.map((p)=><article className="product-card" key={p.name}><div className="product-art"><img src={p.image} alt={p.name} loading="lazy"/></div><div className="product-info"><div className="product-type">{p.type}</div><h3>{p.name}</h3><div className="rating">{p.rating}</div><div className="product-bottom"><span className="price">{p.price}</span><Link href={`/product/${p.slug}`} className="tag">View product</Link></div></div></article>)}</div>
    </section>
    <section className="section"><div className="trust-row">
      <div className="trust"><div className="trust-icon"><ShieldCheck/></div><div><strong>Secure checkout</strong><span>Protected payments and order records</span></div></div>
      <div className="trust"><div className="trust-icon"><Download/></div><div><strong>Easy digital access</strong><span>Your purchases, in one library</span></div></div>
      <div className="trust"><div className="trust-icon"><Headphones/></div><div><strong>Creator support</strong><span>Help when you need it</span></div></div>
    </div></section>
    <section className="section"><div className="cta-band"><div><h2>Your work deserves an audience.</h2><p>Bring your digital products to SiteMarket and introduce your work to a wider community.</p></div><Link href="/seller/register" className="btn-white">Open your seller account <ArrowRight size={17} style={{verticalAlign:"middle",marginLeft:8}}/></Link></div></section>
    <footer className="footer"><div className="footer-inner"><div><Link href="/" className="brand" aria-label="SiteMarket home"><Image src="/sitemarket-logo.svg" alt="SiteMarket — Digital Product Hub" width={220} height={72} style={{width:"220px",height:"auto"}} /></Link><p style={{maxWidth:360,lineHeight:1.7,color:"#aebfe2",fontSize:13}}>A considered marketplace for useful digital products and the independent creators behind them.</p><small>© {new Date().getFullYear()} SiteMarket. All rights reserved.</small></div><div><strong>Explore</strong><p><Link href="/marketplace">Marketplace</Link></p><p><Link href="/categories">Categories</Link></p><p><Link href="/seller/register">Sell on SiteMarket</Link></p></div><div><strong>Help & policies</strong><p><Link href="/help">Help centre</Link></p><p><Link href="/legal/privacy">Privacy policy</Link></p><p><Link href="/legal/terms">Terms of service</Link></p></div></div></footer>
  </main>;
}