const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
const logoUrl = siteUrl ? `${siteUrl}/assets/final-brand-logo.png` : "/assets/final-brand-logo.png";

const services = [
  "Alterations for men’s and women’s clothing",
  "Custom stitching for new dresses",
  "Custom embroidery work",
  "School uniform stitching",
  "Staff uniform stitching for nurses and workwear",
  "Women’s Salwar Kameez",
  "Abaya and Jalabiya",
  "Western Dresses",
  "Sarees and Blouses",
  "Embroidered Dupattas",
  "Kandora (Arabic Thobe)",
  "Men’s Salwar Kameez and Kurta",
  "Two-piece and three-piece suits",
  "Shirts and pants",
];

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "LocalBusiness",
      ...(siteUrl
        ? {
            "@id": `${siteUrl}/#business`,
            url: siteUrl,
            image: `${siteUrl}/images/aw-tailoring-collections-ivory.webp`,
          }
        : {}),
      logo: logoUrl,
      name: "Abdul Wahid Tailoring & Embroidery L.L.C. SP",
      alternateName: "عبد الواحد للخياطة و التطريز",
      description:
        "Tailoring and embroidery in Al Nahda, Sharjah, including alterations, custom stitching, embroidery, school and staff uniforms, and clothing collections for men and women.",
      telephone: "+971551907299",
      email: "awahid68@gmail.com",
      address: {
        "@type": "PostalAddress",
        streetAddress: "Shop No. 6, Al Mehairi Building – P-140, Meadhad Rashed",
        addressLocality: "Al Nahda",
        addressRegion: "Sharjah",
        addressCountry: "AE",
      },
      areaServed: { "@type": "City", name: "Sharjah" },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "https://schema.org/Saturday",
            "https://schema.org/Sunday",
            "https://schema.org/Monday",
            "https://schema.org/Tuesday",
            "https://schema.org/Wednesday",
            "https://schema.org/Thursday",
          ],
          opens: "09:00",
          closes: "13:30",
        },
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "https://schema.org/Saturday",
            "https://schema.org/Sunday",
            "https://schema.org/Monday",
            "https://schema.org/Tuesday",
            "https://schema.org/Wednesday",
            "https://schema.org/Thursday",
            "https://schema.org/Friday",
          ],
          opens: "16:00",
          closes: "23:30",
        },
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+971551907299",
          contactType: "shop WhatsApp",
          url: "https://wa.me/971551907299",
          areaServed: "AE",
        },
        {
          "@type": "ContactPoint",
          telephone: "+971559995097",
          contactType: "manager WhatsApp",
          url: "https://wa.me/971559995097",
          areaServed: "AE",
        },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Tailoring services and clothing collections",
        itemListElement: services.map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
  ],
};

export default function StructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />;
}
