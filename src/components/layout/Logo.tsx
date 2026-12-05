import Image from "next/image";
import { cn } from "@/lib/utils";
import logo from "../../../public/brand/logo-full.png";

/** Official Shree Karni Cargo logo — used as supplied, never recoloured. */
export function Logo({ className, preload = false }: { className?: string; preload?: boolean }) {
  return (
    <Image
      src={logo}
      alt="Shree Karni Cargo — Transport, Logistics, Supply Chain"
      preload={preload}
      sizes="(max-width: 640px) 140px, 180px"
      className={cn("h-12 w-auto", className)}
    />
  );
}
