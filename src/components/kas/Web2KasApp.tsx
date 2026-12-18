"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  Database,
  Edit3,
  Eye,
  Lock,
  Plus,
  Power,
  RotateCcw,
  Save,
  ShieldAlert,
  Trash2,
  UserCheck,
  X,
} from "lucide-react";
import { formatRupiah, type TxType } from "@/lib/kasCrypto";

interface Web2Record {
  id: string;
  timestamp: string;
  txType: TxType;
  category: string;
  note: string;
  amount: number;
  createdBy: string;
}

interface SecretAdminLog {
  time: string;
  action: string;
}

const STORAGE_KEY = "ubic_kas_web2_db_v1";

const INITIAL_RECORDS: Web2Record[] = [
  {
    id: "TX-001",
    timestamp: "2026-12-18 09:00:00",
    txType: "MASUK",
    category: "Iuran Kas",
    note: "Iuran kas mingguan kelas Informatika (10 mahasiswa)",
    amount: 250000,
    createdBy: "admin@kampus.ac.id",
  },
  {
    id: "TX-002",
    timestamp: "2026-12-18 10:15:00",
    txType: "KELUAR",
    category: "Perlengkapan",
    note: "Beli 2 spidol papan tulis dan penghapus",
    amount: 25000,
    createdBy: "admin@kampus.ac.id",
  },
  {
    id: "TX-003",
    timestamp: "2026-12-18 11:30:00",
    txType: "MASUK",
    category: "Donasi",
    note: "Dana konsumsi Study Jam dari HIMA",
    amount: 150000,
    createdBy: "admin@kampus.ac.id",
  },
];

