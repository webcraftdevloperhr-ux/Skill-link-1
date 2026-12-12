import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
 const base=process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
 return ["","/marketplace","/categories","/best-deals","/ebooks","/images","/banners","/websites","/templates","/login","/seller/register","/help","/legal/privacy","/legal/terms"].map(path=>({url:base+path,lastModified:new Date(),changeFrequency:"weekly",priority:path===""?1:.7}));
}