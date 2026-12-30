"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { services } from "@/data/services";
import ScrollReveal from "@/components/ScrollReveal";

const heroPanels = [
  {
    title: "Alterations",
    subtitle: "A considered fit for every piece.",
    text: "Men’s and women’s clothing alterations, finished with care.",
    image: "/images/aw-tailoring-alterations-ivory.webp",
  },
  {
    title: "Custom Stitching",
    subtitle: "Made to your measurements.",
    text: "New dresses tailored to order for the fit and style you choose.",
    image: "/images/aw-tailoring-custom-stitching-ivory.webp",
  },
  {
    title: "Embroidery",
    subtitle: "Personal details, stitched beautifully.",
    text: "Custom embroidery work for garments and fabrics.",
    image: "/images/aw-tailoring-embroidery-ivory.webp",
  },
  {
    title: "Uniform Stitching",
    subtitle: "For school and staff teams.",
    text: "School uniforms for children and staff uniforms for nurses and workwear.",
    image: "/images/aw-tailoring-uniforms-ivory.webp",
  },
] as const;

const pillars = [
  { title: "Alterations & custom fit", text: "Thoughtful tailoring for men’s and women’s clothing.", icon: "shield" },
  { title: "Made to order", text: "New dresses stitched to your measurements and chosen style.", icon: "leaf" },
  { title: "Custom embroidery", text: "Detailed embroidery work finished with care.", icon: "clock" },
  { title: "Wholesale & retail", text: "Explore clothing collections and tailoring services in one place.", icon: "thumbs-up" },
] as const;

const customerReviews: {
  lang: "en" | "hi" | "ur" | "ar";
  dir: "ltr" | "rtl";
  reviewerName: string;
  reviewerImage: string;
  reviewText: string;
  rating: 4 | 5;
  ratingDescription: (rating: 4 | 5) => string;
}[] = [
  {
    lang: "en",
    dir: "ltr",
    reviewerName: "Aamir Qureshi",
    reviewerImage: "/images/reviews/aamir-qureshi.webp",
    reviewText: "Excellent fitting and neat stitching. My blazer alteration was done perfectly and delivered on time.",
    rating: 5,
    ratingDescription: (rating) => `${rating} out of 5 stars`,
  },
  {
    lang: "hi",
    dir: "ltr",
    reviewerName: "सना मेहता",
    reviewerImage: "/images/reviews/sana-mehta.webp",
    reviewText: "मेरा सूट बहुत सुंदर सिला गया। फिटिंग और कढ़ाई दोनों शानदार थीं। बहुत अच्छी सेवा!",
    rating: 5,
    ratingDescription: (rating) => `5 में से ${rating} स्टार`,
  },
  {
    lang: "ur",
    dir: "rtl",
    reviewerName: "حمزة فاروق",
    reviewerImage: "/images/reviews/hamza-farooq.webp",
    reviewText: "میرے کُرتے کی سلائی بہت اچھی ہوئی۔ ناپ بالکل درست تھا اور کام بھی وقت پر مکمل ہوا۔",
    rating: 5,
    ratingDescription: (rating) => `۵ میں سے ${rating === 4 ? "۴" : "۵"} ستارے`,
  },
  {
    lang: "ar",
    dir: "rtl",
    reviewerName: "عمر ناصر",
    reviewerImage: "/images/reviews/omar-nasser.webp",
    reviewText: "أعجبتني دقة الخياطة وجودة التطريز. كانت النتيجة رائعة والتسليم في الموعد.",
    rating: 5,
    ratingDescription: (rating) => `${rating === 4 ? "٤" : "٥"} من ٥ نجوم`,
  },
];

