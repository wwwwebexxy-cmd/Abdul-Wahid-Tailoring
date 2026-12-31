import Image from "next/image";

export default function BrandLogo({
  compact = false,
  small = false,
  eager = false,
}: {
  compact?: boolean;
  small?: boolean;
  eager?: boolean;
}) {
  const className = small
    ? "h-12 w-[7.5rem] object-contain sm:h-14 sm:w-[8.5rem]"
    : compact
      ? "h-14 w-[9.25rem] object-contain sm:h-16 sm:w-[10.25rem] xl:w-[12.5rem]"
      : "h-24 w-56 object-contain";
  const sizes = small
    ? "(min-width: 640px) 136px, 120px"
    : compact
      ? "(min-width: 1280px) 200px, (min-width: 640px) 164px, 148px"
      : "224px";

  return (
    <Image
      src="/assets/final-brand-logo.png"
      alt="AW Collection logo — Style, Elegance, You"
      width={2172}
      height={724}
      loading={eager ? "eager" : "lazy"}
      sizes={sizes}
      className={className}
    />
  );
}
