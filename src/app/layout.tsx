import type { Metadata } from "next";
import localFont from "next/font/local";
import { Space_Grotesk } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { SmoothScroll } from "@/components/ui/smooth-scroll";
import { cn } from "@/lib/utils";
import "./globals.css";

const displayFont = localFont({
  src: "../../public/font/display.woff2",
  weight: "100 900",
  variable: "--font-display",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
});

export const metadata: Metadata = {
  title: "IDYNTYFIERS TECHNOLOGY PVT LTD",
  description:
    "Official startup portfolio of IDYNTYFIERS TECHNOLOGY PVT LTD.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "dark",
        displayFont.variable,
        spaceGrotesk.variable,
        "font-sans",
      )}
    >
      <body className="flex min-h-screen flex-col bg-black text-neutral-100 antialiased">
        <noscript>
          <style>{`[data-text-reveal] { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
        <SmoothScroll />
        <Navbar />
        <div className="flex-1 pt-20">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
