import Image from "next/image";

export default function BrandLogo({
  compact = false,
  stroke = false,
  small = false,
}: {
  compact?: boolean;
  stroke?: boolean;
  small?: boolean;
}) {
  return (
    <Image
      src="/images/Luxury%20Gold%20AW%20Tailoring%20Logo.png"
      alt="Abdul Wahid Tailoring & Embroidery L.L.C. SP — عبد الواحد للخياطة و التطريز"
      width={2172}
      height={724}
      priority={compact}
      className={"brand-logo " + (small ? "h-12 w-[7.5rem] object-contain sm:h-14 sm:w-[8.5rem]" : compact ? "h-14 w-[9.25rem] object-contain sm:h-16 sm:w-[10.25rem] xl:w-[12.5rem]" : "h-24 w-56 object-contain") + (stroke ? " footer-logo-stroke" : "")}
    />
  );
}
