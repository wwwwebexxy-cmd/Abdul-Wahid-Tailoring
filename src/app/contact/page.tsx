import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Abdul Wahid Tailoring in Sharjah",
  description: "Visit Abdul Wahid Tailoring & Embroidery at Shop 6, Al Mehairi Building – P-140, Al Nahda, Sharjah, or call or WhatsApp the shop.",
  ...(process.env.NEXT_PUBLIC_SITE_URL ? { alternates: { canonical: `${process.env.NEXT_PUBLIC_SITE_URL.replace(/\/+$/, "")}/contact` } } : {}),
};

export default function ContactPage() {
  return (
    <section className="bg-[#F1E3C2] px-5 pb-24 pt-36 sm:px-8 lg:px-12 lg:pt-44">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-start lg:gap-20">
        <div className="min-w-0">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#A9731E]">Contact</p>
          <h1 className="font-display mt-5 text-5xl font-black leading-[1.02] tracking-[-0.05em] text-[#6B4A14] sm:text-7xl">
            Let&apos;s make it fit.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-[#6B4A14]">
            Call or WhatsApp the shop for alterations, custom stitching, embroidery, uniforms and collection enquiries.
          </p>
        </div>
        <div className="min-w-0 rounded-[2rem] bg-[#FBF8EE] p-6 shadow-[0_18px_50px_rgba(107,74,20,0.1)] sm:p-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#A9731E]">Abdul Wahid Tailoring &amp; Embroidery</p>
          <h2 className="font-display mt-2 text-3xl font-black text-[#6B4A14]">Get in touch</h2>
          <div className="mt-8 space-y-5 text-[#6B4A14]">
            <p><span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#6B4A14]">Address</span><span className="mt-1 block font-bold leading-7">Meadhad Rashed, Al Mehairi Building – P-140, Shop No. 6,<br />Al Nahda, Sharjah, United Arab Emirates</span><span className="mt-1 block text-sm text-[#6B4A14]">Next to Nesto Hypermarket · Same building as Kalyan Jewellers and Noor Roastery</span></p>
            <p><span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#6B4A14]">Shop · Call or WhatsApp</span><a href="https://wa.me/971551907299" className="mt-1 block font-bold text-[#A9731E]">+971 55 190 7299</a></p>
            <p><span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#6B4A14]">Manager · Abdul Wahid</span><a href="https://wa.me/971559995097" className="mt-1 block font-bold text-[#A9731E]">+971 55 999 5097 · WhatsApp</a></p>
            <p><span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#6B4A14]">Email</span><a href="mailto:awahid68@gmail.com" className="mt-1 block break-all font-bold text-[#A9731E]">awahid68@gmail.com</a></p>
            <p><span className="block text-xs font-extrabold uppercase tracking-[0.14em] text-[#6B4A14]">Working hours</span><span className="mt-1 block leading-7">Saturday–Thursday: 9:00 AM–1:30 PM, 4:00 PM–11:30 PM<br />Friday: 4:00 PM–11:30 PM<br />Lunch break: 1:30 PM–4:00 PM</span></p>
          </div>
          <a href="https://wa.me/971551907299?text=Hello%20Abdul%20Wahid%20Tailoring" target="_blank" rel="noreferrer" className="mt-9 flex justify-center rounded-2xl bg-[#A9731E] px-5 py-4 text-sm font-extrabold text-white transition hover:bg-[#C9962C]">
            WhatsApp the shop
          </a>
        </div>
      </div>
    </section>
  );
}