function nowStamp(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

export function Web2KasApp() {
  const [records, setRecords] = useState<Web2Record[]>(INITIAL_RECORDS);
  const [hydrated, setHydrated] = useState(false);
  const [role, setRole] = useState<"admin" | "mahasiswa">("admin");
  const [serverDown, setServerDown] = useState(false);

  // Add form state
  const [txType, setTxType] = useState<TxType>("MASUK");
  const [category, setCategory] = useState("Iuran Kas");
  const [note, setNote] = useState("");
  const [amountInput, setAmountInput] = useState("");
  const [formError, setFormError] = useState("");

  // Silent inline edit state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editNote, setEditNote] = useState("");
  const [editAmount, setEditAmount] = useState("");

  // Hidden audit proof & raw DB view
  const [secretLogs, setSecretLogs] = useState<SecretAdminLog[]>([]);
  const [showRawDb, setShowRawDb] = useState(false);

  useEffect(() => {
    let active = true;
    async function hydrate() {
      await Promise.resolve();
      if (!active) return;
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          const parsed = JSON.parse(saved) as Web2Record[];
          if (Array.isArray(parsed) && parsed.length > 0) {
            setRecords(parsed);
          }
        }
      } catch {
        // ignore storage errors
      }
      setHydrated(true);
    }
    void hydrate();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
    } catch {
      // ignore storage errors
    }
  }, [records, hydrated]);

  const summary = useMemo(() => {
    let masuk = 0;
    let keluar = 0;
    for (const r of records) {
      if (r.txType === "MASUK") masuk += r.amount;
      else keluar += r.amount;
    }
    return { masuk, keluar, saldo: masuk - keluar };
  }, [records]);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError("");
    const parsedAmount = Number(amountInput.replace(/[^0-9]/g, ""));
    if (!note.trim()) {
      setFormError("Isi keterangan transaksi terlebih dahulu.");
      return;
    }
    if (!parsedAmount || parsedAmount <= 0) {
      setFormError("Masukkan nominal rupiah yang valid.");
      return;
    }
    const nextNum = String(records.length + 1).padStart(3, "0");
    const entry: Web2Record = {
      id: `TX-${nextNum}`,
      timestamp: nowStamp(),
      txType,
      category,
      note: note.trim(),
      amount: parsedAmount,
      createdBy: "admin@kampus.ac.id",
    };
    setRecords((prev) => [entry, ...prev]);
    setNote("");
    setAmountInput("");
  };

  const startEdit = (rec: Web2Record) => {
    setEditingId(rec.id);
    setEditNote(rec.note);
    setEditAmount(String(rec.amount));
  };

  const saveSilentEdit = (rec: Web2Record) => {
    const parsedAmount = Number(editAmount.replace(/[^0-9]/g, ""));
    if (!editNote.trim() || !parsedAmount || parsedAmount <= 0) return;

    setRecords((prev) =>
      prev.map((item) =>
        item.id === rec.id
          ? { ...item, note: editNote.trim(), amount: parsedAmount }
          : item
      )
    );
    setSecretLogs((prev) => [
      {
        time: nowStamp().slice(11),
        action: `Admin diam-diam mengubah ${rec.id} dari ${formatRupiah(rec.amount)} menjadi ${formatRupiah(parsedAmount)} tanpa bekas di tabel mahasiswa.`,
      },
      ...prev,
    ]);
    setEditingId(null);
  };

  const handleSilentDelete = (rec: Web2Record) => {
    setRecords((prev) => prev.filter((item) => item.id !== rec.id));
    setSecretLogs((prev) => [
      {
        time: nowStamp().slice(11),
        action: `Admin menghapus permanen ${rec.id} (${rec.note}, ${formatRupiah(rec.amount)}) dari database pusat.`,
      },
      ...prev,
    ]);
  };

  const handleReset = () => {
    setRecords(INITIAL_RECORDS);
    setSecretLogs([]);
    setServerDown(false);
    setEditingId(null);
    setFormError("");
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  return (
    <section className="liquid-glass rounded-[28px] p-5 sm:p-6 flex flex-col gap-5">
      {/* Header Bar */}
      <div className="flex flex-wrap items-start justify-between gap-3 pb-4 border-b border-[#0F172A]/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF1F2] border border-[#FDA4AF] px-2.5 py-0.5 text-[11.5px] font-semibold text-[#E11D48]">
              <Database className="w-3.5 h-3.5" strokeWidth={1.9} />
              Web2 (1 Database Pusat)
            </span>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ${
                serverDown
                  ? "bg-[#E11D48] text-white"
                  : "bg-[#F1F5F9] text-[#475569]"
              }`}
            >
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  serverDown ? "bg-white" : "bg-[#059669]"
                }`}
              />
              {serverDown ? "Server Pusat Mati (503)" : "1 Server Aktif"}
            </span>
          </div>
          <h2 className="text-[20px] font-bold text-[#0F172A] tracking-[-0.02em]">
            Aplikasi Kas Web2
          </h2>
          <p className="text-[13px] text-[#475569] mt-0.5">
            Semua data disimpan di 1 server milik Admin. Admin pegang penuh tombol ubah, hapus, dan matikan server.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setServerDown((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[12px] font-semibold transition-colors cursor-pointer ${
              serverDown
                ? "bg-[#059669] text-white hover:bg-[#047857]"
                : "bg-[#FFF1F2] border border-[#FDA4AF] text-[#E11D48] hover:bg-[#FFE4E6]"
            }`}
          >
            <Power className="w-3.5 h-3.5" strokeWidth={1.9} />
            <span>{serverDown ? "Nyalakan Server" : "Matikan Server Pusat"}</span>
          </button>
          <button
            type="button"
            onClick={handleReset}
            title="Reset data Web2"
            aria-label="Reset data Web2"
            className="rounded-full p-2 bg-white border border-[#0F172A]/10 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {/* Role Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2 bg-white/75 border border-[#0F172A]/8 rounded-2xl p-2">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setRole("admin")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
              role === "admin"
                ? "bg-[#0F172A] text-white"
                : "text-[#475569] hover:text-[#0F172A]"
            }`}
          >
            <Lock className="w-3.5 h-3.5" strokeWidth={1.9} />
            <span>Login Admin (Bendahara)</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setRole("mahasiswa");
              setEditingId(null);
            }}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-[12.5px] font-semibold transition-colors cursor-pointer ${
              role === "mahasiswa"
                ? "bg-[#0284C7] text-white"
                : "text-[#475569] hover:text-[#0F172A]"
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" strokeWidth={1.9} />
            <span>Tampilan Mahasiswa</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => setShowRawDb((v) => !v)}
          className="inline-flex items-center gap-1 text-[12px] font-medium text-[#475569] hover:text-[#0284C7] px-2.5 py-1 cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" strokeWidth={1.8} />
          <span>{showRawDb ? "Tutup DB Pusat" : "Intip DB Pusat"}</span>
        </button>
      </div>

      {/* Server Down Screen (Single Point of Failure) */}
      {serverDown ? (
        <div className="rounded-[22px] bg-[#FFF1F2] border border-[#FDA4AF] p-7 text-center space-y-3 my-4">
          <div className="mx-auto w-11 h-11 rounded-2xl bg-[#FFE4E6] text-[#E11D48] flex items-center justify-center">
            <AlertTriangle className="w-5 h-5" strokeWidth={2} />
          </div>
          <p className="text-[12px] font-bold text-[#E11D48] uppercase tracking-wide">
            HTTP 503 Service Unavailable
          </p>
          <h3 className="text-[19px] font-bold text-[#0F172A]">
            Server Pusat Kas Web2 Sedang Mati
          </h3>
          <p className="text-[13.5px] text-[#475569] max-w-[420px] mx-auto leading-relaxed">
            Karena seluruh catatan keuangan hanya dititipkan di satu server pusat, saat server kena gangguan atau dimatikan, tidak ada satu pun mahasiswa yang bisa mengecek saldo kas.
          </p>
          <button
            type="button"
            onClick={() => setServerDown(false)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#0F172A] text-white px-4 py-2 text-[13px] font-semibold hover:bg-[#1E293B] cursor-pointer mt-2"
          >
            <Power className="w-3.5 h-3.5" />
            <span>Nyalakan Kembali Server Pusat</span>
          </button>
        </div>
      ) : (
        <>
          {/* Summary KPI Row */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-2xl bg-white/90 border border-white px-3.5 py-3">
              <p className="text-[11px] font-medium text-[#64748B]">Saldo Kas</p>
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

          {/* Add Form (Admin Only) */}
          {role === "admin" ? (
            <form
              onSubmit={handleAdd}
              className="rounded-2xl bg-white/85 border border-white p-4 space-y-3"
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-[12.5px] font-semibold text-[#0F172A]">
                  Catat Transaksi ke Database Pusat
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
                  aria-label="Kategori Web2"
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

              {formError && (
                <p className="text-[12px] text-[#E11D48] font-medium">{formError}</p>
              )}

              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white py-2 text-[13px] font-semibold transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" strokeWidth={2} />
                <span>Simpan ke Database Web2</span>
              </button>
            </form>
          ) : (
            <div className="rounded-2xl bg-[#F0F9FF] border border-[#BAE6FD] px-4 py-3 text-[12.5px] text-[#0369A1]">
              Mode Mahasiswa: kamu hanya bisa melihat tabel yang dikirim server. Kamu tidak bisa tahu kalau Admin baru saja mengubah atau menghapus angka secara diam-diam.
            </div>
          )}

          {/* Raw Centralized DB Preview */}
          {showRawDb && (
            <div className="rounded-2xl bg-[#0F172A] text-[#E2E8F0] p-3.5 text-[11.5px] overflow-x-auto max-h-[160px] overflow-y-auto">
              <p className="text-[#38BDF8] font-semibold mb-1.5">
                db_kas_pusat.json (1 file di server admin, bisa langsung ditimpa):
              </p>
              <pre className="leading-relaxed whitespace-pre-wrap break-all">
                {JSON.stringify(records, null, 2)}
              </pre>
            </div>
          )}

          {/* Ledger Table */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[12px]">
              <span className="font-semibold text-[#0F172A]">
                Daftar Catatan Keuangan ({records.length} baris)
              </span>
              {role === "admin" && (
                <span className="text-[#E11D48] font-medium">
                  Coba klik Edit / Hapus diam-diam
                </span>
              )}
            </div>

            <div className="space-y-2 max-h-[340px] overflow-y-auto pr-0.5">
              {records.map((rec) => {
                const isEditing = editingId === rec.id;
                return (
                  <div
                    key={rec.id}
                    className="rounded-2xl bg-white/90 border border-[#0F172A]/8 px-3.5 py-3 transition-colors"
                  >
                    {isEditing ? (
                      <div className="space-y-2">
                        <p className="text-[11.5px] font-semibold text-[#E11D48]">
                          Edit Diam-Diam ({rec.id}) tanpa riwayat perubahan
                        </p>
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                          <input
                            type="text"
                            value={editNote}
                            onChange={(e) => setEditNote(e.target.value)}
                            className="sm:col-span-7 rounded-xl bg-[#FFF1F2]/60 border border-[#FDA4AF] px-2.5 py-1.5 text-[12.5px] text-[#0F172A]"
                          />
                          <input
                            type="number"
                            value={editAmount}
                            onChange={(e) => setEditAmount(e.target.value)}
                            className="sm:col-span-5 rounded-xl bg-[#FFF1F2]/60 border border-[#FDA4AF] px-2.5 py-1.5 text-[12.5px] text-[#0F172A]"
                          />
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => saveSilentEdit(rec)}
                            className="inline-flex items-center gap-1 rounded-full bg-[#E11D48] text-white px-3 py-1 text-[11.5px] font-semibold cursor-pointer"
                          >
                            <Save className="w-3 h-3" />
                            <span>Timpa Angka Asli</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingId(null)}
                            className="inline-flex items-center gap-1 rounded-full bg-[#F1F5F9] text-[#475569] px-3 py-1 text-[11.5px] font-medium cursor-pointer"
                          >
                            <X className="w-3 h-3" />
                            <span>Batal</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <span className="text-[11px] font-semibold text-[#64748B]">
                              {rec.id}
                            </span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10.5px] font-semibold ${
                                rec.txType === "MASUK"
                                  ? "bg-[#ECFDF5] text-[#059669]"
                                  : "bg-[#FFF1F2] text-[#E11D48]"
                              }`}
                            >
                              {rec.txType}
                            </span>
                            <span className="text-[11px] text-[#64748B]">
                              {rec.category}
                            </span>
                          </div>
                          <p className="text-[13.5px] font-semibold text-[#0F172A] mt-1 leading-snug">
                            {rec.note}
                          </p>
                          <p className="text-[11px] text-[#94A3B8] mt-0.5">
                            {rec.timestamp} | Dicatat oleh {rec.createdBy}
                          </p>
                        </div>

                        <div className="text-right shrink-0 flex flex-col items-end gap-1.5">
                          <p
                            className={`text-[14px] font-bold tabular-nums ${
                              rec.txType === "MASUK"
                                ? "text-[#059669]"
                                : "text-[#E11D48]"
                            }`}
                          >
                            {rec.txType === "MASUK" ? "+" : "-"}
                            {formatRupiah(rec.amount)}
                          </p>
                          {role === "admin" && (
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => startEdit(rec)}
                                className="inline-flex items-center gap-1 rounded-full bg-[#FFF1F2] border border-[#FECDD3] px-2.5 py-0.5 text-[11px] font-semibold text-[#E11D48] hover:bg-[#FFE4E6] cursor-pointer"
                              >
                                <Edit3 className="w-3 h-3" />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => handleSilentDelete(rec)}
                                className="inline-flex items-center gap-1 rounded-full bg-[#F8FAFC] border border-[#CBD5E1] px-2 py-0.5 text-[11px] font-medium text-[#64748B] hover:text-[#E11D48] cursor-pointer"
                                aria-label={`Hapus ${rec.id}`}
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}

              {records.length === 0 && (
                <div className="rounded-2xl bg-white/70 border border-dashed border-[#CBD5E1] p-6 text-center text-[13px] text-[#64748B]">
                  Semua transaksi sudah dihapus Admin dari server pusat.
                </div>
              )}
            </div>
          </div>

          {/* Secret Tamper Proof Box (Shown when Admin edited/deleted) */}
          {secretLogs.length > 0 && (
            <div className="rounded-2xl bg-[#FFF1F2] border border-[#FDA4AF] p-3.5 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[12px] font-bold text-[#E11D48]">
                <ShieldAlert className="w-4 h-4 shrink-0" />
                <span>
                  Celah Web2 Terbukti ({secretLogs.length} manipulasi diam-diam)
                </span>
              </div>
              <p className="text-[12px] text-[#9F1239] leading-snug">
                {secretLogs[0].time} - {secretLogs[0].action} Coba klik tombol &ldquo;Tampilan Mahasiswa&rdquo; di atas: mahasiswa tidak melihat tanda bahaya apa pun.
              </p>
            </div>
          )}
        </>
      )}
    </section>
  );
}
