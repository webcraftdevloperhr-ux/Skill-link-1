import Link from "next/link";
import Image from "next/image";
const cats=[
 ["https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=900&auto=format&fit=crop","Design Assets","Brand kits, graphics and creative packs"],
 ["https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=900&auto=format&fit=crop","Courses & Learning","Practical lessons and masterclasses"],
 ["https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?w=900&auto=format&fit=crop","Templates","Website, business and productivity templates"],
 ["https://images.unsplash.com/photo-1518770660439-4636190af475?w=900&auto=format&fit=crop","Software & Tools","Tools for creators and teams"],
 ["https://images.unsplash.com/photo-1612287230202-1ff1d85d1bdf?w=900&auto=format&fit=crop","Games & 3D","3D models, game assets and environments"],
 ["https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=900&auto=format&fit=crop","E-books","Guides, workbooks and digital books"]
];
export default function Categories(){return <main className="min-h-screen bg-[#f5f8ff] p-6"><div className="max-w-6xl mx-auto"><Link href="/" aria-label="SiteMarket home"><Image src="/sitemarket-logo.svg" alt="SiteMarket — Digital Product Hub" width={220} height={72} priority style={{width:220,height:"auto"}}/></Link><h1 className="text-4xl font-black mt-10">Explore by category</h1><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-8">{cats.map(([image,n,d])=><Link href="/marketplace" key={n} className="bg-white border rounded-2xl overflow-hidden hover:shadow-lg transition"><img src={image} alt={n} loading="lazy" className="w-full h-44 object-cover"/><div className="p-6"><h2 className="font-bold text-xl">{n}</h2><p className="text-slate-500 text-sm mt-2">{d}</p><p className="text-blue-700 font-bold text-sm mt-5">Discover this collection →</p></div></Link>)}</div></div></main>}
