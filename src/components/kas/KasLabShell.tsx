"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Columns2, Database, Blocks } from "lucide-react";
import { Web2KasApp } from "./Web2KasApp";
import { Web3KasApp } from "./Web3KasApp";

type ViewMode = "split" | "web2" | "web3";

const EXPERIMENTS = [
  {
    num: "01",
    title: "Uji ubah data diam-diam",
    desc: "Di Web2 klik Edit lalu cek Tampilan Mahasiswa (tanpa bekas). Di Web3 klik Curangi Node 1 (hash SHA-256 langsung pecah).",
  },
  {
    num: "02",
    title: "Uji 1 server mati",
    desc: "Di Web2 klik Matikan Server Pusat (langsung 503). Di Web3 klik Matikan Node 1 (tetap normal via Node 2 & 3).",
  },
  {
    num: "03",
    title: "Uji koreksi & MetaMask",
    desc: "Di Web3 salah catat hanya boleh lewat Blok Koreksi baru. Hubungkan MetaMask untuk tanda tangan atau catat ke Sepolia.",
  },
] as const;

const DIFF_ROWS = [
  {
    aspek: "Tempat simpan data",
    web2: "1 database di server milik Admin",
    web3: "Disalin & dicocokkan oleh banyak Node sekaligus",
  },
  {
    aspek: "Cara login & izin",
    web2: "Email/password diatur oleh Admin",
    web3: "Tanda tangan kriptografi dompet (ECDSA / MetaMask)",
  },
  {
    aspek: "Jika salah catat",
    web2: "Bisa langsung ditimpa atau dihapus tanpa jejak",
    web3: "Hanya boleh tambah blok koreksi baru, histori lama utuh",
  },
  {
    aspek: "Jika 1 server mati",
    web2: "Seluruh aplikasi lumpuh (HTTP 503)",
    web3: "Tetap menyala normal lewat Node lain yang aktif",
  },
  {
    aspek: "Bukti keaslian data",
    web2: "Harus percaya pada kejujuran pemilik server",
    web3: "Bisa dicek siapa saja lewat hash SHA-256 & Etherscan",
  },
] as const;

export function KasLabShell() {
  const [viewMode, setViewMode] = useState<ViewMode>("split");

  return (
    <div className="min-h-screen bg-[#F2F7FC] text-[#0F172A] relative overflow-x-hidden">
      {/* Subtle Glacial Mesh Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse 75% 55% at 15% 0%, rgba(186,230,253,0.45), transparent 65%), radial-gradient(ellipse 65% 50% at 88% 10%, rgba(224,242,254,0.55), transparent 60%), #F2F7FC",
        }}
      />

      {/* Sticky Top Header */}
      <header className="sticky top-0 z-30 border-b border-[#0F172A]/8 bg-[#F2F7FC]/85 backdrop-blur-xl">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <Link
              href="/#slide-8"
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#0F172A]/12 px-3.5 py-1.5 text-[12.5px] font-semibold text-[#0F172A] hover:border-[#0284C7] hover:text-[#0284C7] transition-colors shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2} />
              <span>Kembali ke Slide</span>
            </Link>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold text-[#0284C7]">
                UBIC Study Jam Web3
              </p>
              <h1 className="text-[15px] sm:text-[17px] font-bold text-[#0F172A] truncate">
                Lab Nyata: Pencatatan Keuangan Web2 vs Web3
              </h1>
            </div>
          </div>

          {/* View Switcher */}
          <div className="flex items-center gap-1 bg-white/90 border border-[#0F172A]/10 rounded-full p-1">
            <button
              type="button"
              onClick={() => setViewMode("split")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                viewMode === "split"
                  ? "bg-[#0F172A] text-white"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              <Columns2 className="w-3.5 h-3.5" />
              <span>Bandingkan</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("web2")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                viewMode === "web2"
                  ? "bg-[#E11D48] text-white"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>Kas Web2</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("web3")}
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
                viewMode === "web3"
                  ? "bg-[#0284C7] text-white"
                  : "text-[#475569] hover:text-[#0F172A]"
              }`}
            >
              <Blocks className="w-3.5 h-3.5" />
              <span>Kas Web3</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-[1360px] mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-6">
        {/* Guided 3-Experiment Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {EXPERIMENTS.map((exp) => (
            <div
              key={exp.num}
              className="rounded-2xl bg-white/80 border border-white px-4 py-3.5 shadow-[0_8px_24px_-14px_rgba(15,23,42,0.08)]"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="inline-flex items-center justify-center rounded-full bg-[#E0F2FE] text-[#0284C7] px-2 py-0.5 text-[11px] font-bold">
                  Uji {exp.num}
                </span>
                <h2 className="text-[13.5px] font-bold text-[#0F172A]">
                  {exp.title}
                </h2>
              </div>
              <p className="text-[12.5px] text-[#475569] leading-snug">
                {exp.desc}
              </p>
            </div>
          ))}
        </div>

        {/* Live Dual Real Applications */}
        <div
          className={
            viewMode === "split"
              ? "grid grid-cols-1 xl:grid-cols-2 gap-6 items-start"
              : "max-w-[780px] mx-auto"
          }
        >
          {(viewMode === "split" || viewMode === "web2") && <Web2KasApp />}
          {(viewMode === "split" || viewMode === "web3") && <Web3KasApp />}
        </div>

        {/* Bottom Concrete Summary Table */}
        <section className="liquid-glass rounded-[24px] p-5 sm:p-6 space-y-3">
          <div>
            <p className="text-[12px] font-semibold text-[#0284C7]">
              Kesimpulan dari praktik langsung
            </p>
            <h2 className="text-[18px] font-bold text-[#0F172A]">
              Perbedaan nyata Aplikasi Keuangan Web2 vs Web3
            </h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-[13px]">
              <thead>
                <tr className="border-b border-[#0F172A]/10 text-[#64748B]">
                  <th className="py-2.5 pr-4 font-semibold">Aspek</th>
                  <th className="py-2.5 px-4 font-semibold text-[#E11D48]">
                    Aplikasi Kas Web2
                  </th>
                  <th className="py-2.5 pl-4 font-semibold text-[#0284C7]">
                    Aplikasi Kas Web3
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0F172A]/6">
                {DIFF_ROWS.map((row) => (
                  <tr key={row.aspek}>
                    <td className="py-2.5 pr-4 font-semibold text-[#0F172A]">
                      {row.aspek}
                    </td>
                    <td className="py-2.5 px-4 text-[#475569]">{row.web2}</td>
                    <td className="py-2.5 pl-4 text-[#0F172A] font-medium">
                      {row.web3}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
