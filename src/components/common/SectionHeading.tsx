import React from "react";
import { cn } from "@/lib/utils";

export interface SectionHeadingProps extends React.HTMLAttributes<HTMLDivElement> {
  kicker?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = "left",
  className,
  ...props
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "space-y-3",
        align === "center" && "text-center mx-auto max-w-3xl",
        align === "left" && "max-w-2xl",
        className
      )}
      {...props}
    >
      {kicker && (
        <span className="inline-block text-xs font-mono font-semibold uppercase tracking-wider text-[#FF7700]">
          {kicker}
        </span>
      )}
      <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#17191D]">
        {title}
      </h2>
      {description && (
        <p className="text-base sm:text-lg text-[#626A75] leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}
