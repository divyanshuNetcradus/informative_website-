import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import SmoothScroll from "@/components/animations/SmoothScroll";
import CustomCursor from "@/components/animations/CustomCursor";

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
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-white text-[#17191D] antialiased selection:bg-[#FF7700] selection:text-white">
        <SmoothScroll>
          <CustomCursor />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
