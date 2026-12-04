"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  Eye,
  EyeOff,
  Globe,
  Info,
  Lock,
  Mail,
  Moon,
  ShieldCheck,
  Sun,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";

export type LoginThemeMode = "light" | "dark";

export interface NetXdrSignInPayload {
  email: string;
  password: string;
  rememberMe: boolean;
}

export interface NetXdrAuthHandlers {
  /**
   * Connect this handler to the real authentication API when integrating
   * the external auth repository. Return or throw an Error for API errors.
   */
  onSignIn?: (payload: NetXdrSignInPayload) => Promise<void> | void;
  onGoogleSignIn?: () => Promise<void> | void;
  onForgotPassword?: (email: string) => void;
  onCreateAccount?: () => void;
}

interface NetXdrLoginExperienceProps extends NetXdrAuthHandlers {
  /** "page" fills viewport cleanly; "showcase" embeds comfortably inside XdrConsoleShowcase */
  mode?: "page" | "showcase";
  defaultTheme?: LoginThemeMode;
}

const LEFT_FEATURES = [
  {
    id: "detection",
    label: "Advanced Threat Detection",
    Icon: ShieldCheck,
  },
  {
    id: "response",
    label: "Automated Response",
    Icon: Zap,
  },
  {
    id: "visibility",
    label: "Enterprise Visibility",
    Icon: BarChart3,
  },
] as const;

export function NetXdrBrandMark({
  dark,
  compact = false,
}: {
  dark: boolean;
  compact?: boolean;
}) {
  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {/* Dual-tone Netcradus NET XDR geometric monogram */}
      <svg
        viewBox="0 0 32 32"
        className={compact ? "w-6 h-6 shrink-0" : "w-7 h-7 shrink-0"}
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M6.5 26.5V5.5L21 26.5"
          stroke={dark ? "#F8FAFC" : "#0F172A"}
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M25.5 5.5V26.5"
          stroke="#F47721"
          strokeWidth="4.2"
          strokeLinecap="round"
        />
      </svg>
      <span
        className={cn(
          "font-manrope font-extrabold tracking-tight leading-none",
          compact ? "text-base" : "text-lg sm:text-xl",
          dark ? "text-white" : "text-[#0F172A]"
        )}
      >
        NET <span className="text-[#F47721]">XDR</span>
      </span>
    </span>
  );
}

