"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PresentationDeck } from "@/components/deck/PresentationDeck";
import { PEMULA_SLIDES } from "@/data/pemulaSlides";
import { PEMULA_SCRIPTS } from "@/data/pemulaScripts";
import { P01Cover } from "./P01Cover";
import { P02Web1BacaSaja } from "./P02Web1BacaSaja";
import { P02InternetSekarang } from "./P02InternetSekarang";
import { P03ApaItuWeb3 } from "./P03ApaItuWeb3";
import { P05MasalahPusat } from "./P05MasalahPusat";
import { P06StudiKasusPusat } from "./P06StudiKasusPusat";
import { P04ApaItuBlockchain } from "./P04ApaItuBlockchain";
import { P07AnalogiBlockchain } from "./P07AnalogiBlockchain";
import { P05KenapaNamanyaBlockchain } from "./P05KenapaNamanyaBlockchain";
import { P06BlockchainDanCrypto } from "./P06BlockchainDanCrypto";
import { P10DefinisiSmartContract } from "./P10DefinisiSmartContract";
import { P07SmartContract } from "./P07SmartContract";
import { P08AplikasiWeb3 } from "./P08AplikasiWeb3";
import { P13AnalogiDapp } from "./P13AnalogiDapp";
import { P09Web3Wallet } from "./P09Web3Wallet";
import { P15AnalogiWallet } from "./P15AnalogiWallet";
import { P10DuaHalDiDompetmu } from "./P10DuaHalDiDompetmu";
import { P13AlurTransaksi } from "./P13AlurTransaksi";
import { P11TigaIstilahPenting } from "./P11TigaIstilahPenting";
import { P12CobaSendiri } from "./P12CobaSendiri";

export function PemulaDeck() {
  return (
    <PresentationDeck
      slides={PEMULA_SLIDES}
      brandName="UBIC Study Jam Web3"
      overviewTitle="Kenalan dengan Web3 & Blockchain (20 Slide)"
      durationLabel="Panduan Pemula"
      presenterScripts={PEMULA_SCRIPTS}
      overviewExtra={
        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/kas"
            className="liquid-glass-azure inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-semibold text-[#0284C7] hover:bg-[#E0F2FE] transition-colors"
          >
            <span>Lab Aplikasi Kas (Web2 vs Web3)</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.9} />
          </Link>
          <Link
            href="/lengkap#slide-1"
            className="liquid-glass-elevated inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium text-[#0F172A] hover:text-[#0284C7] transition-colors"
          >
            <span>Versi teknis lengkap (26 slide)</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#0284C7]" strokeWidth={1.8} />
          </Link>
          <Link
            href="/kickoff#slide-1"
            className="liquid-glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[13px] font-medium text-[#475569] hover:text-[#0F172A] transition-colors"
          >
            <span>Deck Kickoff</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#64748B]" strokeWidth={1.8} />
          </Link>
        </div>
      }
      renderSlide={(index, { onNext, onRestart }) => {
        switch (index) {
          case 0:
            return <P01Cover onStart={onNext} />;
          case 1:
            return <P02Web1BacaSaja />;
          case 2:
            return <P02InternetSekarang />;
          case 3:
            return <P03ApaItuWeb3 />;
          case 4:
            return <P05MasalahPusat />;
          case 5:
            return <P06StudiKasusPusat />;
          case 6:
            return <P04ApaItuBlockchain />;
          case 7:
            return <P07AnalogiBlockchain />;
          case 8:
            return <P05KenapaNamanyaBlockchain />;
          case 9:
            return <P06BlockchainDanCrypto />;
          case 10:
            return <P10DefinisiSmartContract />;
          case 11:
            return <P07SmartContract />;
          case 12:
            return <P08AplikasiWeb3 />;
          case 13:
            return <P13AnalogiDapp />;
          case 14:
            return <P09Web3Wallet />;
          case 15:
            return <P15AnalogiWallet />;
          case 16:
            return <P10DuaHalDiDompetmu />;
          case 17:
            return <P13AlurTransaksi />;
          case 18:
            return <P11TigaIstilahPenting />;
          case 19:
            return <P12CobaSendiri onRestart={onRestart} />;
          default:
            return <P01Cover onStart={onNext} />;
        }
      }}
    />
  );
}
