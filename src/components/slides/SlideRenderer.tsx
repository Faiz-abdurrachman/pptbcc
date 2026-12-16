"use client";

import React from "react";
import { Slide01Cover } from "./Slide01Cover";
import { Slide02TraderVsBuilder } from "./Slide02TraderVsBuilder";
import { Slide03JalanTol } from "./Slide03JalanTol";
import { Slide04KapanPakai } from "./Slide04KapanPakai";
import { Slide05BitcoinToEthereum } from "./Slide05BitcoinToEthereum";
import { Slide06CekFakta } from "./Slide06CekFakta";
import { Slide07LiveHashing } from "./Slide07LiveHashing";
import { Slide08ChainAndDemo } from "./Slide08ChainAndDemo";
import { Slide09KonsensusGas } from "./Slide09KonsensusGas";
import { Slide10Web3Wallet } from "./Slide10Web3Wallet";
import { Slide11KeamananWallet } from "./Slide11KeamananWallet";
import { Slide12PraktekTestnet } from "./Slide12PraktekTestnet";
import { Slide13BlockExplorer } from "./Slide13BlockExplorer";
import { Slide14Penutup } from "./Slide14Penutup";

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
      return <Slide03JalanTol />;
    case 3:
      return <Slide04KapanPakai />;
    case 4:
      return <Slide05BitcoinToEthereum />;
    case 5:
      return <Slide06CekFakta />;
    case 6:
      return <Slide07LiveHashing />;
    case 7:
      return <Slide08ChainAndDemo />;
    case 8:
      return <Slide09KonsensusGas />;
    case 9:
      return <Slide10Web3Wallet />;
    case 10:
      return <Slide11KeamananWallet />;
    case 11:
      return <Slide12PraktekTestnet />;
    case 12:
      return <Slide13BlockExplorer />;
    case 13:
      return <Slide14Penutup onRestart={onRestart} />;
    default:
      return <Slide01Cover onStart={onNext} />;
  }
}
