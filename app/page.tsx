import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Search, ShoppingCart, UserRound } from "lucide-react";

const categories = [
  ["https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=640&auto=format&fit=crop","Design & Graphics"],
  ["https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=640&auto=format&fit=crop","Courses"],
  ["https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=640&auto=format&fit=crop","Templates"],
  ["https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=640&auto=format&fit=crop","E-books"]
];
const products = [
  {slug:"modern-brand-identity-kit",image:"https://images.unsplash.com/photo-1558655146-d09347e92766?w=900&auto=format&fit=crop",type:"DESIGN BUNDLE",name:"Modern Brand Identity Kit",price:"₹799"},
  {slug:"saas-landing-page-ui-kit",image:"https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=900&auto=format&fit=crop",type:"WEBSITE TEMPLATE",name:"SaaS Landing Page UI Kit",price:"₹1,299"},
  {slug:"practical-ai-creator-masterclass",image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&auto=format&fit=crop",type:"ONLINE COURSE",name:"Practical AI Creator Masterclass",price:"₹1,499"}
];

export default function Home() {
  return <main className="site-shell home-simple">
    <header className="nav-wrap"><nav className="nav">
      <Link href="/" className="brand" aria-label="SiteMarket home"><Image src="/sitemarket-logo.svg" alt="SiteMarket — Digital Product Hub" width={210} height={70} priority style={{width:"210px",height:"auto"}} /></Link>
      <label className="search"><Search size={18}/><input aria-label="Search products" placeholder="Search digital products..."/></label>
      <div className="nav-actions"><Link className="icon-link" href="/cart"><ShoppingCart size={19}/><span>Cart</span></Link><Link className="icon-link" href="/login"><UserRound size={19}/><span>Sign in</span></Link><Link className="pill-btn" href="/seller/register">Sell products</Link></div>
    </nav></header>

    <section className="simple-hero">
      <div className="simple-hero-copy">
        <span className="simple-kicker">WELCOME TO SITEMARKET</span>
        <h1>Digital products.<br/><span>Made simple.</span></h1>
        <p>Discover useful templates, creative assets, courses and tools — all in one place.</p>
        <div className="simple-actions"><Link href="/marketplace" className="simple-primary">Explore marketplace <ArrowRight size={17}/></Link><Link href="/seller/register" className="simple-secondary">Start selling</Link></div>
      </div>
      <div className="simple-hero-image"><img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1100&auto=format&fit=crop" alt="Digital workspace with laptop and creative tools"/></div>
    </section>

    <section className="section simple-section">
      <div className="simple-section-head"><div><span className="simple-kicker">BROWSE CATEGORIES</span><h2>Find what you need</h2></div><Link href="/categories">View all <ArrowRight size={15}/></Link></div>
      <div className="category-grid">{categories.map(([image,name])=><Link href="/marketplace" className="category-card" key={name}><div className="category-photo"><img src={image} alt={name} loading="lazy"/></div><strong>{name}</strong></Link>)}</div>
    </section>

    <section className="section simple-section">
      <div className="simple-section-head"><div><span className="simple-kicker">POPULAR PICKS</span><h2>Featured products</h2></div><Link href="/marketplace">Shop all <ArrowRight size={15}/></Link></div>
      <div className="product-grid">{products.map(p=><article className="product-card" key={p.slug}><div className="product-art"><img src={p.image} alt={p.name} loading="lazy"/></div><div className="product-info"><div className="product-type">{p.type}</div><h3>{p.name}</h3><div className="product-bottom"><span className="price">{p.price}</span><Link href={`/product/${p.slug}`} className="tag">View product</Link></div></div></article>)}</div>
    </section>

    <footer className="footer"><div className="footer-inner"><div><Link href="/" className="brand"><Image src="/sitemarket-logo.svg" alt="SiteMarket" width={190} height={64} style={{width:"190px",height:"auto"}} /></Link><p style={{maxWidth:340,lineHeight:1.7,fontSize:13}}>A simple marketplace for useful digital products and the people who create them.</p><small>© {new Date().getFullYear()} SiteMarket. All rights reserved.</small></div><div><strong>Explore</strong><p><Link href="/marketplace">Marketplace</Link></p><p><Link href="/categories">Categories</Link></p><p><Link href="/seller/register">Sell on SiteMarket</Link></p></div><div><strong>Help</strong><p><Link href="/help">Help centre</Link></p><p><Link href="/legal/privacy">Privacy policy</Link></p><p><Link href="/legal/terms">Terms of service</Link></p></div></div></footer>
  </main>;
}
