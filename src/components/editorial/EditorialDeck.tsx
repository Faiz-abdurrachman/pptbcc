"use client";

import React from "react";
import { PresentationDeck } from "@/components/deck/PresentationDeck";
import { EDITORIAL_SLIDES } from "@/data/editorialSlides";
import { Ed01Cover } from "./Ed01Cover";
import { Ed02Web3Timeline } from "./Ed02Web3Timeline";
import { Ed03Web2VsWeb3Table } from "./Ed03Web2VsWeb3Table";
import { Ed04BlockchainNetwork } from "./Ed04BlockchainNetwork";
import { Ed05HowItWorksPipeline } from "./Ed05HowItWorksPipeline";
import { Ed06BlockchainCoinToken } from "./Ed06BlockchainCoinToken";
import { Ed07SmartContractCode } from "./Ed07SmartContractCode";
import { Ed08DappArchitecture } from "./Ed08DappArchitecture";
import { Ed09Web3Wallet } from "./Ed09Web3Wallet";
import { Ed10KeysHierarchy } from "./Ed10KeysHierarchy";
import { Ed11GasFeeMeter } from "./Ed11GasFeeMeter";
import { Ed12MainnetTestnet } from "./Ed12MainnetTestnet";
import { Ed13BlockExplorer } from "./Ed13BlockExplorer";
import { Ed14TradeoffsDecision } from "./Ed14TradeoffsDecision";
import { Ed15RoadmapNext } from "./Ed15RoadmapNext";

export function EditorialDeck() {
  return (
    <PresentationDeck
      slides={EDITORIAL_SLIDES}
      brandName="UBIC Study Jam Web3"
      overviewTitle="Pengantar Web3 & Blockchain (15 Slide)"
      durationLabel="Pengantar Dasar"
      renderSlide={(index, { onNext, onRestart }) => {
        switch (index) {
          case 0:
            return <Ed01Cover onStart={onNext} />;
          case 1:
            return <Ed02Web3Timeline />;
          case 2:
            return <Ed03Web2VsWeb3Table />;
          case 3:
            return <Ed04BlockchainNetwork />;
          case 4:
            return <Ed05HowItWorksPipeline />;
          case 5:
            return <Ed06BlockchainCoinToken />;
          case 6:
            return <Ed07SmartContractCode />;
          case 7:
            return <Ed08DappArchitecture />;
          case 8:
            return <Ed09Web3Wallet />;
          case 9:
            return <Ed10KeysHierarchy />;
          case 10:
            return <Ed11GasFeeMeter />;
          case 11:
            return <Ed12MainnetTestnet />;
          case 12:
            return <Ed13BlockExplorer />;
          case 13:
            return <Ed14TradeoffsDecision />;
          case 14:
            return <Ed15RoadmapNext onRestart={onRestart} />;
          default:
            return <Ed01Cover onStart={onNext} />;
        }
      }}
    />
  );
}
