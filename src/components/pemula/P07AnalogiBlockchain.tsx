"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PemulaHeader, CALM_EASE } from "./PemulaHeader";

const REAL_EXAMPLES = [
  {
    tag: "PBB (UN WFP, 2016-kini)",
    title: "Building Blocks",
    desc: "Salurkan bantuan pangan ke 1+ juta pengungsi/bulan lewat Blockchain tanpa perantara bank.",
    sourceLabel: "innovation.wfp.org",
    sourceHref: "https://innovation.wfp.org/project/building-blocks",
  },
  {
    tag: "Kampus MIT (2017-kini)",
    title: "Ijazah Digital Blockcerts",
    desc: "MIT Registrar menerbitkan ijazah digital di Blockchain yang bisa diverifikasi perusahaan seketika.",
    sourceLabel: "registrar.mit.edu",
    sourceHref: "https://registrar.mit.edu/transcripts-records/diplomas/digital-diplomas",
  },
  {
    tag: "Sejak Januari 2009",
    title: "Jaringan Bitcoin",
    desc: "Nyala nonstop lebih dari 15 tahun tanpa satu pun kantor pusat atau CEO, dijaga ribuan komputer.",
    sourceLabel: "bitcoin.org",
    sourceHref: "https://bitcoin.org/en/",
  },
] as const;

export function P07AnalogiBlockchain() {
  return (
    <div className="w-full max-w-[960px] mx-auto flex flex-col justify-center">
      <PemulaHeader
        step="07 / Analogi & studi kasus Blockchain"
        analogy="Buku kas difotokopi sekelas"
        title="Bayangkan seperti buku kas kelas"
        subtitle="Daripada buku kas cuma dipegang 1 bendahara, setiap transaksi langsung difotokopi ke seluruh anak kelas."
        action={
          <Link
            href="/kas"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white px-5 py-2.5 text-[13.5px] font-semibold transition-colors"
          >
            <span>Buka Aplikasi Kas Nyata</span>
            <ArrowUpRight className="w-4 h-4" strokeWidth={2} />
          </Link>
        }
      />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: CALM_EASE }}
        className="liquid-glass rounded-[28px] p-6 sm:p-7 space-y-5"
      >
        {/* Precision SVG: 1 Bendahara Book vs Photocopied to Entire Class */}
        <svg
          viewBox="0 0 820 190"
          className="w-full h-auto max-h-[195px]"
          role="img"
          aria-label="Analogi Blockchain: 1 buku kas dipegang bendahara rawan diubah diam-diam, sedangkan buku kas yang difotokopi ke seluruh kelas saling menjaga kejujuran"
        >
          {/* Left: Old Way - 1 Book Only */}
          <g>
            <rect x="18" y="12" width="320" height="166" rx="20" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="1.5" />
            <text x="38" y="40" fill="#E11D48" fontSize="12.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Cara lama: 1 buku dipegang 1 orang
            </text>

            {/* Single Ledger Book */}
            <rect x="44" y="58" width="116" height="86" rx="12" fill="#FFFFFF" stroke="#FB7185" strokeWidth="1.5" />
            <line x1="62" y1="58" x2="62" y2="144" stroke="#FECDD3" strokeWidth="1.6" />
            <text x="108" y="88" textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="var(--font-plus-jakarta), sans-serif">
              Kas Kelas
            </text>
            <text x="108" y="110" textAnchor="middle" fill="#E11D48" fontSize="14.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Rp 50 jt
            </text>
            <text x="108" y="128" textAnchor="middle" fill="#9F1239" fontSize="9.5" fontFamily="var(--font-plus-jakarta), sans-serif">
              (dicoret diam-diam)
            </text>

            <text x="180" y="92" fill="#9F1239" fontSize="13" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Teman lain tidak tahu
            </text>
            <text x="180" y="112" fill="#BE123C" fontSize="11.5" fontFamily="var(--font-plus-jakarta), sans-serif">
              Karena tidak punya
            </text>
            <text x="180" y="129" fill="#BE123C" fontSize="11.5" fontFamily="var(--font-plus-jakarta), sans-serif">
              salinan pembanding.
            </text>
          </g>

          {/* Center Arrow */}
          <line x1="350" y1="95" x2="386" y2="95" stroke="#0284C7" strokeWidth="2.2" />
          <polygon points="390,95 381,89 381,101" fill="#0284C7" />

          {/* Right: Blockchain Way - Photocopied to Everyone */}
          <g>
            <rect x="402" y="12" width="400" height="166" rx="20" fill="#F0F9FF" stroke="#7DD3FC" strokeWidth="1.8" />
            <text x="422" y="40" fill="#0284C7" fontSize="12.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
              Cara Blockchain: difotokopi ke semua anak kelas
            </text>

            {/* 4 Identical Photocopied Books */}
            {[
              { x: 424, name: "Buku Ani" },
              { x: 516, name: "Buku Budi" },
              { x: 608, name: "Buku Sari" },
              { x: 700, name: "Buku Dito" },
            ].map((item) => (
              <g key={item.name}>
                <rect x={item.x} y="58" width="82" height="82" rx="12" fill="#FFFFFF" stroke="#0284C7" strokeWidth="1.4" />
                <text x={item.x + 41} y="80" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
                  {item.name}
                </text>
                <text x={item.x + 41} y="104" textAnchor="middle" fill="#0F172A" fontSize="12.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                  Rp 50rb
                </text>
                <rect x={item.x + 14} y="114" width="54" height="16" rx="8" fill="#ECFDF5" />
                <text x={item.x + 41} y="126" textAnchor="middle" fill="#059669" fontSize="9.5" fontWeight="700" fontFamily="var(--font-plus-jakarta), sans-serif">
                  Sama
                </text>
              </g>
            ))}

            <text x="602" y="162" textAnchor="middle" fill="#059669" fontSize="12" fontWeight="600" fontFamily="var(--font-plus-jakarta), sans-serif">
              1 anak ubah bukunya sendiri langsung ketahuan seluruh kelas
            </text>
          </g>
        </svg>

        {/* 3 Real-World Adoption Case Studies with Official Links */}
        <div className="pt-4 border-t border-[#0F172A]/10 grid grid-cols-1 md:grid-cols-3 gap-4">
          {REAL_EXAMPLES.map((ex) => (
            <div
              key={ex.title}
              className="rounded-2xl bg-white/85 border border-white px-4 py-3 flex flex-col justify-between gap-2"
            >
              <div>
                <p className="text-[11px] font-semibold text-[#0284C7]">{ex.tag}</p>
                <p className="text-[14px] font-semibold text-[#0F172A] mt-0.5">{ex.title}</p>
                <p className="text-[12.5px] text-[#475569] mt-1 leading-snug">{ex.desc}</p>
              </div>
              <a
                href={ex.sourceHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-[#0284C7] hover:text-[#0369A1] self-start"
              >
                <span>Bukti: {ex.sourceLabel}</span>
                <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={1.9} />
              </a>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
