import type { Metadata } from "next";
import { KasLabShell } from "@/components/kas/KasLabShell";

export const metadata: Metadata = {
  title: "Lab Aplikasi Kas Web2 vs Web3 | UBIC Study Jam",
  description:
    "Praktik langsung membandingkan aplikasi pencatatan keuangan Web2 (database terpusat) dan Web3 (rantai blok SHA-256 + 3 Node + MetaMask Sepolia).",
};

export default function KasLabPage() {
  return <KasLabShell />;
}
