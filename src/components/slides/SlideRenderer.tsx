"use client";

import React from "react";
import { Slide01Cover } from "./Slide01Cover";
import { Slide02IceBreaking } from "./Slide02IceBreaking";
import { Slide03BlockchainVsCrypto } from "./Slide03BlockchainVsCrypto";
import { Slide04EvolusiWeb } from "./Slide04EvolusiWeb";
import { Slide05DuaTokoh } from "./Slide05DuaTokoh";
import { Slide06DatabaseVsBlockchain } from "./Slide06DatabaseVsBlockchain";
import { Slide07UrgensiInformatika } from "./Slide07UrgensiInformatika";
import { Slide08HukumEtikaLegalitas } from "./Slide08HukumEtikaLegalitas";
import { Slide09Trilemma } from "./Slide09Trilemma";
import { Slide10UnderTheHoodMap } from "./Slide10UnderTheHoodMap";
import { Slide11LiveHashing } from "./Slide11LiveHashing";
import { Slide12PowVsPos } from "./Slide12PowVsPos";
import { Slide13LiveDemoBridge } from "./Slide13LiveDemoBridge";
import { Slide14WalletAndGlossary } from "./Slide14WalletAndGlossary";
import { Slide14WalletSecurity } from "./Slide14WalletSecurity";
import { Slide15BlockExplorer } from "./Slide15BlockExplorer";
import { Slide16Closing } from "./Slide16Closing";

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
      return <Slide02IceBreaking />;
    case 2:
      return <Slide03BlockchainVsCrypto />;
    case 3:
      return <Slide04EvolusiWeb />;
    case 4:
      return <Slide05DuaTokoh />;
    case 5:
      return <Slide06DatabaseVsBlockchain />;
    case 6:
      return <Slide07UrgensiInformatika />;
    case 7:
      return <Slide08HukumEtikaLegalitas />;
    case 8:
      return <Slide09Trilemma />;
    case 9:
      return <Slide10UnderTheHoodMap />;
    case 10:
      return <Slide11LiveHashing />;
    case 11:
      return <Slide12PowVsPos />;
    case 12:
      return <Slide13LiveDemoBridge />;
    case 13:
      return <Slide14WalletAndGlossary />;
    case 14:
      return <Slide14WalletSecurity />;
    case 15:
      return <Slide15BlockExplorer />;
    case 16:
      return <Slide16Closing onRestart={onRestart} />;
    default:
      return <Slide01Cover onStart={onNext} />;
  }
}
