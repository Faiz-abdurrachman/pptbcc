import React from "react";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { PresentationDeck } from "@/components/deck/PresentationDeck";

export const metadata: Metadata = {
  title: "Materi Lengkap (26 Slide) | UBIC × HIMA Informatika",
  description:
    "Deck pendalaman teknis 26 slide: Live SHA-256 Mining, Kode 0x & Biner, PoW vs PoS, Privasi & KYC, Hukum MUI/OJK, serta 3 Praktek Langsung.",
};

export default function LengkapPage() {
  return (
    <PresentationDeck
      brandName="UBIC / Materi Lengkap (26 Slide)"
      overviewTitle="Ikhtisar Materi Lengkap Web3 & Blockchain"
      durationLabel="Materi Lengkap"
      headerAction={
        <Link
          href="/#slide-1"
          className="liquid-pill rounded-full px-3 py-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#0284C7] hover:border-[#7DD3FC] transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.8} />
          <span>Deck Pengantar</span>
        </Link>
      }
    />
  );
}
