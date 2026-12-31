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
    ? "h-24 w-24 object-contain sm:h-28 sm:w-28"
    : compact
      ? "h-16 w-16 object-contain sm:h-[4.5rem] sm:w-[4.5rem]"
      : "h-52 w-52 object-contain sm:h-60 sm:w-60";
  const sizes = small
    ? "(min-width: 640px) 112px, 96px"
    : compact
      ? "(min-width: 640px) 72px, 64px"
      : "(min-width: 640px) 240px, 208px";

  return (
    <Image
      src="/assets/brand-logo.png"
      alt="AW Collection logo — Style, Elegance, You"
      width={1254}
      height={1254}
      loading={eager ? "eager" : "lazy"}
      sizes={sizes}
      className={className}
    />
  );
}
