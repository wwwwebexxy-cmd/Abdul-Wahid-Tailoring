import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Abdul Wahid Tailoring in Sharjah",
  description: "Meet Abdul Wahid Tailoring & Embroidery L.L.C. SP in Al Nahda, Sharjah, for alterations, custom stitching, embroidery and uniforms.",
  ...(process.env.NEXT_PUBLIC_SITE_URL ? { alternates: { canonical: `${process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "")}/about` } } : {}),
};

export default function AboutPage() {
  return (
    <section className="bg-[#FBF8EE] px-5 pb-24 pt-36 sm:px-8 lg:px-12 lg:pt-44">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
        <div className="relative h-[24rem] overflow-hidden rounded-[2rem] border-8 border-white bg-[#F1E3C2] shadow-[0_22px_50px_rgba(107,74,20,0.12)] sm:h-[38rem]">
          <Image src="/images/aw-tailoring-atelier-ivory.webp" alt="Tailor measuring a cream garment in a bright atelier" fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover object-center" />
        </div>
        <div className="min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#A9731E]">About Abdul Wahid</p>
          <h1 className="font-display mt-5 max-w-2xl text-4xl font-black leading-[1.02] tracking-[-0.05em] text-[#6B4A14] min-[360px]:text-5xl sm:text-7xl">
            Made to fit.<br /><span className="text-[#A9731E]">Made for you.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#6B4A14]">
            Abdul Wahid Tailoring &amp; Embroidery L.L.C. SP offers alterations, custom stitching, embroidery, and school and staff uniform stitching for men and women.
          </p>
          <p className="mt-4 max-w-xl leading-8 text-[#6B4A14]">
            Find our shop at No. 6, Al Mehairi Building – P-140, Meadhad Rashed, Al Nahda, Sharjah. We welcome wholesale and retail enquiries.
          </p>
          <Link href="/#contact" className="mt-9 inline-flex rounded-full bg-[#A9731E] px-7 py-4 text-sm font-extrabold text-white transition hover:bg-[#C9962C]">
            Contact the team
          </Link>
        </div>
      </div>
    </section>
  );
}