export default function Home() {
  const [activeCol, setActiveCol] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) return;
    const timer = window.setTimeout(() => setActiveCol((current) => (current + 1) % heroPanels.length), 4500);
    return () => window.clearTimeout(timer);
  }, [activeCol, isHovered]);

  return (
    <div className="overflow-hidden bg-[#FBF8EE] text-[#6B4A14]">
      <section
        id="hero"
        className="relative flex h-[100svh] min-h-[36rem] w-full flex-col overflow-hidden scroll-mt-20 bg-[#F1E3C2] pt-20 lg:h-screen lg:min-h-0 lg:flex-row lg:pt-0"
        onPointerEnter={(event) => event.pointerType === "mouse" && setIsHovered(true)}
        onPointerLeave={(event) => event.pointerType === "mouse" && setIsHovered(false)}
      >
        {heroPanels.map((panel, index) => (
          <div
            key={panel.title}
            className={"group relative z-10 flex w-full cursor-pointer flex-col overflow-hidden border-b-2 border-white/20 transition-all duration-500 last:border-b-0 lg:h-full lg:w-1/4 lg:border-b-0 lg:border-r-2 lg:last:border-r-0 " + (activeCol === index ? "h-[62%] lg:h-full" : "h-[12.5%] lg:h-full")}
            onMouseEnter={() => setActiveCol(index)}
            onClick={() => setActiveCol(index)}
          >
            <Image src={panel.image} alt={panel.title} fill sizes="(min-width: 1024px) 25vw, 100vw" quality={100} className={"object-cover transition-opacity duration-500 " + (activeCol === index ? "opacity-100" : "opacity-80")} />
            <div className={"absolute inset-0 transition-colors duration-500 " + (activeCol === index ? "bg-transparent" : "bg-[#FBF8EE]/15")} />
            <div className={"relative z-10 flex h-full w-full flex-col justify-end p-5 sm:p-8 lg:p-7 xl:p-10 " + (activeCol === index ? "pb-8 sm:pb-10 lg:pb-12" : "justify-center lg:justify-end")}>
              <h2 className={"font-display mt-2 font-black text-[#6B4A14] transition-all duration-500 " + (activeCol === index ? "text-3xl sm:text-4xl" : "text-xl sm:text-2xl lg:text-xl")}>{panel.title}</h2>
              <div className={"overflow-hidden transition-all duration-500 " + (activeCol === index ? "max-h-40 opacity-100" : "max-h-0 opacity-0")}>
                <p className="mt-3 text-sm font-bold leading-6 text-[#6B4A14]">{panel.subtitle}</p>
                <p className="mt-2 max-w-sm text-xs leading-5 text-[#6B4A14]">{panel.text}</p>
                <a href="#contact" className="mt-5 inline-flex rounded-full bg-[#A9731E] px-5 py-2.5 text-xs font-extrabold text-white transition hover:bg-[#C9962C]">Ask about this service →</a>
              </div>
            </div>
          </div>
        ))}
      </section>

      <section id="about" className="scroll-mt-20 bg-[#FBF8EE] px-5 py-20 sm:px-8 lg:py-28 lg:px-12">
        <ScrollReveal>
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="relative w-full max-w-[32rem] min-w-0 lg:col-span-6">
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] border-8 border-[#F1E3C2] shadow-[0_20px_45px_rgba(107,74,20,0.14)]">
              <Image src="/images/aw-tailoring-home-about-4k.webp" alt="Tailor measuring a cream garment in a bright atelier" fill sizes="(min-width: 1280px) 32rem, (min-width: 1024px) 40vw, 100vw" quality={90} className="object-cover" />
            </div>
            <div className="absolute -bottom-5 -right-3 rounded-2xl bg-[#C9962C] px-5 py-4 shadow-xl sm:-right-6">
              <p className="font-display text-2xl font-black text-[#6B4A14]">Made for you</p>
              <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#A9731E]">with care</p>
            </div>
          </div>
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-6">
            <Badge>About Abdul Wahid (Professional Pakistani Tailor)</Badge>
            <h2 className="font-display text-4xl font-black leading-tight tracking-[-0.04em] text-[#6B4A14] sm:text-5xl">
              Tailoring for the way you dress.
            </h2>
            <p className="leading-8 text-[#6B4A14]">
              Abdul Wahid Tailoring &amp; Embroidery L.L.C. SP offers alterations, custom stitching, embroidery, and school and staff uniform stitching for men and women.
            </p>
            <p className="leading-8 text-[#6B4A14]">
              Visit us at Shop No. 6, Al Mehairi Building – P-140, Meadhad Rashed, Al Nahda, Sharjah. We serve wholesale and retail customers.
            </p>
            <div className="grid grid-cols-3 gap-3 pt-2">
              <Stat value="4" label="Core services" />
              <Stat value="M + W" label="Men & women" />
              <Stat value="W + R" label="Wholesale & retail" />
            </div>
            <a href="#contact" className="self-start rounded-full bg-[#A9731E] px-7 py-3.5 font-extrabold text-white transition hover:bg-[#C9962C]">
              Contact our team →
            </a>
          </div>
        </div>
        </ScrollReveal>
      </section>

      <section id="services" className="section-grid scroll-mt-20 bg-[#FBF8EE] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <ScrollReveal>
        <div className="mx-auto max-w-7xl">
          <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <Badge>Our services</Badge>
              <h2 className="font-display mt-4 max-w-2xl text-4xl font-black leading-tight tracking-[-0.04em] text-[#6B4A14] sm:text-5xl">
                Tailoring, embroidery & collections.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-[#6B4A14] md:text-right">
              Alterations and custom work, plus women’s, men’s, school and staff clothing.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article key={service.title} className="group flex min-h-[410px] flex-col overflow-hidden rounded-[2rem] border border-[#D8C391] bg-[#FBF8EE] shadow-[0_10px_30px_rgba(107,74,20,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(107,74,20,0.13)]">
                <div className="relative h-48 w-full overflow-hidden">
                  <Image src={service.image} alt={service.title} fill sizes="(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#F1E3C2]/65 to-transparent" />
                  <span className="absolute bottom-4 left-5 text-xs font-black uppercase tracking-[0.16em] text-white">{service.kicker}</span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
                  <div>
                    <h3 className="font-display text-2xl font-black text-[#6B4A14] sm:text-3xl">{service.title}</h3>
                    <p className="mt-3 max-w-lg leading-7 text-[#6B4A14]">{service.description}</p>
                  </div>
                  <a href="#contact" className="mt-6 inline-flex items-center gap-2 text-sm font-extrabold text-[#A9731E] transition group-hover:gap-4">Ask about this service →</a>
                </div>
              </article>
            ))}
          </div>
        </div>
        </ScrollReveal>
      </section>

      <section id="why-us" className="scroll-mt-20 bg-[#F1E3C2] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <ScrollReveal>
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <Badge>Why Abdul Wahid</Badge>
            <h2 className="font-display mt-4 text-4xl font-black leading-tight tracking-[-0.04em] text-[#6B4A14] sm:text-5xl">
              Craft and fit for every occasion.
            </h2>
            <p className="mt-4 leading-7 text-[#6B4A14]">
              From alterations to custom stitching, embroidery and uniforms, bring your ideas to our Sharjah shop.
            </p>
          </div>
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="flex flex-col gap-4 lg:col-span-7">
              {pillars.map(({ title, text, icon }) => (
                <div key={title} className="flex items-start gap-5 rounded-2xl border border-[#D8C391] bg-[#FBF8EE] p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F1E3C2] text-[#C9962C]"><PillarIcon name={icon} /></div>
                  <div>
                    <h3 className="font-display text-xl font-black text-[#6B4A14]">{title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#6B4A14]">{text}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="rounded-[2rem] bg-[#FBF8EE] p-8 text-[#6B4A14] shadow-lg">
                <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#A9731E]">Abdul Wahid Tailoring</p>
                <h3 className="font-display mt-2 text-3xl font-black">Made to fit your style.</h3>
                <div className="mt-6 space-y-4 text-sm">
                  {["Alterations", "Custom stitching", "Custom embroidery", "School uniforms", "Staff uniforms"].map((item) => (
                    <div key={item} className="flex items-center gap-3 border-b border-[#D8C391] pb-3">
                      <span className="font-black text-[#C9962C]">✓</span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="rounded-[2rem] bg-[#F1E3C2] p-8 text-[#6B4A14] shadow-lg">
                <div className="mb-3 text-[#A9731E]">✦ ✦ ✦</div>
                <p className="font-display text-2xl font-black leading-tight">Your style. Our craft.</p>
                <p className="mt-3 text-sm leading-6 text-[#6B4A14]">Visit our tailoring shop in Al Nahda, Sharjah, for wholesale or retail enquiries.</p>
              </div>
            </div>
          </div>
        </div>
        </ScrollReveal>
      </section>

      <section id="contact" className="scroll-mt-20 bg-[#FBF8EE] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <ScrollReveal>
        <div className="mx-auto max-w-7xl">
          <div className="mb-16 rounded-[2rem] bg-[#F1E3C2] p-8 text-center shadow-sm sm:p-12 lg:p-16">
            <Badge>Let&apos;s connect</Badge>
            <h2 className="font-display mx-auto mt-4 max-w-2xl text-4xl font-black leading-tight text-[#6B4A14] sm:text-5xl">
              Ready for a better fit?
            </h2>
            <p className="mx-auto mt-4 max-w-lg leading-7 text-[#6B4A14]">
              Call or WhatsApp Abdul Wahid Tailoring &amp; Embroidery for stitching, alterations and embroidery enquiries.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a href="tel:+971551907299" className="inline-flex min-w-52 items-center justify-center rounded-full bg-[#C9962C] px-7 py-3.5 font-extrabold text-[#6B4A14] transition hover:bg-[#A9731E]">
                Call 055 190 7299 →
              </a>
              <a
                href="https://wa.me/971551907299?text=Hello%20Abdul%20Wahid%20Tailoring%20%26%20Embroidery%2C%20I%20would%20like%20to%20enquire%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp Abdul Wahid Tailoring at +971 55 190 7299"
                className="inline-flex min-w-52 items-center justify-center gap-2 rounded-full bg-[#C9962C] px-7 py-3.5 font-extrabold text-[#6B4A14] transition hover:bg-[#A9731E]"
              >
                <svg aria-hidden="true" viewBox="0 0 448 512" className="h-4 w-3.5" fill="currentColor">
                  <path d="M380.9 97.1C339 55.1 283.2 32 223.9 32c-122.4 0-222 99.6-222 222 0 39.1 10.2 77.3 29.6 111L0 480l117.7-30.9c32.4 17.7 68.9 27 106.1 27h.1c122.3 0 224.1-99.6 224.1-222 0-59.3-25.2-115-67.1-157zm-157 341.6c-33.2 0-65.7-8.9-94-25.7l-6.7-4-69.8 18.3L72 359.2l-4.4-7c-18.5-29.4-28.2-63.3-28.2-98.2 0-101.7 82.8-184.5 184.6-184.5 49.3 0 95.6 19.2 130.4 54.1 34.8 34.9 56.2 81.2 56.1 130.5 0 101.8-84.9 184.6-186.6 184.6zm101.2-138.2c-5.5-2.8-32.8-16.2-37.9-18-5.1-1.9-8.8-2.8-12.5 2.8-3.7 5.6-14.3 18-17.6 21.8-3.2 3.7-6.5 4.2-12 1.4-32.6-16.3-54-29.1-75.5-66-5.7-9.8 5.7-9.1 16.3-30.3 1.8-3.7.9-6.9-.5-9.7-1.4-2.8-12.5-30.1-17.1-41.2-4.5-10.8-9.1-9.3-12.5-9.5-3.2-.2-6.9-.2-10.6-.2-3.7 0-9.7 1.4-14.8 6.9-5.1 5.6-19.4 19-19.4 46.3 0 27.3 19.9 53.7 22.6 57.4 2.8 3.7 39.1 59.7 94.8 83.8 35.2 15.2 49 16.5 66.6 13.9 10.7-1.6 32.8-13.4 37.4-26.4 4.6-13 4.6-24.1 3.2-26.4-1.3-2.5-5-3.9-10.5-6.6z" />
                </svg>
                WhatsApp us
              </a>
            </div>
          </div>
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <h3 className="font-display text-3xl font-black text-[#6B4A14]">Get in touch</h3>
              <p className="mt-3 leading-7 text-[#6B4A14]">Contact the shop for tailoring, embroidery, collections and uniform enquiries.</p>
              <div className="mt-8 space-y-4">
                <ContactCard label="Shop & WhatsApp" value="+971 55 190 7299" detail="Call or WhatsApp the shop" href="https://wa.me/971551907299" />
                <ContactCard label="Manager · Abdul Wahid" value="+971 55 999 5097" detail="WhatsApp" href="https://wa.me/971559995097" />
                <ContactCard label="Email us" value="awahid68@gmail.com" detail="Direct correspondence" href="mailto:awahid68@gmail.com" />
                <div className="rounded-2xl bg-[#F1E3C2] p-5 text-sm">
                  <p className="font-bold uppercase tracking-wider text-[#6B4A14]">Find us</p>
                  <p className="mt-2 font-bold text-[#6B4A14]">Shop 6, Al Mehairi Building – P-140</p>
                  <p className="text-[#6B4A14]">Meadhad Rashed, Al Nahda, Sharjah, UAE</p>
                  <p className="mt-3 font-bold text-[#6B4A14]">Working hours</p>
                  <p className="text-[#6B4A14]">Saturday–Thursday: 9:00 AM–1:30 PM, 4:00 PM–11:30 PM</p>
                  <p className="text-[#6B4A14]">Friday: 4:00 PM–11:30 PM</p>
                  <p className="text-[#6B4A14]">Lunch break: 1:30 PM–4:00 PM</p>
                </div>
              </div>
            </div>
            <div className="relative min-h-[20rem] min-w-0 overflow-hidden rounded-[2rem] border-8 border-[#F1E3C2] bg-[#F1E3C2] shadow-[0_18px_40px_rgba(107,74,20,0.12)] sm:min-h-[24rem] lg:col-span-7">
              <iframe
                title="Abdul Wahid Tailoring location map in Al Nahda, Sharjah"
                src="https://www.google.com/maps?q=Meadhad+Rashed+Al+Mehairi+Building+P-140+Shop+6+Al+Nahda+Sharjah+United+Arab+Emirates&output=embed"
                className="absolute inset-0 h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute bottom-4 left-4 right-4 z-10 flex flex-col gap-3 rounded-2xl border border-white/30 bg-[#6B4A14]/90 p-4 text-[#FBF8EE] shadow-lg backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-[#C9962C]">Find us</p>
                  <p className="mt-1 text-sm font-bold">Al Mehairi Building – P-140, Shop 6, Al Nahda, Sharjah</p>
                </div>
                <a href="https://www.google.com/maps/search/?api=1&query=Meadhad+Rashed+Al+Mehairi+Building+P-140+Shop+6+Al+Nahda+Sharjah+United+Arab+Emirates" target="_blank" rel="noreferrer" className="inline-flex shrink-0 items-center justify-center rounded-full bg-[#C9962C] px-4 py-2.5 text-xs font-extrabold text-[#6B4A14] transition hover:bg-[#A9731E]">
                  Open map
                </a>
              </div>
            </div>
          </div>
        </div>
        </ScrollReveal>
      </section>

      <section id="reviews" className="section-grid scroll-mt-20 bg-[#FBF8EE] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <ScrollReveal>
          <div className="mx-auto max-w-7xl">
            <div className="mx-auto mb-12 max-w-2xl text-center">
              <Badge>REVIEWS</Badge>
              <h2 className="font-display mt-4 text-4xl font-black leading-tight tracking-[-0.04em] text-[#6B4A14] sm:text-5xl">
                Our Customers
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-center leading-7 text-[#6B4A14]">
                Your trust and appreciation mean the world to us. Thank you for your valuable feedback and for being a part of our journey. Your satisfaction inspires us to do better every day!
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {customerReviews.map((review) => (
                <article
                  key={review.lang}
                  lang={review.lang}
                  dir={review.dir}
                  className="flex min-h-[300px] flex-col rounded-[1.7rem] border border-[#D8C391] bg-[#F1E3C2] p-6 shadow-[0_10px_30px_rgba(107,74,20,0.05)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(107,74,20,0.13)]"
                >
                  <div className="flex items-center gap-3">
                    <Image
                      src={review.reviewerImage}
                      alt={`${review.reviewerName}, illustrative sample profile portrait`}
                      width={56}
                      height={56}
                      className="h-14 w-14 shrink-0 rounded-full border-2 border-[#C9962C] object-cover shadow-sm"
                      sizes="56px"
                    />
                    <div className="min-w-0">
                      <p className="break-words text-sm font-extrabold text-[#6B4A14]">{review.reviewerName}</p>
                    </div>
                  </div>
                  <blockquote className="mt-5 flex-1 leading-7 text-[#6B4A14]">{review.reviewText}</blockquote>
                  <div className="mt-6 border-t border-[#D8C391] pt-4">
                    <div
                      className="flex items-center gap-0.5 text-[#A9731E]"
                      role="img"
                      aria-label={review.ratingDescription(review.rating)}
                    >
                      {Array.from({ length: review.rating }, (_, index) => (
                        <svg
                          key={index}
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          className="h-5 w-5"
                          fill="currentColor"
                          stroke="currentColor"
                          strokeWidth="1.6"
                        >
                          <path strokeLinejoin="round" d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}

function PillarIcon({ name }: { name: "shield" | "leaf" | "clock" | "thumbs-up" }) {
  const commonProps = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.9,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    className: "h-6 w-6",
  };

  if (name === "shield") {
    return <svg {...commonProps}><path d="M12 3 20 6v5c0 5-3.4 8.7-8 10-4.6-1.3-8-5-8-10V6l8-3Z" /><path d="m8.5 12 2.2 2.2 4.8-5" /></svg>;
  }

  if (name === "leaf") {
    return <svg {...commonProps}><path d="M20 4C10.5 4 5 8.5 5 15c0 2.8 2.2 5 5 5 6.5 0 10-6.7 10-16Z" /><path d="M4 21c2.5-4.3 5.8-7.6 10-10" /></svg>;
  }

  if (name === "clock") {
    return <svg {...commonProps}><circle cx="12" cy="12" r="8.5" /><path d="M12 7v5l3.2 2" /><path d="M5 4.5 3.5 6M19 4.5 20.5 6" /></svg>;
  }

  return <svg {...commonProps}><path d="M7.5 10.5V8.2a1.7 1.7 0 0 1 3.4 0v2.3" /><path d="M10.9 10.5V6.8a1.7 1.7 0 0 1 3.4 0v3.7" /><path d="M14.3 10.5V8.1a1.7 1.7 0 0 1 3.4 0v5.5c0 3.2-2.2 5.4-5.4 5.4H9.8c-1.4 0-2.7-.7-3.4-1.8L4.1 13a1.6 1.6 0 0 1 2.8-1.6l1.3 1.9" /></svg>;
}

function Badge({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center gap-2 rounded-full bg-[#F1E3C2] px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.08em] text-[#A9731E]">✦ {children}</span>;
}

function Stat({ value, label }: { value: string; label: string }) {
  return <div className="rounded-2xl border border-[#D8C391] bg-[#FBF8EE] p-4 text-center shadow-sm"><span className="block font-display text-2xl font-black text-[#A9731E]">{value}</span><span className="text-xs font-bold text-[#6B4A14]">{label}</span></div>;
}

function ContactCard({ label, value, detail, href }: { label: string; value: string; detail: string; href: string }) {
  return <a href={href} className="flex items-center gap-4 rounded-2xl bg-[#F1E3C2] p-5 transition hover:-translate-y-1 hover:shadow-md"><div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F1E3C2] text-xl font-black text-[#C9962C]">+</div><div className="min-w-0"><div className="text-xs font-bold uppercase tracking-wider text-[#6B4A14]">{label}</div><div className="truncate font-bold text-[#6B4A14]">{value}</div><div className="text-xs text-[#6B4A14]">{detail}</div></div></a>;
}
