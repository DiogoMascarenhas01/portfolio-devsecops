import Image from "next/image";

export function Logo({ className, compacta }: { className?: string; compacta?: boolean }) {
  return <Image src={compacta ? "/logo-cyberpunk-compacta.svg" : "/logo-cyberpunk.svg"} alt="" width={220} height={220} unoptimized priority className={className} />;
}
