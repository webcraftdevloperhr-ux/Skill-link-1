"use client";
import {useEffect,useState} from "react";
import {Heart} from "lucide-react";
type Product={slug:string;name:string;price:number;image:string;category:string};
export default function WishlistToggle({product}:{product:Product}){
 const [saved,setSaved]=useState(false),[ready,setReady]=useState(false);
 useEffect(()=>{try{const v=JSON.parse(localStorage.getItem("sitemarket_wishlist")||"[]");setSaved(Array.isArray(v)&&v.some(x=>x?.slug===product.slug))}catch{setSaved(false)}setReady(true)},[product.slug]);
 function toggle(){let list:Product[]=[];try{const v=JSON.parse(localStorage.getItem("sitemarket_wishlist")||"[]");list=Array.isArray(v)?v:[]}catch{}const exists=list.some(x=>x?.slug===product.slug);const next=exists?list.filter(x=>x?.slug!==product.slug):[...list,product];try{localStorage.setItem("sitemarket_wishlist",JSON.stringify(next));setSaved(!exists)}catch{}}
 return <button type="button" disabled={!ready} onClick={toggle} aria-pressed={saved} className={`sm-wishlist-toggle ${saved?"is-saved":""}`}><Heart size={17} fill={saved?"currentColor":"none"}/><span>{saved?"Saved to wishlist":"Save to wishlist"}</span></button>
}