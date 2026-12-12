"use client";
import { useState } from "react";
export default function ProductGallery({images,name}:{images:string[];name:string}) {
 const [active,setActive]=useState(0);
 return <div className="sm-product-gallery space-y-3">
  <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
   <img src={images[active]} alt={name+" preview "+(active+1)} className="w-full aspect-[4/3] object-cover"/>
  </div>
  <div className="grid grid-cols-4 gap-3">{images.map((src,i)=><button key={src+i} type="button" onClick={()=>setActive(i)} aria-label={"Show product image "+(i+1)} aria-pressed={active===i} className={"overflow-hidden rounded-xl border-2 bg-white "+(active===i?"border-blue-600 ring-2 ring-blue-100":"border-slate-200 hover:border-blue-300")}><img src={src} alt="" className="w-full aspect-square object-cover"/></button>)}</div>
 </div>;
}
