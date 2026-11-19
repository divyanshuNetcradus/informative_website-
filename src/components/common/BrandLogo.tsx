import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BrandLogoProps {
  variant?: "panel" | "bare";
  size?: "sm" | "md" | "lg";
  className?: string;
  asLink?: boolean;
}

export function BrandLogo({
  variant = "panel",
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
      width: 152,
      height: 19,
      imgClass: "h-5 w-auto",
      panelClass: "px-3 py-1.5 rounded-lg",
    },
    lg: {
      width: 200,
      height: 25,
      imgClass: "h-6.5 w-auto",
      panelClass: "px-4 py-2.5 rounded-xl",
    },
  };

  const currentSize = sizeConfig[size];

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
        src="/brand/netcradus-logo.png"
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
