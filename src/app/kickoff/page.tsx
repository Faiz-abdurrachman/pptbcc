import type { Metadata } from "next";
import { KickoffDeck } from "@/components/kickoff/KickoffDeck";

export const metadata: Metadata = {
  title: "Kickoff | Study Jam Web3 by UBIC",
  description:
    "Sesi kenalan online Study Jam Web3 oleh UBIC (UNU Blockchain Innovation Club): profil mentor Faiz Abdurrachman, gambaran Web3, jalur belajar, dan persiapan alat.",
};

export default function KickoffPage() {
  return <KickoffDeck />;
}
