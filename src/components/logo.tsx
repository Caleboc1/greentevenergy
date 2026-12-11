import Image from "next/image";

export function Logo({
  light = false,
  className = "",
}: {
  light?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={light ? "/greentev-logo-light.png" : "/greentev-logo.png"}
      alt="Greentev Energy"
      width={682}
      height={116}
      priority
      className={`h-7 w-auto ${className}`}
    />
  );
}