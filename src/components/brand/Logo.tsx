import Image from "next/image";

export default function BrandLogo({
  compact = false,
  stroke = false,
  small = false,
  transparent = false,
}: {
  compact?: boolean;
  stroke?: boolean;
  small?: boolean;
  transparent?: boolean;
}) {
  return (
    <Image
      src={transparent ? "/images/aw-tailoring-logo-transparent.png" : "/images/aw-tailoring-logo.png"}
      alt="Abdul Wahid Tailoring & Embroidery L.L.C. SP — عبد الواحد للخياطة و التطريز"
      width={transparent ? 1899 : 2172}
      height={transparent ? 506 : 724}
      priority={compact}
      className={(small ? "h-12 w-[7.5rem] object-contain sm:h-14 sm:w-[8.5rem]" : compact ? "h-14 w-[8.5rem] object-contain sm:h-16 sm:w-[9.5rem]" : "h-24 w-56 object-contain") + (stroke ? " footer-logo-stroke" : "")}
    />
  );
}
