import type { Metadata } from "next";
import { NetXdrLoginExperience } from "@/components/auth/NetXdrLoginExperience";

export const metadata: Metadata = {
  title: "Sign In — NET XDR",
  description:
    "Sign in to Netcradus NET XDR for unified security intelligence, threat detection, and autonomous response.",
};

/**
 * Auth integration point:
 * Connect real authentication handlers from the Netcradus auth repository
 * (`onSignIn`, `onGoogleSignIn`, `onForgotPassword`, `onCreateAccount`)
 * inside a client wrapper or pass bound server/client callbacks below.
 */
export default function LoginPage() {
  return <NetXdrLoginExperience mode="page" defaultTheme="light" />;
}
