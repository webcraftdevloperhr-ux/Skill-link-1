import Link from "next/link";
import Image from "next/image";
import { Search, ShoppingCart, UserRound, Grid3X3, Heart, Moon, Zap, ChevronDown, Headphones } from "lucide-react";

const categories = [
  {name:"Website Templates",image:"https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=700&auto=format&fit=crop"},
  {name:"Graphics & Design",image:"https://images.unsplash.com/photo-1558655146-d09347e92766?w=700&auto=format&fit=crop"},
  {name:"Online Courses",image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=700&auto=format&fit=crop"},
  {name:"E-books & Guides",image:"https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=700&auto=format&fit=crop"}
];
const products = [
  {slug:"modern-brand-identity-kit",image:"https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&auto=format&fit=crop",discount:"-40%",type:"DESIGN BUNDLE",name:"Modern Brand Identity Kit",price:"₹799",old:"₹1,299"},
  {slug:"saas-landing-page-ui-kit",image:"https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&auto=format&fit=crop",discount:"-35%",type:"WEBSITE TEMPLATE",name:"SaaS Landing Page UI Kit",price:"₹999",old:"₹1,499"},
  {slug:"practical-ai-creator-masterclass",image:"https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop",discount:"-25%",type:"ONLINE COURSE",name:"AI Creator Masterclass",price:"₹1,499",old:"₹1,999"},
  {slug:"creator-social-media-pack",image:"https://images.unsplash.com/photo-1545235617-9465d2a55698?w=800&auto=format&fit=crop",discount:"-30%",type:"SOCIAL MEDIA KIT",name:"Creator Social Media Pack",price:"₹499",old:"₹699"}
];

export default function Home() {
  return <main className="site-shell market-home">
    <div className="market-topline"><div className="market-top-inner"><span>✦ Digital products for creators and businesses</span><div><Link href="/help">Help Center</Link><Link href="/seller/register">Sell on SiteMarket</Link></div></div></div>
    <header className="market-header"><div className="market-head-inner">
      <Link href="/" className="market-brand"><Image src="/sitemarket-logo.svg" alt="SiteMarket" width={220} height={44} priority style={{width:220,height:"auto"}}/></Link>
      <form action="/marketplace" className="market-search"><select aria-label="Search category" name="category"><option value="">All</option><option>Templates</option><option>Courses</option><option>Graphics</option></select><input name="q" placeholder="Search for digital products, templates, courses..." aria-label="Search products"/><button aria-label="Search"><Search size={20}/></button></form>
      <div className="market-tools"><Link href="/login"><UserRound/><span>Account</span></Link><Link href="/wishlist" aria-label="Wishlist"><Heart/></Link><Link href="/cart" aria-label="Cart"><ShoppingCart/></Link></div>
    </div></header>
    <nav className="market-nav"><div className="market-nav-inner"><Link href="/categories" className="market-category-btn"><Grid3X3 size={17}/> Categories <ChevronDown size={15}/></Link><Link href="/best-deals" className="market-nav-deal">Best Deals</Link><Link href="/ebooks">E-books</Link><Link href="/images">Images</Link><Link href="/banners">Banners</Link><Link href="/websites">Websites</Link><Link href="/templates">Templates</Link><Link href="/seller/register">Sell</Link><Link href="/help" className="market-contact"><Headphones size={15}/> Contact Us</Link></div></nav>
    <section className="market-hero"><div className="market-hero-content"><h1>Find Everything You Need</h1><p>Discover digital products, creative tools and resources from talented creators.</p><form action="/marketplace" className="market-hero-search"><input name="q" placeholder="What are you looking for?"/><Search size={19}/><button>Search</button></form><div className="market-trending"><span>Trending:</span><Link href="/marketplace?q=templates">Website Templates</Link><Link href="/marketplace?q=AI">AI Tools</Link><Link href="/marketplace?q=design">Design Kits</Link><Link href="/marketplace?q=courses">Online Courses</Link></div></div></section>
    <section className="market-deals"><div className="market-deals-inner"><div className="market-deals-head"><div className="market-deals-title"><span className="market-zap"><Zap size={22}/></span><div><h2>Featured Deals</h2><p>Great digital finds at special prices</p></div></div><Link href="/best-deals" className="market-view-all">View All Deals</Link></div>
      <div className="market-product-grid">{products.map(p=><article className="market-product" key={p.slug}><Link href={`/product/${p.slug}`} className="market-product-photo"><img src={p.image} alt={p.name} loading="lazy"/><span className="market-discount">{p.discount}</span></Link><div className="market-product-info"><span className="market-product-type">{p.type}</span><Link href={`/product/${p.slug}`}><h3>{p.name}</h3></Link><div className="market-product-price"><strong>{p.price}</strong><del>{p.old}</del><Link href={`/product/${p.slug}`}>View</Link></div></div></article>)}</div>
    </div></section>
    <section className="market-categories"><div className="market-section-head"><div><span>EXPLORE SITE MARKET</span><h2>Shop by category</h2></div><Link href="/categories">All categories →</Link></div><div className="market-category-grid">{categories.map(c=><Link href="/marketplace" className="market-category-card" key={c.name}><img src={c.image} alt={c.name} loading="lazy"/><strong>{c.name}</strong></Link>)}</div></section>
    <footer className="footer"><div className="footer-inner"><div><Link href="/" className="brand"><Image src="/sitemarket-logo.svg" alt="SiteMarket" width={180} height={60} style={{width:180,height:"auto"}}/></Link><p>Discover, create and sell digital products in one place.</p><small>© {new Date().getFullYear()} SiteMarket. All rights reserved.</small></div><div><strong>Explore</strong><p><Link href="/marketplace">Marketplace</Link></p><p><Link href="/best-deals">Best Deals</Link></p><p><Link href="/ebooks">E-books</Link></p><p><Link href="/images">Images</Link></p><p><Link href="/banners">Banners</Link></p><p><Link href="/websites">Websites</Link></p><p><Link href="/templates">Templates</Link></p><p><Link href="/categories">Categories</Link></p><p><Link href="/seller/register">Sell on SiteMarket</Link></p></div><div><strong>Support</strong><p><Link href="/help">Help Center</Link></p><p><Link href="/legal/privacy">Privacy Policy</Link></p><p><Link href="/legal/terms">Terms of Service</Link></p></div></div></footer>
  </main>;
}