export function NetXdrLoginExperience({
  mode = "page",
  defaultTheme = "light",
  onSignIn,
  onGoogleSignIn,
  onForgotPassword,
  onCreateAccount,
}: NetXdrLoginExperienceProps) {
  const [theme, setTheme] = useState<LoginThemeMode>(defaultTheme);
  const [language, setLanguage] = useState<"English" | "English (UK)">("English");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
  }>({});
  const [integrationNotice, setIntegrationNotice] = useState<string | null>(
    null
  );

  const isDark = theme === "dark";
  const isPage = mode === "page";

  const validateForm = (): boolean => {
    const errors: { email?: string; password?: string } = {};
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      errors.email = "Enter your work email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      errors.email = "Enter a valid email address.";
    }

    if (!password) {
      errors.password = "Enter your password.";
    } else if (password.length < 8) {
      errors.password = "Password must be at least 8 characters.";
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIntegrationNotice(null);

    if (!validateForm()) return;

    if (!onSignIn) {
      setIntegrationNotice(
        "UI ready for authentication integration. Connect the onSignIn handler in NetXdrLoginExperience to your backend auth API."
      );
      return;
    }

    try {
      setIsSubmitting(true);
      await onSignIn({
        email: email.trim(),
        password,
        rememberMe,
      });
    } catch (err) {
      setIntegrationNotice(
        err instanceof Error
          ? err.message
          : "Authentication request failed. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleAction = async () => {
    setIntegrationNotice(null);
    if (!onGoogleSignIn) {
      setIntegrationNotice(
        "Google SSO UI ready. Connect the onGoogleSignIn handler to your identity provider."
      );
      return;
    }
    await onGoogleSignIn();
  };

  const handleForgotAction = () => {
    setIntegrationNotice(null);
    if (!onForgotPassword) {
      setIntegrationNotice(
        "Password recovery flow will connect to your authentication repository reset route."
      );
      return;
    }
    onForgotPassword(email.trim());
  };

  const handleCreateAccountAction = () => {
    setIntegrationNotice(null);
    if (!onCreateAccount) {
      setIntegrationNotice(
        "Account onboarding will connect to your authentication repository registration flow."
      );
      return;
    }
    onCreateAccount();
  };

  return (
    <div
      data-theme={theme}
      className={cn(
        "relative w-full overflow-hidden transition-colors duration-300",
        isPage ? "min-h-[100dvh] flex flex-col justify-between" : "rounded-xl",
        isDark
          ? "bg-[#0B101B] text-[#F8FAFC]"
          : "bg-[#F8FAFC] text-[#0F172A]"
      )}
    >
      {/* Subtle Restrained Enterprise Horizon Accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background: isDark
            ? "radial-gradient(ellipse 68% 54% at 18% 18%, rgba(30, 41, 59, 0.45) 0%, transparent 65%)"
            : "radial-gradient(ellipse 68% 54% at 18% 18%, rgba(226, 232, 240, 0.45) 0%, transparent 68%)",
        }}
      />

      {/* Subtle Bottom Hairline Horizon Curves */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 200"
        preserveAspectRatio="none"
        className={cn(
          "pointer-events-none absolute bottom-0 inset-x-0 w-full",
          isPage ? "h-40 sm:h-48" : "h-28 sm:h-36"
        )}
        fill="none"
      >
        <path
          d="M-40 165 C 280 75, 580 185, 960 115 C 1180 72, 1340 135, 1480 95"
          stroke="#F47721"
          strokeOpacity={isDark ? "0.35" : "0.28"}
          strokeWidth="1.25"
        />
        <path
          d="M-20 185 C 320 110, 640 190, 1020 138 C 1220 110, 1360 155, 1480 130"
          stroke={isDark ? "#94A3B8" : "#CBD5E1"}
          strokeOpacity={isDark ? "0.14" : "0.55"}
          strokeWidth="1"
        />
      </svg>

      {/* Top Header Bar: Brand on Left, Theme & Language Controls on Right */}
      <header
        className={cn(
          "relative z-10 w-full mx-auto flex items-center justify-between gap-3",
          isPage
            ? "max-w-6xl px-5 sm:px-8 pt-6 sm:pt-8"
            : "px-5 sm:px-8 pt-5 sm:pt-6"
        )}
      >
        {isPage ? (
          <Link
            href="/products/xdr"
            aria-label="NET XDR Home"
            className="rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47721]"
          >
            <NetXdrBrandMark dark={isDark} />
          </Link>
        ) : (
          <NetXdrBrandMark dark={isDark} compact />
        )}

        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Light / Dark Theme Toggle */}
          <button
            type="button"
            onClick={() => setTheme((prev) => (prev === "light" ? "dark" : "light"))}
            aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-manrope text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47721]",
              isDark
                ? "border-white/15 bg-[#131B2B] text-slate-200 hover:border-white/30"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 shadow-xs"
            )}
          >
            {isDark ? (
              <>
                <Sun className="w-3.5 h-3.5 text-[#F47721]" aria-hidden="true" />
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-slate-600" aria-hidden="true" />
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
          </button>

          {/* Compact Language Selector */}
          <button
            type="button"
            onClick={() =>
              setLanguage((prev) =>
                prev === "English" ? "English (UK)" : "English"
              )
            }
            aria-label="Select interface language"
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-manrope text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47721]",
              isDark
                ? "border-white/15 bg-[#131B2B] text-slate-200 hover:border-white/30"
                : "border-slate-200 bg-white text-slate-700 hover:border-slate-300 shadow-xs"
            )}
          >
            <Globe className="w-3.5 h-3.5 opacity-75" aria-hidden="true" />
            <span>{language}</span>
          </button>
        </div>
      </header>

      {/* Main Split-Screen Workspace */}
      <div
        className={cn(
          "relative z-10 w-full mx-auto flex-1 flex items-center",
          isPage
            ? "max-w-6xl px-5 sm:px-8 py-8 sm:py-12"
            : "px-5 sm:px-8 py-6 sm:py-9"
        )}
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* LEFT PANEL: Enterprise Value Proposition & 3 Feature Rows */}
          <div className="lg:col-span-6 space-y-5 sm:space-y-6">
            <div className="flex items-center gap-3">
              <span
                className={cn(
                  "font-manrope text-[11px] font-bold tracking-[0.18em] uppercase",
                  isDark ? "text-slate-400" : "text-slate-500"
                )}
              >
                NEXT-GEN SECURITY PLATFORM
              </span>
              <span className="h-[1.5px] w-12 bg-[#F47721]/80" aria-hidden="true" />
            </div>

            <div className="space-y-3">
              <h1
                className={cn(
                  "font-manrope font-bold tracking-[-0.025em] leading-[1.1]",
                  isPage
                    ? "text-3xl sm:text-4xl lg:text-[2.75rem]"
                    : "text-2xl sm:text-3xl lg:text-[2.25rem]",
                  isDark ? "text-white" : "text-[#0F172A]"
                )}
              >
                Unified Security{" "}
                <span className="block">
                  Intelligence at{" "}
                  <span className="text-[#F47721]">Scale</span>
                </span>
              </h1>

              <div
                className={cn(
                  "font-manrope text-sm sm:text-[15px] leading-relaxed max-w-md",
                  isDark ? "text-slate-300" : "text-slate-600"
                )}
              >
                <p
                  className={cn(
                    "font-semibold",
                    isDark ? "text-slate-100" : "text-slate-800"
                  )}
                >
                  Detect. Respond. Stay Secure.
                </p>
                <p className="mt-0.5">
                  Get complete visibility and control across your digital ecosystem.
                </p>
              </div>
            </div>

            {/* Three Compact Feature Rows (hidden on narrow mobile to keep form priority) */}
            <ul className="hidden sm:grid grid-cols-1 gap-3 pt-1 max-w-sm">
              {LEFT_FEATURES.map(({ id, label, Icon }) => (
                <li key={id} className="flex items-center gap-3.5">
                  <span
                    className={cn(
                      "w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 transition-colors",
                      isDark
                        ? "bg-[#131C2D] border-white/10 text-[#F47721]"
                        : "bg-white border-slate-200/90 text-[#F47721] shadow-xs"
                    )}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span
                    className={cn(
                      "font-manrope text-sm font-medium",
                      isDark ? "text-slate-200" : "text-slate-700"
                    )}
                  >
                    {label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT PANEL: Clean SaaS Login Card */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div
              className={cn(
                "w-full max-w-[410px] rounded-2xl border p-6 sm:p-8 transition-colors duration-300",
                isDark
                  ? "bg-[#111827] border-white/12 shadow-[0_26px_68px_-22px_rgba(0,0,0,0.75)]"
                  : "bg-white border-slate-200/90 shadow-[0_24px_60px_-24px_rgba(15,23,42,0.14)]"
              )}
            >
              {/* Card Header with Compact NET XDR Brand & Welcome Title */}
              <div className="space-y-1.5 mb-6">
                <div className="mb-3">
                  <NetXdrBrandMark dark={isDark} compact />
                </div>
                <h2
                  className={cn(
                    "font-manrope text-2xl font-bold tracking-tight",
                    isDark ? "text-white" : "text-[#0F172A]"
                  )}
                >
                  Welcome Back
                </h2>
                <p
                  className={cn(
                    "font-manrope text-xs sm:text-[13px]",
                    isDark ? "text-slate-400" : "text-slate-500"
                  )}
                >
                  Sign in to continue to NET XDR
                </p>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {/* Email Input */}
                <div className="space-y-1">
                  <label htmlFor={`${mode}-xdr-email`} className="sr-only">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail
                      className={cn(
                        "w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none",
                        isDark ? "text-slate-400" : "text-slate-400"
                      )}
                      aria-hidden="true"
                    />
                    <input
                      id={`${mode}-xdr-email`}
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (fieldErrors.email) {
                          setFieldErrors((prev) => ({ ...prev, email: undefined }));
                        }
                      }}
                      placeholder="Email Address"
                      aria-invalid={Boolean(fieldErrors.email)}
                      className={cn(
                        "w-full rounded-xl border pl-10 pr-3.5 py-2.5 font-manrope text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#F47721]/25",
                        isDark
                          ? "bg-[#182235] border-white/15 text-white placeholder:text-slate-400 focus:border-[#F47721]"
                          : "bg-[#F8FAFC] border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#F47721]",
                        fieldErrors.email && "border-rose-500 focus:border-rose-500"
                      )}
                    />
                  </div>
                  {fieldErrors.email && (
                    <p role="alert" className="font-manrope text-xs text-rose-500 pl-1">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>

                {/* Password Input */}
                <div className="space-y-1">
                  <label htmlFor={`${mode}-xdr-password`} className="sr-only">
                    Password
                  </label>
                  <div className="relative">
                    <Lock
                      className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
                      aria-hidden="true"
                    />
                    <input
                      id={`${mode}-xdr-password`}
                      type={showPassword ? "text" : "password"}
                      name="password"
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        if (fieldErrors.password) {
                          setFieldErrors((prev) => ({
                            ...prev,
                            password: undefined,
                          }));
                        }
                      }}
                      placeholder="Password"
                      aria-invalid={Boolean(fieldErrors.password)}
                      className={cn(
                        "w-full rounded-xl border pl-10 pr-10 py-2.5 font-manrope text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#F47721]/25",
                        isDark
                          ? "bg-[#182235] border-white/15 text-white placeholder:text-slate-400 focus:border-[#F47721]"
                          : "bg-[#F8FAFC] border-slate-200 text-slate-900 placeholder:text-slate-400 focus:bg-white focus:border-[#F47721]",
                        fieldErrors.password &&
                          "border-rose-500 focus:border-rose-500"
                      )}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className={cn(
                        "absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47721]",
                        isDark
                          ? "text-slate-400 hover:text-slate-200"
                          : "text-slate-400 hover:text-slate-700"
                      )}
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" aria-hidden="true" />
                      ) : (
                        <Eye className="w-4 h-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>
                  {fieldErrors.password && (
                    <p role="alert" className="font-manrope text-xs text-rose-500 pl-1">
                      {fieldErrors.password}
                    </p>
                  )}
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex items-center justify-between gap-2 pt-0.5">
                  <label className="inline-flex items-center gap-2 cursor-pointer select-none">
                    <span className="relative flex items-center justify-center">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="peer sr-only"
                      />
                      <span
                        className={cn(
                          "w-4 h-4 rounded border flex items-center justify-center transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#F47721]",
                          rememberMe
                            ? "bg-[#F47721] border-[#F47721] text-white"
                            : isDark
                            ? "bg-[#182235] border-white/25"
                            : "bg-white border-slate-300"
                        )}
                      >
                        {rememberMe && <Check className="w-3 h-3" aria-hidden="true" />}
                      </span>
                    </span>
                    <span
                      className={cn(
                        "font-manrope text-xs",
                        isDark ? "text-slate-300" : "text-slate-600"
                      )}
                    >
                      Remember me
                    </span>
                  </label>

                  <button
                    type="button"
                    onClick={handleForgotAction}
                    className="font-manrope text-xs font-semibold text-[#F47721] hover:text-[#E26612] transition-colors focus-visible:outline-none focus-visible:underline"
                  >
                    Forgot password?
                  </button>
                </div>

                {/* Primary Sign In CTA */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full rounded-xl bg-[#F47721] hover:bg-[#E06716] disabled:opacity-65 px-5 py-2.5 font-manrope text-sm font-semibold text-white shadow-[0_8px_20px_-6px_rgba(244,119,33,0.45)] flex items-center justify-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#F47721]"
                >
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  <span>{isSubmitting ? "Signing In..." : "Sign In"}</span>
                </button>

                {/* Honest Integration Notice Banner when Backend Auth Not Yet Connected */}
                {integrationNotice && (
                  <div
                    role="status"
                    className={cn(
                      "rounded-xl border px-3 py-2 flex items-start gap-2 font-manrope text-xs leading-relaxed",
                      isDark
                        ? "bg-slate-900/90 border-[#F47721]/40 text-slate-200"
                        : "bg-orange-50/75 border-orange-200 text-slate-700"
                    )}
                  >
                    <Info
                      className="w-4 h-4 text-[#F47721] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{integrationNotice}</span>
                  </div>
                )}

                {/* OR Divider */}
                <div className="relative flex items-center py-1">
                  <div
                    className={cn(
                      "flex-grow border-t",
                      isDark ? "border-white/10" : "border-slate-200"
                    )}
                  />
                  <span
                    className={cn(
                      "mx-3 font-manrope text-[11px] font-medium uppercase",
                      isDark ? "text-slate-500" : "text-slate-400"
                    )}
                  >
                    OR
                  </span>
                  <div
                    className={cn(
                      "flex-grow border-t",
                      isDark ? "border-white/10" : "border-slate-200"
                    )}
                  />
                </div>

                {/* Continue with Google Button */}
                <button
                  type="button"
                  onClick={handleGoogleAction}
                  className={cn(
                    "w-full rounded-xl border px-4 py-2.5 font-manrope text-xs sm:text-sm font-medium flex items-center justify-center gap-2.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F47721]",
                    isDark
                      ? "bg-[#182235] border-white/15 text-slate-100 hover:bg-[#1E2A42]"
                      : "bg-white border-slate-200 text-slate-800 hover:bg-slate-50 shadow-2xs"
                  )}
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4 shrink-0" aria-hidden="true">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </button>
              </form>

              {/* Footer Create Account Link */}
              <div
                className={cn(
                  "mt-5 text-center font-manrope text-xs",
                  isDark ? "text-slate-400" : "text-slate-500"
                )}
              >
                Don&apos;t have an account?{" "}
                <button
                  type="button"
                  onClick={handleCreateAccountAction}
                  className="font-semibold text-[#F47721] hover:text-[#E26612] transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  Create Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NetXdrLoginExperience;
