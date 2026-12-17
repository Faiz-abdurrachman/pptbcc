"use client";

import React from "react";
import { Slide01Cover } from "./Slide01Cover";
import { Slide02TraderVsBuilder } from "./Slide02TraderVsBuilder";
import { Slide03Web1Web2 } from "./Slide03Web1Web2";
import { Slide04Web3Own } from "./Slide04Web3Own";
import { Slide05BlockchainJalanTol } from "./Slide05BlockchainJalanTol";
import { Slide06BitcoinEthereum } from "./Slide06BitcoinEthereum";
import { Slide07AnatomiDapp } from "./Slide07AnatomiDapp";
import { SlideLab01ExploreWeb3 } from "./SlideLab01ExploreWeb3";
import { Slide08WhyTrustProblem } from "./Slide08WhyTrustProblem";
import { Slide09WhyDatabaseVsWeb3 } from "./Slide09WhyDatabaseVsWeb3";
import { Slide10WhyHukumEtika } from "./Slide10WhyHukumEtika";
import { Slide11WhyForInformatics } from "./Slide11WhyForInformatics";
import { Slide12HowNode } from "./Slide12HowNode";
import { Slide13HowHashing } from "./Slide13HowHashing";
import { SlideHexAnatomy } from "./SlideHexAnatomy";
import { Slide14HowBlockchain } from "./Slide14HowBlockchain";
import { SlideLab02HackerSehari } from "./SlideLab02HackerSehari";
import { Slide15HowConsensus } from "./Slide15HowConsensus";
import { Slide16HowGasFee } from "./Slide16HowGasFee";
import { Slide17HowWallet } from "./Slide17HowWallet";
import { Slide18HowSecurity } from "./Slide18HowSecurity";
import { SlideWalletPrivacyAudit } from "./SlideWalletPrivacyAudit";
import { Slide19HowTestnetFaucet } from "./Slide19HowTestnetFaucet";
import { Slide20HowPraktek } from "./Slide20HowPraktek";
import { Slide21HowExplorer } from "./Slide21HowExplorer";
import { Slide22Closing } from "./Slide22Closing";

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
      return <Slide03Web1Web2 />;
    case 3:
      return <Slide04Web3Own />;
    case 4:
      return <Slide05BlockchainJalanTol />;
    case 5:
      return <Slide06BitcoinEthereum />;
    case 6:
      return <Slide07AnatomiDapp />;
    case 7:
      return <SlideLab01ExploreWeb3 />;
    case 8:
      return <Slide08WhyTrustProblem />;
    case 9:
      return <Slide09WhyDatabaseVsWeb3 />;
    case 10:
      return <Slide10WhyHukumEtika />;
    case 11:
      return <Slide11WhyForInformatics />;
    case 12:
      return <Slide12HowNode />;
    case 13:
      return <Slide13HowHashing />;
    case 14:
      return <SlideHexAnatomy />;
    case 15:
      return <Slide14HowBlockchain />;
    case 16:
      return <SlideLab02HackerSehari />;
    case 17:
      return <Slide15HowConsensus />;
    case 18:
      return <Slide16HowGasFee />;
    case 19:
      return <Slide17HowWallet />;
    case 20:
      return <Slide18HowSecurity />;
    case 21:
      return <SlideWalletPrivacyAudit />;
    case 22:
      return <Slide19HowTestnetFaucet />;
    case 23:
      return <Slide20HowPraktek />;
    case 24:
      return <Slide21HowExplorer />;
    case 25:
      return <Slide22Closing onRestart={onRestart} />;
    default:
      return <Slide01Cover onStart={onNext} />;
  }
}
