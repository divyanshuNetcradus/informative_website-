"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormData } from "@/lib/validations/contact";
import { AnimatedButton } from "@/components/animations/ButtonInteraction";
import { CheckCircle2, AlertCircle, Loader2 } from "lucide-react";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("loading");
    setErrorMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to send message. Please try again.");
      }

      setStatus("success");
      reset();
    } catch (err: unknown) {
      setStatus("error");
      setErrorMessage(err instanceof Error ? err.message : "Something went wrong.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 max-w-xl mx-auto">
      {status === "success" && (
        <div className="p-4 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#065F46] flex items-center gap-3">
          <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-[#059669]" />
          <p className="text-sm font-medium">Thank you! Your message has been received. Our team will respond promptly.</p>
        </div>
      )}

      {status === "error" && (
        <div className="p-4 rounded-xl bg-[#FEF2F2] border border-[#FECACA] text-[#991B1B] flex items-center gap-3">
          <AlertCircle className="w-5 h-5 flex-shrink-0 text-[#DC2626]" />
          <p className="text-sm font-medium">{errorMessage}</p>
        </div>
      )}

      <div>
        <label htmlFor="name" className="block text-sm font-medium text-[#17191D] mb-1.5">
          Full Name
        </label>
        <input
          id="name"
          type="text"
          {...register("name")}
          className="w-full px-3.5 py-2.5 rounded-lg border border-[#E3E7EC] bg-white text-[#17191D] placeholder:text-[#89919B] text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF7700]/20 focus:border-[#FF7700] disabled:bg-[#F7F8FA] disabled:cursor-not-allowed"
          placeholder="Jane Doe"
          disabled={status === "loading"}
        />
        {errors.name && <p className="text-xs text-[#DC2626] font-medium mt-1.5">{errors.name.message}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium text-[#17191D] mb-1.5">
          Corporate Email Address
        </label>
        <input
          id="email"
          type="email"
          {...register("email")}
          className="w-full px-3.5 py-2.5 rounded-lg border border-[#E3E7EC] bg-white text-[#17191D] placeholder:text-[#89919B] text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF7700]/20 focus:border-[#FF7700] disabled:bg-[#F7F8FA] disabled:cursor-not-allowed"
          placeholder="jane@enterprise.com"
          disabled={status === "loading"}
        />
        {errors.email && <p className="text-xs text-[#DC2626] font-medium mt-1.5">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="subject" className="block text-sm font-medium text-[#17191D] mb-1.5">
          Subject / Area of Inquiry
        </label>
        <input
          id="subject"
          type="text"
          {...register("subject")}
          className="w-full px-3.5 py-2.5 rounded-lg border border-[#E3E7EC] bg-white text-[#17191D] placeholder:text-[#89919B] text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF7700]/20 focus:border-[#FF7700] disabled:bg-[#F7F8FA] disabled:cursor-not-allowed"
          placeholder="Enterprise Product Evaluation"
          disabled={status === "loading"}
        />
        {errors.subject && <p className="text-xs text-[#DC2626] font-medium mt-1.5">{errors.subject.message}</p>}
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-[#17191D] mb-1.5">
          Technical Specifications / Message
        </label>
        <textarea
          id="message"
          rows={5}
          {...register("message")}
          className="w-full px-3.5 py-2.5 rounded-lg border border-[#E3E7EC] bg-white text-[#17191D] placeholder:text-[#89919B] text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#FF7700]/20 focus:border-[#FF7700] disabled:bg-[#F7F8FA] disabled:cursor-not-allowed resize-y"
          placeholder="Describe your inquiry or project requirements..."
          disabled={status === "loading"}
        />
        {errors.message && <p className="text-xs text-[#DC2626] font-medium mt-1.5">{errors.message.message}</p>}
      </div>

      <AnimatedButton
        type="submit"
        variant="primary"
        disabled={status === "loading"}
        className="w-full py-3 text-sm font-semibold justify-center"
      >
        {status === "loading" ? (
          <span className="flex items-center gap-2">
            <Loader2 className="w-4 h-4 animate-spin" /> Sending Message...
          </span>
        ) : (
          "Send Message"
        )}
      </AnimatedButton>
    </form>
  );
}
