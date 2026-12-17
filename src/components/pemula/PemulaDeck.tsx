"use client";

import React from "react";
import { PresentationDeck } from "@/components/deck/PresentationDeck";
import { PEMULA_SLIDES } from "@/data/pemulaSlides";
import { P01Cover } from "./P01Cover";
import { P02InternetSekarang } from "./P02InternetSekarang";
import { P03ApaItuWeb3 } from "./P03ApaItuWeb3";
import { P04ApaItuBlockchain } from "./P04ApaItuBlockchain";
import { P05KenapaNamanyaBlockchain } from "./P05KenapaNamanyaBlockchain";
import { P06BlockchainDanCrypto } from "./P06BlockchainDanCrypto";
import { P07SmartContract } from "./P07SmartContract";
import { P08AplikasiWeb3 } from "./P08AplikasiWeb3";
import { P09Web3Wallet } from "./P09Web3Wallet";
import { P10DuaHalDiDompetmu } from "./P10DuaHalDiDompetmu";
import { P11TigaIstilahPenting } from "./P11TigaIstilahPenting";
import { P12CobaSendiri } from "./P12CobaSendiri";

export function PemulaDeck() {
  return (
    <PresentationDeck
      slides={PEMULA_SLIDES}
      brandName="UBIC Study Jam Web3"
      overviewTitle="Kenalan dengan Web3 & Blockchain (12 Slide)"
      durationLabel="Panduan Pemula"
      renderSlide={(index, { onNext, onRestart }) => {
        switch (index) {
          case 0:
            return <P01Cover onStart={onNext} />;
          case 1:
            return <P02InternetSekarang />;
          case 2:
            return <P03ApaItuWeb3 />;
          case 3:
            return <P04ApaItuBlockchain />;
          case 4:
            return <P05KenapaNamanyaBlockchain />;
          case 5:
            return <P06BlockchainDanCrypto />;
          case 6:
            return <P07SmartContract />;
          case 7:
            return <P08AplikasiWeb3 />;
          case 8:
            return <P09Web3Wallet />;
          case 9:
            return <P10DuaHalDiDompetmu />;
          case 10:
            return <P11TigaIstilahPenting />;
          case 11:
            return <P12CobaSendiri onRestart={onRestart} />;
          default:
            return <P01Cover onStart={onNext} />;
        }
      }}
    />
  );
}
