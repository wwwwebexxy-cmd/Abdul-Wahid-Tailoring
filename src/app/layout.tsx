import type { Metadata } from "next";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import FloatingWhatsApp from "@/components/layout/FloatingWhatsApp";
import LoadingScreen from "@/components/LoadingScreen";
import StructuredData from "@/components/StructuredData";
import ScrollToTop from "@/components/ScrollToTop";
import "./globals.css";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
const socialImage = siteUrl ? `${siteUrl}/images/aw-tailoring-collections-ivory.webp` : undefined;

export const metadata: Metadata = {
  ...(siteUrl ? { metadataBase: new URL(siteUrl), alternates: { canonical: siteUrl } } : {}),
  title: {
    default: "Abdul Wahid Tailoring & Embroidery | Al Nahda, Sharjah",
    template: "%s | Abdul Wahid Tailoring",
  },
  description:
    "Abdul Wahid Tailoring & Embroidery L.L.C. SP in Al Nahda, Sharjah. Alterations, custom stitching, embroidery, uniforms and clothing collections for men and women.",
  keywords: [
    "tailoring in Al Nahda Sharjah",
    "alterations Sharjah",
    "custom stitching Sharjah",
    "embroidery Sharjah",
    "school uniform stitching Sharjah",
    "staff uniforms Sharjah",
    "Abdul Wahid Tailoring",
  ],
  authors: [{ name: "Abdul Wahid Tailoring & Embroidery L.L.C. SP" }],
  creator: "Abdul Wahid Tailoring & Embroidery L.L.C. SP",
  publisher: "Abdul Wahid Tailoring & Embroidery L.L.C. SP",
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    title: "Abdul Wahid Tailoring & Embroidery | Sharjah",
    description: "Alterations, custom stitching, embroidery and uniforms for men and women in Al Nahda, Sharjah.",
    ...(siteUrl ? { url: siteUrl } : {}),
    siteName: "Abdul Wahid Tailoring & Embroidery",
    locale: "en_AE",
    type: "website",
    ...(socialImage ? { images: [{ url: socialImage, width: 1774, height: 887, alt: "Tailored women’s and men’s clothing at Abdul Wahid Tailoring" }] } : {}),
  },
  twitter: {
    card: socialImage ? "summary_large_image" : "summary",
    title: "Abdul Wahid Tailoring & Embroidery | Sharjah",
    description: "Alterations, custom stitching, embroidery and uniforms in Al Nahda, Sharjah.",
    ...(socialImage ? { images: [socialImage] } : {}),
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-AE">
      <body className="min-h-screen bg-[#FBF8EE] text-[#6B4A14] antialiased">
        <StructuredData />
        <LoadingScreen />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <ScrollToTop />
      </body>
    </html>
  );
}
