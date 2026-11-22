import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "panel" | "bare" | "dark";
  size?: "sm" | "md" | "lg" | "navbar";
  className?: string;
  asLink?: boolean;
}

export function BrandLogo({
  variant = "dark",
  size = "md",
  className,
  asLink = true,
}: BrandLogoProps) {
  // Original aspect ratio is 938 x 117 (~8.017 : 1)
  const sizeConfig = {
    sm: {
      width: 120,
      height: 15,
      imgClass: "h-3.5 w-auto",
      panelClass: "px-2.5 py-1.5 rounded-md",
    },
    md: {
      width: 160,
      height: 20,
      imgClass: "h-5 w-auto",
      panelClass: "px-3 py-1.5 rounded-lg",
    },
    lg: {
      width: 200,
      height: 25,
      imgClass: "h-6.5 w-auto",
      panelClass: "px-4 py-2.5 rounded-xl",
    },
    navbar: {
      width: 200,
      height: 25,
      imgClass: "w-[185px] sm:w-[200px] h-auto object-contain",
      panelClass: "",
    },
  };

  const currentSize = sizeConfig[size] || sizeConfig.md;
  const isDarkVariant = variant === "dark";
  const logoSrc = isDarkVariant
    ? "/brand/netcradus-logo-dark.png"
    : "/brand/netcradus-logo.png";

  const logoContent = (
    <div
      className={cn(
        "inline-flex items-center justify-center select-none",
        variant === "panel" &&
          "bg-[#111318] border border-[#232833] hover:border-[#333a47] transition-all duration-200 shadow-sm",
        variant === "panel" && currentSize.panelClass,
        className
      )}
    >
      <Image
        src={logoSrc}
        alt="Netcradus"
        width={currentSize.width}
        height={currentSize.height}
        priority
        className={cn("object-contain", currentSize.imgClass)}
      />
    </div>
  );

  if (asLink) {
    return (
      <Link
        href="/"
        className="inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7700] rounded-lg"
        aria-label="Netcradus Homepage"
      >
        {logoContent}
      </Link>
    );
  }

  return logoContent;
}
