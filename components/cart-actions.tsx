"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

export type CartProduct = { slug:string; name:string; price:number; image:string; category:string };

function saveCart(items:CartProduct[]) {
  try { localStorage.setItem("sitemarket_cart", JSON.stringify(items)); } catch {}
}

export default function CartActions({product}:{product:CartProduct}) {
  const router=useRouter();
  const [added,setAdded]=useState(false);
  function addToCart(goToCart=false) {
    let cart:CartProduct[]=[];
    try { cart=JSON.parse(localStorage.getItem("sitemarket_cart")||"[]"); } catch {}
    const existing=cart.findIndex(item=>item.slug===product.slug);
    if(existing>=0) cart[existing]={...cart[existing]};
    else cart=[...cart,product];
    saveCart(cart);
    setAdded(true);
    if(goToCart) router.push("/cart");
  }
  function buyNow() {
    saveCart([product]);
    router.push("/checkout?buy="+encodeURIComponent(product.slug));
  }
  return <div className="grid sm:grid-cols-2 gap-3 mt-5">
    <button onClick={()=>addToCart()} className="rounded-xl border-2 border-blue-700 text-blue-700 font-bold px-5 py-4 hover:bg-blue-50">{added?"✓ Added to cart":"Add to cart"}</button>
    <button onClick={buyNow} className="rounded-xl bg-blue-700 hover:bg-blue-800 text-white font-bold px-5 py-4">Buy now →</button>
    {added&&<button onClick={()=>router.push("/cart")} className="sm:col-span-2 text-sm text-blue-700 font-semibold">View cart →</button>}
  </div>;
}
