import type { Metadata, Viewport } from "next";
import { DM_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Kenalan dengan Web3 & Blockchain | UBIC × HIMA Informatika",
  description:
    "Panduan visual paling sederhana dan mudah dipahami untuk pemula yang baru pertama kali mengenal Web3 dan Blockchain.",
  authors: [{ name: "UBIC (UNU Blockchain Innovation Club)" }],
  keywords: [
    "Blockchain",
    "Web3",
    "Study Jam",
    "UBIC",
    "HIMA Informatika",
    "Pemula",
  ],
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#F2F7FC",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      className={`${dmSans.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F2F7FC] text-[#0F172A] font-sans selection:bg-[#BAE6FD] selection:text-[#0F172A] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
