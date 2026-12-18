"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  Blocks,
  CheckCircle2,
  Link2,
  Plus,
  Power,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Undo2,
  Wallet,
} from "lucide-react";
import {
  computeBlockHash,
  connectMetaMask,
  createBrowserWallet,
  createInitialWeb3Chain,
  formatRupiah,
  getEthereumProvider,
  sendSepoliaRecordTx,
  SEPOLIA_CHAIN_ID,
  shortHash,
  signRecordWithMetaMask,
  signWithBrowserWallet,
  validateChain,
  type BrowserWallet,
  type ChainValidationItem,
  type TxType,
  type Web3Block,
} from "@/lib/kasCrypto";

const STORAGE_KEY_CHAIN = "ubic_kas_web3_chain_v1";

function nowStamp(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

export function Web3KasApp() {
  const [browserWallet, setBrowserWallet] = useState<BrowserWallet | null>(null);
  const [mmAddress, setMmAddress] = useState<string | null>(null);
  const [mmChainId, setMmChainId] = useState<string | null>(null);
  const [hasMetaMask, setHasMetaMask] = useState(false);
  const [submitMode, setSubmitMode] = useState<"local" | "mm-sign" | "sepolia">("local");

  // Consensus truth held by Node 2 & Node 3 vs Node 1's local copy
  const [canonicalChain, setCanonicalChain] = useState<Web3Block[]>([]);
  const [node1Chain, setNode1Chain] = useState<Web3Block[]>([]);
  const [node1Validation, setNode1Validation] = useState<ChainValidationItem[]>([]);
  const [node1Offline, setNode1Offline] = useState(false);
  const [tamperedBlockIndex, setTamperedBlockIndex] = useState<number | null>(null);
  const [hydrated, setHydrated] = useState(false);

  // Add form state
  const [txType, setTxType] = useState<TxType>("MASUK");
  const [category, setCategory] = useState("Iuran Kas");
  const [note, setNote] = useState("");
  const [amountInput, setAmountInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ kind: "info" | "error" | "ok"; text: string } | null>(null);

  // Active signer display
  const activeAddress = mmAddress ?? browserWallet?.address ?? "0x0000...0000";

  // Initialize browser ECDSA wallet + SHA-256 genesis ledger
  useEffect(() => {
    let active = true;

    async function init() {
      const wallet = await createBrowserWallet();
      if (!active) return;
      setHasMetaMask(Boolean(getEthereumProvider()));
      setBrowserWallet(wallet);

      let initial: Web3Block[] | null = null;
      try {
        const saved = localStorage.getItem(STORAGE_KEY_CHAIN);
        if (saved) {
          const parsed = JSON.parse(saved) as Web3Block[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            initial = parsed;
          }
        }
      } catch {
        // ignore storage errors
      }

      if (!initial) {
        initial = await createInitialWeb3Chain(wallet.address);
      }
      if (!active) return;
      setCanonicalChain(initial);
      setNode1Chain(initial);
      setHydrated(true);
    }

    void init();
    return () => {
      active = false;
    };
  }, []);

  // Re-validate Node 1 chain using real SHA-256 whenever Node 1 changes
  useEffect(() => {
    if (node1Chain.length === 0) return;
    let cancelled = false;
    async function runCheck() {
      const check = await validateChain(node1Chain);
      if (!cancelled) setNode1Validation(check);
    }
    void runCheck();
    return () => {
      cancelled = true;
    };
  }, [node1Chain]);

  // Persist canonical valid chain
  useEffect(() => {
    if (!hydrated || canonicalChain.length === 0) return;
    try {
      localStorage.setItem(STORAGE_KEY_CHAIN, JSON.stringify(canonicalChain));
    } catch {
      // ignore
    }
  }, [canonicalChain, hydrated]);

  const node1IsValid = useMemo(() => {
    if (node1Validation.length === 0) return true;
    return node1Validation.every((v) => v.valid);
  }, [node1Validation]);

  // Real financial summary ALWAYS computed from the valid majority network (Node 2 & Node 3)
  const summary = useMemo(() => {
    let masuk = 0;
    let keluar = 0;
    for (const b of canonicalChain) {
      if (b.txType === "MASUK") masuk += b.amount;
      else keluar += b.amount;
    }
    return { masuk, keluar, saldo: masuk - keluar };
  }, [canonicalChain]);

  const handleConnectMetaMask = async () => {
    setStatusMsg(null);
    try {
      const { address, chainId } = await connectMetaMask();
      setMmAddress(address);
      setMmChainId(chainId);
      setSubmitMode("mm-sign");
      setStatusMsg({
        kind: "ok",
        text: `MetaMask terhubung (${shortHash(address, 6, 4)}). Kamu bisa tanda tangan gratis atau kirim ke Sepolia Testnet.`,
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Gagal menghubungkan MetaMask.";
      setStatusMsg({ kind: "error", text: msg });
    }
  };

  const appendBlock = useCallback(
    async (params: {
      txType: TxType;
      category: string;
      note: string;
      amount: number;
      correctionOfBlock?: number;
    }) => {
      if (!browserWallet && !mmAddress) return;
      setBusy(true);
      setStatusMsg(null);
      try {
        const lastBlock = canonicalChain[canonicalChain.length - 1];
        const prevHash = lastBlock ? lastBlock.hash : "0x" + "0".repeat(64);
        const nextIndex = (lastBlock?.index ?? 0) + 1;
        const timestamp = nowStamp();
        const signer = mmAddress ?? browserWallet?.address ?? "0x0";
        const signMessage = `Kas UBIC | Blok #${nextIndex} | ${params.txType} | Rp ${params.amount} | ${params.note} | ${timestamp}`;

        let signature = "";
        let sepoliaTxHash: string | undefined;
        let authMode: Web3Block["authMode"] = "browser-ecdsa";

        if (mmAddress && submitMode === "sepolia") {
          authMode = "sepolia-onchain";
          sepoliaTxHash = await sendSepoliaRecordTx(mmAddress, signMessage);
          signature = sepoliaTxHash;
          setStatusMsg({
            kind: "ok",
            text: `Transaksi terkirim ke Ethereum Sepolia (${shortHash(sepoliaTxHash, 10, 6)}). Klik link Etherscan di blok terbaru.`,
          });
        } else if (mmAddress && submitMode === "mm-sign") {
          authMode = "metamask-sign";
          signature = await signRecordWithMetaMask(mmAddress, signMessage);
          setStatusMsg({
            kind: "ok",
            text: "Transaksi ditandatangani langsung oleh dompet MetaMask (gratis, 0 gas) dan disegel SHA-256.",
          });
        } else if (browserWallet) {
          authMode = "browser-ecdsa";
          signature = await signWithBrowserWallet(browserWallet, signMessage);
          setStatusMsg({
            kind: "ok",
            text: `Blok #${nextIndex} ditandatangani ECDSA, disegel SHA-256 asli, dan disalin ke semua Node aktif.`,
          });
        }

        const draft: Omit<Web3Block, "hash"> = {
          index: nextIndex,
          timestamp,
          txType: params.txType,
          category: params.category,
          note: params.note,
          amount: params.amount,
          signerAddress: signer,
          authMode,
          signature,
          sepoliaTxHash,
          correctionOfBlock: params.correctionOfBlock,
          prevHash,
        };
        const hash = await computeBlockHash(draft);
        const newBlock: Web3Block = { ...draft, hash };

        const updatedCanonical = [...canonicalChain, newBlock];
        setCanonicalChain(updatedCanonical);
        // If Node 1 is online and clean, replicate immediately; if Node 1 was tampered/offline, keep showing contrast
        if (!node1Offline && tamperedBlockIndex === null) {
          setNode1Chain(updatedCanonical);
        }
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Transaksi dibatalkan.";
        setStatusMsg({ kind: "error", text: msg });
      } finally {
        setBusy(false);
      }
    },
    [browserWallet, mmAddress, canonicalChain, submitMode, node1Offline, tamperedBlockIndex]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsedAmount = Number(amountInput.replace(/[^0-9]/g, ""));
    if (!note.trim()) {
      setStatusMsg({ kind: "error", text: "Isi keterangan transaksi terlebih dahulu." });
      return;
    }
    if (!parsedAmount || parsedAmount <= 0) {
      setStatusMsg({ kind: "error", text: "Masukkan nominal rupiah yang valid." });
      return;
    }
    await appendBlock({
      txType,
      category,
      note: note.trim(),
      amount: parsedAmount,
    });
    setNote("");
    setAmountInput("");
  };

  // Transparent append-only reversal (Web3 cannot silently edit/delete!)
  const handleCreateCorrection = async (target: Web3Block) => {
    const reverseType: TxType = target.txType === "MASUK" ? "KELUAR" : "MASUK";
    await appendBlock({
      txType: reverseType,
      category: "Koreksi",
      note: `Koreksi pembatalan Blok #${target.index} (${target.note})`,
      amount: target.amount,
      correctionOfBlock: target.index,
    });
  };

  // Real SHA-256 tamper simulation on Node 1 only
  const handleTamperNode1 = (blockIndex: number) => {
    if (node1Offline) {
      setNode1Offline(false);
    }
    setNode1Chain((prev) =>
      prev.map((b) =>
        b.index === blockIndex
          ? {
              ...b,
              amount: b.amount * 10,
              note: `${b.note} [DIUBAH DIAM-DIAM]`,
            }
          : b
      )
    );
    setTamperedBlockIndex(blockIndex);
    setStatusMsg({
      kind: "error",
      text: `Seseorang memaksa mengubah Blok #${blockIndex} di Node 1. Hash SHA-256 langsung tidak cocok, Node 2 & Node 3 menolak perubahan ini.`,
    });
  };

  // Consensus 2-vs-1 recovery: resync Node 1 from Node 2 & Node 3
  const handleSyncNode1 = () => {
    setNode1Chain(canonicalChain);
    setTamperedBlockIndex(null);
    setNode1Offline(false);
    setStatusMsg({
      kind: "ok",
      text: "Konsensus 2 lawan 1 berhasil: Node 1 disinkronkan ulang mengikuti salinan asli dari Node 2 & Node 3.",
    });
  };

  const handleReset = async () => {
    if (!browserWallet) return;
    const fresh = await createInitialWeb3Chain(browserWallet.address);
    setCanonicalChain(fresh);
    setNode1Chain(fresh);
    setTamperedBlockIndex(null);
    setNode1Offline(false);
    setStatusMsg(null);
    try {
      localStorage.removeItem(STORAGE_KEY_CHAIN);
    } catch {
      // ignore
    }
  };

  // Displayed chain: when inspecting tampered Node 1 show Node 1's broken blocks so students see real SHA-256 break; when Node 1 offline, seamlessly serve from Node 2 & 3!
  const displayedChain = node1Offline ? canonicalChain : node1Chain;

  return (
    <section className="liquid-glass rounded-[28px] p-5 sm:p-6 flex flex-col gap-5 border-[#7DD3FC]/70">
      {/* Header Bar */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#0F172A]/10">
        <div>
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] border border-[#7DD3FC] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#0284C7]">
              <Blocks className="w-3.5 h-3.5" strokeWidth={1.9} />
              Web3 (Blockchain SHA-256 + 3 Node)
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] border border-[#6EE7B7] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#059669]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#059669]" />
              Jaringan Aktif 24 Jam
            </span>
          </div>
          <h2 className="text-[20px] font-bold text-[#0F172A] tracking-[-0.02em]">
            Aplikasi Kas Web3
          </h2>
          <p className="text-[13px] text-[#475569] mt-0.5">
            Tiap catatan ditandatangani dompet, disegel hash SHA-256 asli, dan disalin ke 3 Node. Tidak ada tombol edit/hapus diam-diam.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setNode1Offline((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
              node1Offline
                ? "bg-[#0284C7] text-white"
                : "bg-white border border-[#0F172A]/12 text-[#0F172A] hover:border-[#0284C7]"
            }`}
          >
            <Power className="w-3.5 h-3.5" strokeWidth={1.9} />
            <span>{node1Offline ? "Nyalakan Node 1" : "Matikan Node 1"}</span>
          </button>
          <button
            type="button"
            onClick={() => void handleReset()}
            title="Reset rantai Web3"
            aria-label="Reset rantai Web3"
            className="rounded-full p-2 bg-white border border-[#0F172A]/10 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {/* Wallet Bar (Browser ECDSA + Optional Live MetaMask / Sepolia) */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 bg-[#0F172A] text-white rounded-2xl px-4 py-3">
        <div className="min-w-0">
          <p className="text-[11px] text-[#94A3B8] font-medium">
            {mmAddress
              ? `Dompet MetaMask Aktif (${mmChainId?.toLowerCase() === SEPOLIA_CHAIN_ID ? "Sepolia Testnet" : "Jaringan Lain"})`
              : "Dompet Kriptografi Browser (ECDSA P-256 + SHA-256 Asli)"}
          </p>
          <p className="text-[13px] font-semibold text-[#38BDF8] truncate mt-0.5">
            {shortHash(activeAddress, 12, 8)}
          </p>
        </div>

        {mmAddress ? (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSubmitMode("mm-sign")}
              className={`rounded-full px-3 py-1 text-[11.5px] font-semibold cursor-pointer transition-colors ${
                submitMode === "mm-sign"
                  ? "bg-[#0284C7] text-white"
                  : "bg-white/10 text-[#CBD5E1] hover:bg-white/20"
              }`}
            >
              Sign Gratis
            </button>
            <button
              type="button"
              onClick={() => setSubmitMode("sepolia")}
              className={`rounded-full px-3 py-1 text-[11.5px] font-semibold cursor-pointer transition-colors ${
                submitMode === "sepolia"
                  ? "bg-[#059669] text-white"
                  : "bg-white/10 text-[#CBD5E1] hover:bg-white/20"
              }`}
            >
              Kirim ke Sepolia
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => void handleConnectMetaMask()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white px-3.5 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer shrink-0"
          >
            <Wallet className="w-3.5 h-3.5" strokeWidth={1.9} />
            <span>{hasMetaMask ? "Hubungkan MetaMask" : "Pakai MetaMask"}</span>
          </button>
        )}
      </div>

      {/* 3 Live Peer Nodes Consensus Strip */}
      <div className="grid grid-cols-3 gap-2">
        {[
          {
            name: "Node 1 (Kampus)",
            status: node1Offline
              ? "Offline"
              : node1IsValid
              ? "Valid & Sinkron"
              : "Curang (Ditolak)",
            tone: node1Offline
              ? "slate"
              : node1IsValid
              ? "emerald"
              : "coral",
            blocks: node1Offline ? 0 : node1Chain.length,
          },
          {
            name: "Node 2 (Mhs A)",
            status: "Valid & Asli",
            tone: "emerald",
            blocks: canonicalChain.length,
          },
          {
            name: "Node 3 (Mhs B)",
            status: "Valid & Asli",
            tone: "emerald",
            blocks: canonicalChain.length,
          },
        ].map((n) => (
          <div
            key={n.name}
            className={`rounded-2xl border px-3 py-2.5 ${
              n.tone === "coral"
                ? "bg-[#FFF1F2] border-[#FDA4AF]"
                : n.tone === "slate"
                ? "bg-[#F8FAFC] border-[#CBD5E1]"
                : "bg-[#ECFDF5]/80 border-[#A7F3D0]"
            }`}
          >
            <p className="text-[11px] font-semibold text-[#0F172A] truncate">
              {n.name}
            </p>
            <p
              className={`text-[11px] font-bold mt-0.5 ${
                n.tone === "coral"
                  ? "text-[#E11D48]"
                  : n.tone === "slate"
                  ? "text-[#64748B]"
                  : "text-[#059669]"
              }`}
            >
              {n.status}
            </p>
            <p className="text-[10.5px] text-[#64748B]">
              {node1Offline && n.name.startsWith("Node 1")
                ? "Dialihkan ke Node 2 & 3"
                : `${n.blocks} blok tersalin`}
            </p>
          </div>
        ))}
      </div>

      {/* Node 1 Offline Resilience Banner */}
      {node1Offline && (
        <div className="rounded-2xl bg-[#ECFDF5] border border-[#6EE7B7] px-4 py-3 flex items-center justify-between gap-3">
          <div className="flex items-start gap-2">
            <ShieldCheck className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
            <p className="text-[12.5px] text-[#065F46] leading-snug">
              <strong>Node 1 sedang mati</strong>, tapi aplikasi Kas Web3 tetap menyala 100% normal karena dilayani otomatis oleh Node 2 &amp; Node 3. Bandingkan dengan Web2 di sebelah.
            </p>
          </div>
        </div>
      )}

      {/* Consensus Tamper Recovery Banner */}
      {!node1IsValid && !node1Offline && (
        <div className="rounded-2xl bg-[#FFF1F2] border border-[#FDA4AF] p-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-start gap-2 min-w-0 flex-1">
            <AlertTriangle className="w-4 h-4 text-[#E11D48] shrink-0 mt-0.5" />
            <div className="text-[12px] text-[#9F1239] leading-snug">
              <p className="font-bold text-[#E11D48]">
                Manipulasi Terdeteksi di Node 1 (Rantai Hash Putus)
              </p>
              <p>
                Hash SHA-256 Blok #{tamperedBlockIndex} berubah dan tidak cocok dengan Blok berikutnya. Node 2 &amp; Node 3 menang suara (2 lawan 1) sehingga saldo asli tetap aman ({formatRupiah(summary.saldo)}).
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={handleSyncNode1}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white px-3.5 py-1.5 text-[12px] font-semibold cursor-pointer shrink-0"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Sinkronkan Node 1</span>
          </button>
        </div>
      )}

      {/* Summary KPI Row (Always Consensus Truth) */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-2xl bg-white/90 border border-[#BAE6FD] px-3.5 py-3">
          <p className="text-[11px] font-medium text-[#0369A1]">Saldo Konsensus</p>
          <p className="text-[16px] sm:text-[17px] font-bold text-[#0F172A] mt-0.5 tabular-nums">
            {formatRupiah(summary.saldo)}
          </p>
        </div>
        <div className="rounded-2xl bg-white/90 border border-white px-3.5 py-3">
          <p className="text-[11px] font-medium text-[#64748B]">Total Masuk</p>
          <p className="text-[15px] sm:text-[16px] font-bold text-[#059669] mt-0.5 tabular-nums">
            {formatRupiah(summary.masuk)}
          </p>
        </div>
        <div className="rounded-2xl bg-white/90 border border-white px-3.5 py-3">
          <p className="text-[11px] font-medium text-[#64748B]">Total Keluar</p>
          <p className="text-[15px] sm:text-[16px] font-bold text-[#E11D48] mt-0.5 tabular-nums">
            {formatRupiah(summary.keluar)}
          </p>
        </div>
      </div>

      {/* Add Block Form */}
      <form
        onSubmit={(e) => void handleSubmit(e)}
        className="rounded-2xl bg-white/85 border border-white p-4 space-y-3"
      >
        <div className="flex items-center justify-between gap-2">
          <p className="text-[12.5px] font-semibold text-[#0F172A]">
            Catat &amp; Segel Blok Baru (SHA-256)
          </p>
          <div className="flex items-center gap-1 bg-[#F1F5F9] rounded-full p-0.5">
            {(["MASUK", "KELUAR"] as const).map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTxType(t)}
                className={`rounded-full px-3 py-1 text-[11.5px] font-semibold transition-colors cursor-pointer ${
                  txType === t
                    ? t === "MASUK"
                      ? "bg-[#059669] text-white"
                      : "bg-[#E11D48] text-white"
                    : "text-[#64748B]"
                }`}
              >
                {t === "MASUK" ? "+ Pemasukan" : "- Pengeluaran"}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            aria-label="Kategori Web3"
            className="sm:col-span-4 rounded-xl bg-[#F8FAFC] border border-[#0F172A]/10 px-3 py-2 text-[13px] text-[#0F172A] focus:outline-none focus:border-[#0284C7]"
          >
            <option value="Iuran Kas">Iuran Kas</option>
            <option value="Konsumsi">Konsumsi</option>
            <option value="Perlengkapan">Perlengkapan</option>
            <option value="Donasi">Donasi</option>
            <option value="Lainnya">Lainnya</option>
          </select>
          <input
            type="text"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Contoh: Iuran kas Andi"
            className="sm:col-span-5 rounded-xl bg-[#F8FAFC] border border-[#0F172A]/10 px-3 py-2 text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0284C7]"
          />
          <input
            type="number"
            min={1000}
            step={1000}
            value={amountInput}
            onChange={(e) => setAmountInput(e.target.value)}
            placeholder="Nominal (Rp)"
            className="sm:col-span-3 rounded-xl bg-[#F8FAFC] border border-[#0F172A]/10 px-3 py-2 text-[13px] text-[#0F172A] placeholder:text-[#94A3B8] focus:outline-none focus:border-[#0284C7]"
          />
        </div>

        {statusMsg && (
          <p
            className={`text-[12px] font-medium leading-snug ${
              statusMsg.kind === "error"
                ? "text-[#E11D48]"
                : statusMsg.kind === "ok"
                ? "text-[#059669]"
                : "text-[#0284C7]"
            }`}
          >
            {statusMsg.text}
          </p>
        )}

        <button
          type="submit"
          disabled={busy}
          className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0284C7] hover:bg-[#0369A1] disabled:opacity-60 text-white py-2 text-[13px] font-semibold transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" strokeWidth={2} />
          <span>
            {busy
              ? "Menandatangani & menyegel blok..."
              : mmAddress && submitMode === "sepolia"
              ? "Catat Permanen ke Blockchain Sepolia"
              : mmAddress && submitMode === "mm-sign"
              ? "Tanda Tangan MetaMask & Segel Blok"
              : "Tanda Tangan Dompet & Segel Blok"}
          </span>
        </button>
      </form>

      {/* Immutable Chained Block Ledger */}
      <div className="space-y-2">
        <div className="flex items-center justify-between text-[12px]">
          <span className="font-semibold text-[#0F172A]">
            Rantai Blok Terbuka ({displayedChain.length} blok berantai)
          </span>
          <span className="text-[#0284C7] font-medium">
            Append-only (hanya bisa tambah blok baru)
          </span>
        </div>

        <div className="space-y-2.5 max-h-[340px] overflow-y-auto pr-0.5">
          {[...displayedChain].reverse().map((block) => {
            const val = !node1Offline
              ? node1Validation.find((v) => v.index === block.index)
              : undefined;
            const isBroken = val ? !val.valid : false;

            return (
              <div
                key={block.index}
                className={`rounded-2xl border px-3.5 py-3 transition-colors ${
                  isBroken
                    ? "bg-[#FFF1F2] border-[#FDA4AF]"
                    : "bg-white/95 border-[#BAE6FD]/80"
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10.5px] font-bold ${
                          isBroken
                            ? "bg-[#E11D48] text-white"
                            : "bg-[#0F172A] text-white"
                        }`}
                      >
                        Blok #{block.index}
                      </span>
                      <span
                        className={`rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
                          block.correctionOfBlock
                            ? "bg-[#FEF3C7] text-[#B45309]"
                            : block.txType === "MASUK"
                            ? "bg-[#ECFDF5] text-[#059669]"
                            : "bg-[#FFF1F2] text-[#E11D48]"
                        }`}
                      >
                        {block.correctionOfBlock
                          ? `KOREKSI #${block.correctionOfBlock}`
                          : block.txType}
                      </span>
                      <span className="text-[11px] text-[#64748B]">
                        {block.category}
                      </span>
                      {!isBroken ? (
                        <span className="inline-flex items-center gap-0.5 text-[10.5px] font-semibold text-[#059669]">
                          <CheckCircle2 className="w-3 h-3" />
                          Segel valid
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-0.5 text-[10.5px] font-bold text-[#E11D48]">
                          <AlertTriangle className="w-3 h-3" />
                          {val && !val.hashMatches
                            ? "Hash pecah"
                            : "Rantai putus"}
                        </span>
                      )}
                    </div>

                    <p className="text-[13.5px] font-semibold text-[#0F172A] mt-1 leading-snug">
                      {block.note}
                    </p>

                    {/* Real Cryptographic Proof Strip */}
                    <div className="mt-1.5 space-y-0.5 text-[10.5px] text-[#64748B]">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span>Dompet: {shortHash(block.signerAddress, 8, 5)}</span>
                        <span>|</span>
                        <span>Prev: {shortHash(block.prevHash, 8, 5)}</span>
                      </div>
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <Link2 className="w-3 h-3 text-[#0284C7] shrink-0" />
                        <span className={isBroken ? "text-[#E11D48] font-semibold" : "text-[#0369A1] font-medium"}>
                          Hash SHA-256: {shortHash(block.hash, 12, 8)}
                        </span>
                        {val && !val.hashMatches && (
                          <span className="text-[#E11D48] font-semibold">
                            (Hitung ulang: {shortHash(val.expectedHash, 10, 6)})
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0 flex flex-col items-end gap-1.5">
                    <p
                      className={`text-[14px] font-bold tabular-nums ${
                        block.txType === "MASUK"
                          ? "text-[#059669]"
                          : "text-[#E11D48]"
                      }`}
                    >
                      {block.txType === "MASUK" ? "+" : "-"}
                      {formatRupiah(block.amount)}
                    </p>

                    {block.sepoliaTxHash && (
                      <a
                        href={`https://sepolia.etherscan.io/tx/${block.sepoliaTxHash}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] border border-[#6EE7B7] px-2.5 py-0.5 text-[10.5px] font-semibold text-[#059669] hover:bg-[#D1FAE5]"
                      >
                        <span>Sepolia Etherscan</span>
                        <ArrowUpRight className="w-3 h-3" />
                      </a>
                    )}

                    {!isBroken && !block.correctionOfBlock && (
                      <div className="flex items-center gap-1 flex-wrap justify-end">
                        <button
                          type="button"
                          onClick={() => void handleCreateCorrection(block)}
                          disabled={busy}
                          className="inline-flex items-center gap-1 rounded-full bg-[#F0F9FF] border border-[#BAE6FD] px-2 py-0.5 text-[10.5px] font-semibold text-[#0284C7] hover:bg-[#E0F2FE] cursor-pointer"
                          title="Buat blok koreksi baru tanpa menghapus histori lama"
                        >
                          <Undo2 className="w-3 h-3" />
                          <span>Koreksi</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleTamperNode1(block.index)}
                          className="inline-flex items-center gap-1 rounded-full bg-[#FFF1F2] border border-[#FECDD3] px-2 py-0.5 text-[10.5px] font-semibold text-[#E11D48] hover:bg-[#FFE4E6] cursor-pointer"
                          title="Simulasi curangi isi blok ini di Node 1"
                        >
                          <span>Curangi Node 1</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
