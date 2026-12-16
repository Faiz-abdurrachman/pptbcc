import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

const jetBrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Study Jam Web3: Tahap Pondasi | UBIC × HIMA Informatika",
  description:
    "Deck presentasi interaktif Study Jam Web3 Tahap Pondasi oleh UBIC dan HIMA Informatika UNU Yogyakarta: cara kerja blockchain, live SHA-256, simulasi rantai blok, dompet testnet, dan bedah Block Explorer.",
  authors: [{ name: "UBIC (UNU Blockchain Innovation Club)" }],
  keywords: [
    "Blockchain",
    "Web3",
    "Study Jam",
    "UBIC",
    "HIMA Informatika",
    "SHA-256",
    "Ethereum",
    "Smart Contract",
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
      className={`${plusJakartaSans.variable} ${jetBrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F2F7FC] text-[#0F172A] font-sans selection:bg-[#BAE6FD] selection:text-[#0F172A] overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
