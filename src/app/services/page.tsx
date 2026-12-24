import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { services } from "@/data/services";

export const metadata: Metadata = {
  title: "Tailoring Services & Clothing Collections in Sharjah",
  description: "Explore alterations, custom stitching, embroidery, uniforms and women’s and men’s clothing collections at Abdul Wahid Tailoring in Al Nahda, Sharjah.",
  ...(process.env.NEXT_PUBLIC_SITE_URL ? { alternates: { canonical: `${process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "")}/services` } } : {}),
};

export default function ServicesPage() {
  return (
    <section className="section-grid bg-[#FBF8EE] px-5 pb-24 pt-36 sm:px-8 lg:px-12 lg:pt-44">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-end gap-10 lg:grid-cols-[.85fr_1.15fr]">
          <div className="min-w-0">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#A9731E]">Services &amp; collections</p>
            <h1 className="font-display mt-5 max-w-3xl text-5xl font-black leading-[1.02] tracking-[-0.05em] text-[#6B4A14] sm:text-7xl">
              Tailoring for men and women.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6B4A14]">
              Explore alterations, custom stitching, embroidery, uniforms and clothing collections, available wholesale and retail.
            </p>
          </div>
          <div className="relative h-64 min-w-0 overflow-hidden rounded-[2rem] border-8 border-white bg-[#F1E3C2] shadow-[0_18px_40px_rgba(107,74,20,0.12)] sm:h-80">
          <Image src="/images/aw-tailoring-collections-ivory.webp" alt="Tailored women’s and men’s clothing displayed in a Sharjah atelier" fill sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover object-center" />
          </div>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.title} className="rounded-[1.7rem] border border-[#D8C391] bg-[#FBF8EE] p-7 shadow-[0_10px_28px_rgba(107,74,20,0.05)]">
              <p className="mt-8 text-xs font-extrabold uppercase tracking-[0.14em] text-[#A9731E]">{service.kicker}</p>
              <h2 className="font-display mt-2 text-2xl font-black text-[#6B4A14]">{service.title}</h2>
              <p className="mt-3 leading-7 text-[#6B4A14]">{service.description}</p>
            </article>
          ))}
        </div>
        <Link href="/#contact" className="mt-10 inline-flex rounded-full bg-[#A9731E] px-7 py-4 text-sm font-extrabold text-white transition hover:bg-[#C9962C]">
          Ask about tailoring
        </Link>
      </div>
    </section>
  );
}
