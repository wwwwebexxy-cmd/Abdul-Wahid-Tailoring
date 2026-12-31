"use client";

import { useState } from "react";
import Link from "next/link";
import BrandLogo from "@/components/brand/Logo";

const navigation = [
  ["Home", "/#hero"],
  ["Our services", "/#services"],
  ["Why choose us", "/#why-us"],
  ["About us", "/#about"],
  ["Contact", "/#contact"],
] as const;

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-[#D8C391] bg-[#FBF8EE]/95 shadow-[0_8px_26px_rgba(107,74,20,0.12)] backdrop-blur-xl">
        <div className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:gap-5 sm:px-8 lg:px-12">
          <Link href="/#hero" aria-label="Abdul Wahid Tailoring home" onClick={() => setIsOpen(false)}>
            <BrandLogo compact eager />
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
            {navigation.map(([label, href], index) => (
              <Link
                key={href}
                href={href}
                className={"text-sm font-semibold text-[#6B4A14] transition-colors hover:text-[#A9731E] " + (index === 0 ? "text-[#A9731E]" : "")}
              >
                {label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://wa.me/971551907299?text=Hello%20Abdul%20Wahid%20Tailoring%2C%20I%20would%20like%20to%20enquire%20about%20your%20services%20and%20collections."
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp Abdul Wahid Tailoring at +971 55 190 7299"
              title="WhatsApp Abdul Wahid Tailoring"
              className="hidden items-center gap-2 rounded-full bg-[#C9962C] px-5 py-3 text-sm font-extrabold text-[#6B4A14] shadow-[0_8px_18px_rgba(169,115,30,0.2)] transition hover:-translate-y-0.5 hover:bg-[#A9731E] sm:inline-flex"
            >
              <WhatsAppIcon />
              WhatsApp Us
            </a>
            <a
              href="tel:+971551907299"
              className="hidden items-center gap-2 rounded-full bg-[#C9962C] px-5 py-3 text-sm font-extrabold text-[#6B4A14] shadow-[0_8px_18px_rgba(169,115,30,0.2)] transition hover:-translate-y-0.5 hover:bg-[#A9731E] sm:inline-flex"
            >
              <PhoneIcon />
              Call now
            </a>
            <button
              type="button"
              aria-label={isOpen ? "Close navigation" : "Open navigation"}
              aria-expanded={isOpen}
              onClick={() => setIsOpen((value) => !value)}
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F1E3C2] text-[#A9731E] lg:hidden"
            >
              {isOpen ? <CloseIcon /> : <MenuIcon />}
            </button>
          </div>
        </div>
      </div>

      <div
        className={"fixed inset-0 top-20 z-40 bg-[#6B4A14]/25 backdrop-blur-sm transition-opacity lg:hidden " + (isOpen ? "opacity-100" : "pointer-events-none opacity-0")}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />
      <div
        className={"fixed inset-y-0 left-0 z-50 flex w-80 max-w-[85vw] flex-col justify-between bg-[#FBF8EE] p-6 text-[#6B4A14] shadow-2xl transition-transform duration-300 lg:hidden " + (isOpen ? "translate-x-0" : "-translate-x-full")}
      >
        <div>
          <div className="flex items-center justify-between border-b border-[#D8C391] pb-4">
            <BrandLogo compact eager />
            <button type="button" aria-label="Close menu" onClick={() => setIsOpen(false)} className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F1E3C2] text-[#A9731E]">
              <CloseIcon />
            </button>
          </div>
          <nav aria-label="Mobile navigation" className="mt-6 flex flex-col gap-1">
            {navigation.map(([label, href]) => (
              <Link key={href} href={href} onClick={() => setIsOpen(false)} className="rounded-2xl px-4 py-3.5 font-bold text-[#6B4A14] transition hover:bg-[#F1E3C2] hover:text-[#A9731E]">
                {label}
              </Link>
            ))}
          </nav>
        </div>
        <a href="tel:+971551907299" className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#C9962C] py-3.5 font-extrabold text-[#6B4A14]">
          <PhoneIcon />
          Call 055 190 7299
        </a>
      </div>
    </header>
  );
}

function PhoneIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current stroke-[2.5]">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4.8 3.8 8 3l2.1 5.2-2 1.6a14.3 14.3 0 0 0 6.1 6.1l1.6-2 5.2 2.1-.8 3.2a2 2 0 0 1-2.2 1.5C10.2 19.4 4.6 13.8 3.3 6a2 2 0 0 1 1.5-2.2Z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 448 512" className="h-4 w-4" fill="currentColor">
      <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-[2.2]">
      <path strokeLinecap="round" d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 fill-none stroke-current stroke-[2.2]">
      <path strokeLinecap="round" d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}
