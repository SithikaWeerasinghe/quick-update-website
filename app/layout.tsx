import type { Metadata } from "next";
import { site } from "../lib/site";
import "./globals.css";

const title = "Quick Update Desktop | Capture faster. Communicate smarter.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title,
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Quick Update Desktop",
    title,
    description: site.description,
    url: "/",
    images: [{ url: "/quick-update-social.png", width: 1200, height: 630, alt: "Quick Update Desktop for Windows x64" }],
  },
  twitter: { card: "summary_large_image", title, description: site.description, images: ["/quick-update-social.png"] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
