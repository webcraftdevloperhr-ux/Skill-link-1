import type { Metadata } from "next";
import "./globals.css";
import "./auth-pages.css";
import "./cart-wishlist.css";
import "./dashboard-product.css";

export const metadata: Metadata = {
  title: { default: "SiteMarket — Digital Product Hub", template: "%s | SiteMarket" },
  description: "Discover, buy and sell premium digital products, creative assets, courses and software tools.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
  openGraph: {
    title: "SiteMarket — Digital Product Hub",
    description: "A better place for digital products and creators.",
    type: "website"
  }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}