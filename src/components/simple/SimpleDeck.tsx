"use client";

import React from "react";
import Link from "next/link";
import { BookOpen } from "lucide-react";
import { PresentationDeck } from "@/components/deck/PresentationDeck";
import { SIMPLE_SLIDES } from "@/data/simpleSlides";
import { Simple01Cover } from "./Simple01Cover";
import { Simple02BukanTrading } from "./Simple02BukanTrading";
import { Simple03MasalahWeb2 } from "./Simple03MasalahWeb2";
import { Simple04EvolusiWeb3 } from "./Simple04EvolusiWeb3";
import { Simple05ApaItuBlockchain } from "./Simple05ApaItuBlockchain";
import { Slide05BlockchainJalanTol } from "@/components/slides/Slide05BlockchainJalanTol";
import { Simple07SmartContractDapp } from "./Simple07SmartContractDapp";
import { Simple08KapanPakai } from "./Simple08KapanPakai";
import { Simple09Web3Wallet } from "./Simple09Web3Wallet";
import { Simple10AturanAman } from "./Simple10AturanAman";
import { Simple11KamusWeb3 } from "./Simple11KamusWeb3";
import { Simple12PraktekPertama } from "./Simple12PraktekPertama";
import { Simple13Penutup } from "./Simple13Penutup";

export function SimpleDeck() {
  return (
    <PresentationDeck
      slides={SIMPLE_SLIDES}
      brandName="UBIC Study Jam Web3"
      overviewTitle="Panduan Pemula Web3 & Blockchain (13 Slide)"
      durationLabel="Versi Simple"
      headerAction={
        <Link
          href="/lengkap#slide-1"
          className="liquid-pill rounded-full px-3 py-1.5 inline-flex items-center gap-1.5 font-mono text-[11px] font-bold text-[#0284C7] hover:border-[#7DD3FC] transition-colors"
        >
          <BookOpen className="w-3.5 h-3.5" strokeWidth={1.75} />
          <span>Materi Lengkap (26)</span>
        </Link>
      }
      renderSlide={(index, { onNext, onRestart }) => {
        switch (index) {
          case 0:
            return <Simple01Cover onStart={onNext} />;
          case 1:
            return <Simple02BukanTrading />;
          case 2:
            return <Simple03MasalahWeb2 />;
          case 3:
            return <Simple04EvolusiWeb3 />;
          case 4:
            return <Simple05ApaItuBlockchain />;
          case 5:
            return (
              <Slide05BlockchainJalanTol eyebrow="02 Cara Kerja / Jangan Ketuker" />
            );
          case 6:
            return <Simple07SmartContractDapp />;
          case 7:
            return <Simple08KapanPakai />;
          case 8:
            return <Simple09Web3Wallet />;
          case 9:
            return <Simple10AturanAman />;
          case 10:
            return <Simple11KamusWeb3 />;
          case 11:
            return <Simple12PraktekPertama />;
          case 12:
            return <Simple13Penutup onRestart={onRestart} />;
          default:
            return <Simple01Cover onStart={onNext} />;
        }
      }}
    />
  );
}
