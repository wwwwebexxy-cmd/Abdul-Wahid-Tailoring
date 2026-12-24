import Link from "next/link";
import BrandLogo from "@/components/brand/Logo";

export default function Footer() {
  return (
    <footer className="bg-[#F1E3C2] px-5 pb-8 pt-16 text-[#6B4A14] sm:px-8 lg:px-12">
      <div className="mx-auto grid max-w-7xl gap-12 border-b border-[#D8C391] pb-12 text-center md:grid-cols-2 md:text-left lg:grid-cols-12 lg:gap-8">
        <div className="min-w-0 lg:col-span-5">
          <div className="inline-block">
            <BrandLogo compact small />
          </div>
          <p className="mt-6 max-w-sm text-sm leading-7 text-[#6B4A14]">
            Abdul Wahid Tailoring &amp; Embroidery L.L.C. SP — alterations, custom stitching, embroidery and uniforms in Sharjah.
          </p>
          <p className="mt-5 text-sm font-bold text-[#6B4A14]">Alterations &amp; Stitching for Men &amp; Women – Wholesale &amp; Retail</p>
          <a
            href="https://wa.me/971551907299"
            target="_blank"
            rel="noreferrer"
            aria-label="WhatsApp Abdul Wahid Tailoring"
            className="mt-6 inline-flex items-center gap-3 rounded-full border border-[#A9731E]/40 px-4 py-2.5 text-sm font-bold text-[#6B4A14] transition hover:border-[#A9731E] hover:bg-[#FBF8EE]"
          >
            <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-none stroke-current" strokeWidth="1.8">
              <path d="M20 11.7a8 8 0 0 1-11.9 7L4 20l1.3-4A8 8 0 1 1 20 11.7Z" />
              <path d="M9 8.4c.3-.5.7-.5 1-.1l1 1.5c.2.3.1.6-.1.8l-.5.6c.7 1.3 1.6 2.1 2.9 2.7l.5-.6c.2-.2.5-.3.8-.1l1.4.8c.4.2.5.6.2.9-.5.7-1.2 1-2 1-2.7-.3-5.9-3.3-6.1-5.8-.1-.8.3-1.4.9-1.7Z" />
            </svg>
            WhatsApp the shop
          </a>
        </div>

        <div className="min-w-0 lg:col-span-3">
          <h3 className="font-display text-lg font-bold">Explore</h3>
          <div className="mt-4 flex flex-col gap-3 text-sm text-[#6B4A14]">
            <Link href="/#hero" className="transition hover:text-[#A9731E]">Home</Link>
            <Link href="/#services" className="transition hover:text-[#A9731E]">Our services</Link>
            <Link href="/#why-us" className="transition hover:text-[#A9731E]">Why choose us</Link>
            <Link href="/#about" className="transition hover:text-[#A9731E]">About us</Link>
            <Link href="/#contact" className="transition hover:text-[#A9731E]">Contact</Link>
          </div>
        </div>

        <div className="min-w-0 lg:col-span-4">
          <h3 className="font-display text-lg font-bold">Get in touch</h3>
          <div className="mt-4 space-y-3 text-sm leading-6 text-[#6B4A14]">
            <p>Shop No. 6, Al Mehairi Building – P-140,<br />Meadhad Rashed, Al Nahda, Sharjah, UAE</p>
            <a className="block transition hover:text-[#A9731E]" href="tel:+971551907299">Shop: +971 55 190 7299</a>
            <a className="block transition hover:text-[#A9731E]" href="https://wa.me/971559995097">Manager: +971 55 999 5097</a>
            <a className="block break-all transition hover:text-[#A9731E]" href="mailto:awahid68@gmail.com">awahid68@gmail.com</a>
            <p>Sat–Thu: 9:00 AM–1:30 PM, 4:00 PM–11:30 PM<br />Fri: 4:00 PM–11:30 PM</p>
          </div>
        </div>
      </div>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 pt-7 text-center text-xs text-[#6B4A14] md:flex-row md:text-left">
        <p>© 2026 Abdul Wahid Tailoring &amp; Embroidery L.L.C. SP</p>
        <p>Al Nahda, Sharjah • UAE</p>
      </div>
    </footer>
  );
}
