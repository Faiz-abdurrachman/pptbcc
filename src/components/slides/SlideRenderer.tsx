"use client";

import React from "react";
import { Slide01Cover } from "./Slide01Cover";
import { Slide02TraderVsBuilder } from "./Slide02TraderVsBuilder";
import { Slide03WhatIsWeb3 } from "./Slide03WhatIsWeb3";
import { Slide04WhatIsBlockchain } from "./Slide04WhatIsBlockchain";
import { Slide05Web3Architecture } from "./Slide05Web3Architecture";
import { Slide06WhyWeb3AndWhen } from "./Slide06WhyWeb3AndWhen";
import { Slide07WhyLegalAndEthics } from "./Slide07WhyLegalAndEthics";
import { Slide08HowHashing } from "./Slide08HowHashing";
import { Slide09HowChainAndNetwork } from "./Slide09HowChainAndNetwork";
import { Slide10HowWalletAndSafety } from "./Slide10HowWalletAndSafety";
import { Slide11HowPraktek } from "./Slide11HowPraktek";
import { Slide12HowExplorer } from "./Slide12HowExplorer";
import { Slide13Closing } from "./Slide13Closing";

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
      return <Slide03WhatIsWeb3 />;
    case 3:
      return <Slide04WhatIsBlockchain />;
    case 4:
      return <Slide05Web3Architecture />;
    case 5:
      return <Slide06WhyWeb3AndWhen />;
    case 6:
      return <Slide07WhyLegalAndEthics />;
    case 7:
      return <Slide08HowHashing />;
    case 8:
      return <Slide09HowChainAndNetwork />;
    case 9:
      return <Slide10HowWalletAndSafety />;
    case 10:
      return <Slide11HowPraktek />;
    case 11:
      return <Slide12HowExplorer />;
    case 12:
      return <Slide13Closing onRestart={onRestart} />;
    default:
      return <Slide01Cover onStart={onNext} />;
  }
}
