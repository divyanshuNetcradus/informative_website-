"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  Loader2,
} from "lucide-react";
import {
  contactFormSchema,
  COUNTRY_CODES,
  ENQUIRY_TYPES,
  type ContactFormData,
  type ContactFormInput,
} from "@/lib/validations/contact";
import { AnimatedButton } from "@/components/animations/ButtonInteraction";
import { cn } from "@/lib/utils";

const inputBaseClass =
  "w-full min-h-11 px-3.5 py-2 rounded-lg border bg-[#F7F8FA] text-[#17191D] placeholder:text-[#89919B] text-base sm:text-sm transition-colors duration-150 focus:outline-none focus:bg-white focus-visible:ring-2 focus-visible:ring-[#FF7700]/20 focus-visible:border-[#FF7700] disabled:opacity-60 disabled:cursor-not-allowed";

const inputValidBorder = "border-[#D5DBE3] hover:border-[#B8C1CC]";
const inputErrorBorder =
  "border-[#DC2626] bg-[#FEF2F2]/40 focus-visible:ring-[#DC2626]/20 focus-visible:border-[#DC2626]";

interface FieldErrorProps {
  id: string;
  message?: string;
}

function FieldError({ id, message }: FieldErrorProps) {
  if (!message) return null;
  return (
    <p
      id={id}
      className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#DC2626]"
    >
      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

/**
 * Floating enterprise contact form connected to `/api/contact`.
 */
export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [feedbackMessage, setFeedbackMessage] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormInput, unknown, ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    mode: "onTouched",
    reValidateMode: "onChange",
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      countryCode: "+44",
      phone: "",
      company: "",
      enquiryType: "",
      message: "",
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setStatus("loading");
    setFeedbackMessage("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const payload = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          payload.error || "Unable to submit your message. Please try again."
        );
      }

      setStatus("success");
      setFeedbackMessage(
        "Thank you. Your enquiry has been received—our team will respond within 24–48 business hours."
      );
      reset();
    } catch (err: unknown) {
      setStatus("error");
      setFeedbackMessage(
        err instanceof Error
          ? err.message
          : "Something went wrong while sending your message."
      );
    }
  };

  const isLoading = status === "loading";

  return (
    <div className="w-full max-w-[540px] lg:ml-auto rounded-2xl border border-[#E3E7EC] bg-white p-5 sm:p-6 lg:p-7 shadow-[0_24px_64px_-16px_rgba(17,19,24,0.42)]">
      <div className="mb-4 space-y-1">
        <h2
          id="contact-form-heading"
          className="font-editorial text-2xl sm:text-[28px] font-normal tracking-[-0.015em] leading-[1.1] text-[#17191D]"
        >
          Send Us a <em className="italic font-normal text-[#FF7700]">Message</em>
        </h2>
        <p className="font-manrope text-xs sm:text-sm text-[#626A75] leading-relaxed">
          Tell us a little about your requirements. Our team will get back to you.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        aria-labelledby="contact-form-heading"
        noValidate
        className="space-y-3 font-manrope"
      >
        <div role="status" aria-live="polite">
          {status === "success" && (
            <div className="mb-2 flex items-start gap-3 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5] p-4 text-[#065F46]">
              <CheckCircle2
                className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]"
                aria-hidden="true"
              />
              <p className="text-sm font-medium leading-snug">
                {feedbackMessage}
              </p>
            </div>
          )}

          {status === "error" && (
            <div className="mb-2 flex items-start gap-3 rounded-xl border border-[#FECACA] bg-[#FEF2F2] p-4 text-[#991B1B]">
              <AlertCircle
                className="mt-0.5 h-5 w-5 shrink-0 text-[#DC2626]"
                aria-hidden="true"
              />
              <p className="text-sm font-medium leading-snug">
                {feedbackMessage}
              </p>
            </div>
          )}
        </div>

        {/* First Name & Last Name */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="firstName"
              className="mb-1.5 block text-xs font-semibold tracking-wide text-[#17191D]"
            >
              First Name <span className="text-[#FF7700]" aria-hidden="true">*</span>
            </label>
            <input
              id="firstName"
              type="text"
              autoComplete="given-name"
              enterKeyHint="next"
              required
              aria-required="true"
              aria-invalid={errors.firstName ? "true" : "false"}
              aria-describedby={
                errors.firstName ? "firstName-error" : undefined
              }
              disabled={isLoading}
              placeholder="Your first name"
              {...register("firstName")}
              className={cn(
                inputBaseClass,
                errors.firstName ? inputErrorBorder : inputValidBorder
              )}
            />
            <FieldError
              id="firstName-error"
              message={errors.firstName?.message}
            />
          </div>

          <div>
            <label
              htmlFor="lastName"
              className="mb-1.5 block text-xs font-semibold tracking-wide text-[#17191D]"
            >
              Last Name <span className="text-[#FF7700]" aria-hidden="true">*</span>
            </label>
            <input
              id="lastName"
              type="text"
              autoComplete="family-name"
              enterKeyHint="next"
              required
              aria-required="true"
              aria-invalid={errors.lastName ? "true" : "false"}
              aria-describedby={errors.lastName ? "lastName-error" : undefined}
              disabled={isLoading}
              placeholder="Your last name"
              {...register("lastName")}
              className={cn(
                inputBaseClass,
                errors.lastName ? inputErrorBorder : inputValidBorder
              )}
            />
            <FieldError id="lastName-error" message={errors.lastName?.message} />
          </div>
        </div>

        {/* Business Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-[#17191D]"
          >
            Business Email{" "}
            <span className="text-[#FF7700]" aria-hidden="true">*</span>
          </label>
          <input
            id="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            autoCapitalize="none"
            autoCorrect="off"
            spellCheck={false}
            enterKeyHint="next"
            required
            aria-required="true"
            aria-invalid={errors.email ? "true" : "false"}
            aria-describedby={errors.email ? "email-error" : undefined}
            disabled={isLoading}
            placeholder="Your business email"
            {...register("email")}
            className={cn(
              inputBaseClass,
              errors.email ? inputErrorBorder : inputValidBorder
            )}
          />
          <FieldError id="email-error" message={errors.email?.message} />
        </div>

        {/* Phone Number (with Country Code) & Company Name */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
          <div className="sm:col-span-7">
            <label
              htmlFor="phone"
              className="mb-1.5 block text-xs font-semibold tracking-wide text-[#17191D]"
            >
              Phone Number{" "}
              <span className="text-[#FF7700]" aria-hidden="true">*</span>
            </label>
            <div className="flex items-stretch gap-2">
              <div className="relative w-[108px] shrink-0">
                <select
                  id="countryCode"
                  aria-label="Country code"
                  required
                  aria-required="true"
                  aria-invalid={errors.countryCode ? "true" : "false"}
                  aria-describedby={
                    errors.countryCode ? "phone-error" : undefined
                  }
                  disabled={isLoading}
                  {...register("countryCode")}
                  className={cn(
                    inputBaseClass,
                    "appearance-none px-2.5 pr-7 cursor-pointer font-medium",
                    errors.countryCode ? inputErrorBorder : inputValidBorder
                  )}
                >
                  {COUNTRY_CODES.map((item) => (
                    <option key={item.code} value={item.code}>
                      {item.label}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  className="pointer-events-none absolute right-2 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#626A75]"
                  aria-hidden="true"
                />
              </div>

              <input
                id="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                enterKeyHint="next"
                required
                aria-required="true"
                aria-invalid={errors.phone ? "true" : "false"}
                aria-describedby={errors.phone ? "phone-error" : undefined}
                disabled={isLoading}
                placeholder="Your phone number"
                {...register("phone")}
                className={cn(
                  inputBaseClass,
                  "min-w-0 flex-1",
                  errors.phone ? inputErrorBorder : inputValidBorder
                )}
              />
            </div>
            <FieldError
              id="phone-error"
              message={errors.countryCode?.message || errors.phone?.message}
            />
          </div>

          <div className="sm:col-span-5">
            <label
              htmlFor="company"
              className="mb-1.5 block text-xs font-semibold tracking-wide text-[#17191D]"
            >
              Company Name{" "}
              <span className="text-[#FF7700]" aria-hidden="true">*</span>
            </label>
            <input
              id="company"
              type="text"
              autoComplete="organization"
              enterKeyHint="next"
              required
              aria-required="true"
              aria-invalid={errors.company ? "true" : "false"}
              aria-describedby={errors.company ? "company-error" : undefined}
              disabled={isLoading}
              placeholder="Your company"
              {...register("company")}
              className={cn(
                inputBaseClass,
                errors.company ? inputErrorBorder : inputValidBorder
              )}
            />
            <FieldError id="company-error" message={errors.company?.message} />
          </div>
        </div>

        {/* Enquiry Type */}
        <div>
          <label
            htmlFor="enquiryType"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-[#17191D]"
          >
            Enquiry Type{" "}
            <span className="text-[#FF7700]" aria-hidden="true">*</span>
          </label>
          <div className="relative">
            <select
              id="enquiryType"
              required
              aria-required="true"
              aria-invalid={errors.enquiryType ? "true" : "false"}
              aria-describedby={
                errors.enquiryType ? "enquiryType-error" : undefined
              }
              disabled={isLoading}
              {...register("enquiryType")}
              className={cn(
                inputBaseClass,
                "appearance-none pr-10 cursor-pointer",
                errors.enquiryType ? inputErrorBorder : inputValidBorder
              )}
            >
              <option value="" disabled>
                Select an enquiry type
              </option>
              {ENQUIRY_TYPES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#626A75]"
              aria-hidden="true"
            />
          </div>
          <FieldError
            id="enquiryType-error"
            message={errors.enquiryType?.message}
          />
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="message"
            className="mb-1.5 block text-xs font-semibold tracking-wide text-[#17191D]"
          >
            Message <span className="text-[#FF7700]" aria-hidden="true">*</span>
          </label>
          <textarea
            id="message"
            rows={3}
            required
            aria-required="true"
            aria-invalid={errors.message ? "true" : "false"}
            aria-describedby={errors.message ? "message-error" : undefined}
            disabled={isLoading}
            placeholder="Tell us about your security infrastructure, project goals, or timeline..."
            {...register("message")}
            className={cn(
              inputBaseClass,
              "min-h-[88px] resize-y leading-relaxed",
              errors.message ? inputErrorBorder : inputValidBorder
            )}
          />
          <FieldError id="message-error" message={errors.message?.message} />
        </div>

        {/* Primary CTA */}
        <div className="pt-1">
          <AnimatedButton
            type="submit"
            variant="primary"
            disabled={isLoading}
            className="min-h-12 w-full rounded-xl px-6 py-3 text-sm font-semibold tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF7700] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
          >
            {isLoading ? (
              <span className="inline-flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Sending Message...</span>
              </span>
            ) : (
              "Send Message"
            )}
          </AnimatedButton>

          <p className="mt-3 text-center text-xs text-[#626A75]">
            Our team typically responds within 24–48 business hours.
          </p>
        </div>
      </form>
    </div>
  );
}

export default ContactForm;
