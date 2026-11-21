"use client";

import React from "react";
import { cn } from "@/lib/utils";
import { Loader2 } from "lucide-react";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "dark";
  size?: "sm" | "md" | "lg";
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled,
      children,
      ...props
    },
    ref
  ) => {
    const variants = {
      primary:
        "bg-[#FF7700] text-white hover:bg-[#E96800] active:bg-[#D55F00] shadow-sm hover:shadow-md font-semibold border border-transparent",
      secondary:
        "bg-white text-[#17191D] border border-[#E3E7EC] hover:bg-[#F7F8FA] hover:border-[#D1D7E0] hover:shadow-sm active:bg-[#EEF1F4] font-medium",
      outline:
        "bg-transparent text-[#17191D] border border-[#E3E7EC] hover:bg-[#F7F8FA] hover:border-[#D1D7E0] active:bg-[#EEF1F4] font-medium",
      ghost:
        "bg-transparent text-[#626A75] hover:text-[#17191D] hover:bg-[#EEF1F4] active:bg-[#E3E7EC] font-medium",
      dark:
        "bg-[#111318] text-white border border-[#232833] hover:bg-[#1B2027] hover:border-[#333A47] hover:shadow-md active:bg-[#0D0F14] font-medium shadow-sm",
    };

    const sizes = {
      sm: "text-xs px-3.5 py-1.5 rounded-lg gap-1.5",
      md: "text-sm px-4.5 py-2.5 rounded-xl gap-2",
      lg: "text-base px-5.5 py-3 rounded-xl gap-2.5",
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(
          "inline-flex items-center justify-center transition-all duration-200 select-none cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed",
          "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.985] transform-gpu",
          "focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7700] focus-visible:ring-offset-2 focus-visible:ring-offset-white",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading ? (
          <Loader2 className="w-4 h-4 animate-spin flex-shrink-0" />
        ) : (
          leftIcon && <span className="flex-shrink-0 transition-transform duration-200">{leftIcon}</span>
        )}
        <span>{children}</span>
        {!isLoading && rightIcon && (
          <span className="flex-shrink-0 transition-transform duration-200">{rightIcon}</span>
        )}
      </button>
    );
  }
);

Button.displayName = "Button";
