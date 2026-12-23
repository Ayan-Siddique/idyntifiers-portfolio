import type { Metadata } from "next";
import { Inter, Geist } from "next/font/google";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { cn } from "@/lib/utils";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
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
      className={cn("dark", inter.variable, "font-sans", geist.variable)}
    >
      <body className="flex min-h-screen flex-col bg-black text-neutral-100 antialiased">
        <noscript>
          <style>{`[data-text-reveal] { opacity: 1 !important; transform: none !important; }`}</style>
        </noscript>
        <Navbar />
        <div className="flex-1 pt-20">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
