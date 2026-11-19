import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import SmoothScroll from "@/components/animations/SmoothScroll";

export const metadata: Metadata = {
  title: {
    default: "Netcradus | Next-Generation Product-First Cybersecurity",
    template: "%s | Netcradus",
  },
  description:
    "Netcradus engineers proprietary, intelligent cybersecurity products and resilient digital architectures for mission-critical enterprise environments.",
  metadataBase: new URL("http://localhost:3000"),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased selection:bg-blue-600 selection:text-white">
        <SmoothScroll>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
