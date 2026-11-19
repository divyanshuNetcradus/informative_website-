import React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "brand" | "success" | "warning" | "error" | "dark";
  size?: "sm" | "md";
  dot?: boolean;
}

export function Badge({
  className,
  variant = "default",
  size = "md",
  dot = false,
  children,
  ...props
}: BadgeProps) {
  const variants = {
    default:
      "bg-[#EEF1F4] text-[#17191D] border-[#E3E7EC]",
    brand:
      "bg-[#FFF3E8] text-[#C95500] border-[#FFD0A8]",
    success:
      "bg-[#ECFDF5] text-[#065F46] border-[#A7F3D0]",
    warning:
      "bg-[#FFFBEB] text-[#92400E] border-[#FDE68A]",
    error:
      "bg-[#FEF2F2] text-[#991B1B] border-[#FECACA]",
    dark:
      "bg-[#111318] text-white border-[#232833]",
  };

  const dotColors = {
    default: "bg-[#89919B]",
    brand: "bg-[#FF7700]",
    success: "bg-[#059669]",
    warning: "bg-[#D97706]",
    error: "bg-[#DC2626]",
    dark: "bg-[#FF7700]",
  };

  const sizes = {
    sm: "text-[11px] px-2 py-0.5 gap-1",
    md: "text-xs px-2.5 py-1 gap-1.5",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center font-medium rounded-full border tracking-wide uppercase font-mono select-none",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn("w-1.5 h-1.5 rounded-full flex-shrink-0", dotColors[variant])}
          aria-hidden="true"
        />
      )}
      <span>{children}</span>
    </span>
  );
}
