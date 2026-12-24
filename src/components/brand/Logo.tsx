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
      src="/images/aw-tailoring-logo-transparent-outlined.png"
      alt="Abdul Wahid Tailoring & Embroidery L.L.C. SP — عبد الواحد للخياطة و التطريز"
      width={1899}
      height={506}
      priority={compact}
      className={(small ? "h-12 w-[7.5rem] object-contain sm:h-14 sm:w-[8.5rem]" : compact ? "h-14 w-[8.5rem] object-contain sm:h-16 sm:w-[9.5rem]" : "h-24 w-56 object-contain") + (stroke ? " footer-logo-stroke" : "")}
    />
  );
}
