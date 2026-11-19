import React from "react";
import { cn } from "@/lib/utils";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = "text", label, error, helperText, id, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label
            htmlFor={inputId}
            className="block text-sm font-medium text-[#17191D]"
          >
            {label}
          </label>
        )}
        <input
          id={inputId}
          type={type}
          ref={ref}
          className={cn(
            "w-full px-3.5 py-2.5 rounded-lg border bg-white text-[#17191D] placeholder:text-[#89919B] text-sm",
            "transition-colors duration-150 focus:outline-none",
            error
              ? "border-[#DC2626] focus:ring-2 focus:ring-[#DC2626]/20 focus:border-[#DC2626]"
              : "border-[#E3E7EC] hover:border-[#D1D7E0] focus:ring-2 focus:ring-[#FF7700]/20 focus:border-[#FF7700]",
            "disabled:bg-[#F7F8FA] disabled:text-[#89919B] disabled:cursor-not-allowed",
            className
          )}
          {...props}
        />
        {error ? (
          <p className="text-xs font-medium text-[#DC2626]">{error}</p>
        ) : (
          helperText && (
            <p className="text-xs text-[#626A75]">{helperText}</p>
          )
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
