"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { newsletterFormSchema, type NewsletterFormData } from "@/lib/validations/newsletter";
import { AnimatedButton } from "@/components/animations/ButtonInteraction";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export function NewsletterForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<NewsletterFormData>({
    resolver: zodResolver(newsletterFormSchema),
    defaultValues: { email: "" },
  });

  const onSubmit = async (data: NewsletterFormData) => {
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || "Subscription failed.");
      }

      setStatus("success");
      reset();
    } catch (err: unknown) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <div className="w-full max-w-md">
      {status === "success" ? (
        <div className="p-3 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] flex items-center gap-2 text-sm">
          <CheckCircle2 className="w-4 h-4 flex-shrink-0 text-[#059669]" />
          <span>Subscribed. Thank you for subscribing to updates.</span>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <input
              type="email"
              {...register("email")}
              placeholder="Enter your corporate email"
              className="flex-1 min-w-0 px-3.5 py-2.5 text-sm rounded-lg border border-[#E3E7EC] bg-white text-[#17191D] placeholder:text-[#89919B] focus:outline-none focus:ring-2 focus:ring-[#FF7700]/20 focus:border-[#FF7700] disabled:bg-[#F7F8FA] transition-colors"
              disabled={status === "loading"}
            />
            <AnimatedButton type="submit" variant="primary" disabled={status === "loading"} className="shrink-0">
              {status === "loading" ? <Loader2 className="w-4 h-4 animate-spin" /> : "Subscribe"}
            </AnimatedButton>
          </div>
          {errors.email && <p className="text-xs text-[#DC2626] font-medium">{errors.email.message}</p>}
          {status === "error" && (
            <div className="flex items-center gap-1.5 text-xs text-[#DC2626]">
              <AlertCircle className="w-3.5 h-3.5" />
              <span>{errorMessage}</span>
            </div>
          )}
        </form>
      )}
    </div>
  );
}
