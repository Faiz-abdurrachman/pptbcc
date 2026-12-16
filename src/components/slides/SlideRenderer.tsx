"use client";

import React from "react";
import { Slide01Cover } from "./Slide01Cover";
import { Slide02TraderVsBuilder } from "./Slide02TraderVsBuilder";
import { Slide03MasalahBukuKas } from "./Slide03MasalahBukuKas";
import { Slide04TambalanNode } from "./Slide04TambalanNode";
import { Slide05TambalanHash } from "./Slide05TambalanHash";
import { Slide06TambalanBlockchain } from "./Slide06TambalanBlockchain";
import { Slide07TambalanKonsensus } from "./Slide07TambalanKonsensus";
import { Slide08SejarahJalanTol } from "./Slide08SejarahJalanTol";
import { Slide09KapanPakaiTrilemma } from "./Slide09KapanPakaiTrilemma";
import { Slide10HukumEtika } from "./Slide10HukumEtika";
import { Slide11Web3Wallet } from "./Slide11Web3Wallet";
import { Slide12KeamananWallet } from "./Slide12KeamananWallet";
import { Slide13PraktekTestnet } from "./Slide13PraktekTestnet";
import { Slide14BlockExplorer } from "./Slide14BlockExplorer";
import { Slide15Penutup } from "./Slide15Penutup";

interface SlideRendererProps {
  index: number;
  onNext: () => void;
  onRestart: () => void;
}

export function SlideRenderer({ index, onNext, onRestart }: SlideRendererProps) {
  switch (index) {
    case 0:
      return <Slide01Cover onStart={onNext} />;
    case 1:
      return <Slide02TraderVsBuilder />;
    case 2:
      return <Slide03MasalahBukuKas />;
    case 3:
      return <Slide04TambalanNode />;
    case 4:
      return <Slide05TambalanHash />;
    case 5:
      return <Slide06TambalanBlockchain />;
    case 6:
      return <Slide07TambalanKonsensus />;
    case 7:
      return <Slide08SejarahJalanTol />;
    case 8:
      return <Slide09KapanPakaiTrilemma />;
    case 9:
      return <Slide10HukumEtika />;
    case 10:
      return <Slide11Web3Wallet />;
    case 11:
      return <Slide12KeamananWallet />;
    case 12:
      return <Slide13PraktekTestnet />;
    case 13:
      return <Slide14BlockExplorer />;
    case 14:
      return <Slide15Penutup onRestart={onRestart} />;
    default:
      return <Slide01Cover onStart={onNext} />;
  }
}
