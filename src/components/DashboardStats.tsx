/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Siswa, AktivitasLog, User, UserRole } from "../types";
import { Users, GraduationCap, RefreshCw, HardDrive, ShieldCheck, History, ArrowRight } from "lucide-react";
import { addActivityLog, saveAktivitasLogs } from "../utils";

interface DashboardStatsProps {
  siswaList: Siswa[];
  activityLogs: AktivitasLog[];
  currentUser: User;
  onAddLog: (newLog: AktivitasLog) => void;
  onViewStudent: (student: Siswa) => void;
}

export default function DashboardStats({
  siswaList,
  activityLogs,
  currentUser,
  onAddLog,
  onViewStudent
}: DashboardStatsProps) {
  const [isSyncingEmis, setIsSyncingEmis] = useState(false);
  const [syncStep, setSyncStep] = useState("");
  const [isBackingUp, setIsBackingUp] = useState(false);
  const [backupDate, setBackupDate] = useState("07 Juni 2026 08:30");

  // Calculate high-fidelity counters based on current localDB
  const totalSiswa = siswaList.length;
  const aktifSiswa = siswaList.filter((s) => s.statusSiswa === "Aktif").length;
  const mutasiSiswa = siswaList.filter((s) => s.statusSiswa === "Mutasi").length;
  const alumniSiswa = siswaList.filter((s) => s.statusSiswa === "Alumni").length;
  const keluarSiswa = siswaList.filter((s) => s.statusSiswa === "Keluar").length;

  const totalMale = siswaList.filter((s) => s.jenisKelamin === "Laki-laki").length;
  const totalFemale = siswaList.filter((s) => s.jenisKelamin === "Perempuan").length;

  const classXCount = siswaList.filter((s) => s.kelasSaatIni.startsWith("X-") || s.kelasSaatIni === "X").length;
  const classXICount = siswaList.filter((s) => s.kelasSaatIni.startsWith("XI-") || s.kelasSaatIni === "XI").length;
  const classXIICount = siswaList.filter((s) => s.kelasSaatIni.startsWith("XII-") || s.kelasSaatIni === "XII").length;

  const k13Count = siswaList.filter((s) => s.kurikulumType === "K13").length;
  const merdekaCount = siswaList.filter((s) => s.kurikulumType === "Merdeka").length;

  // Sync animation simulation
  const handleEmisSync = () => {
    if (isSyncingEmis) return;
    setIsSyncingEmis(true);
    setSyncStep("Membuka koneksi aman dengan server EMIS Kemenag...");
    
    setTimeout(() => {
      setSyncStep("Validasi Nomor Induk Kependudukan (NIK) & NISN Siswa...");
      setTimeout(() => {
        setSyncStep("Mengunggah berkas terverifikasi & biodata akademik...");
        setTimeout(() => {
          setIsSyncingEmis(false);
          setSyncStep("");
          
          const log = addActivityLog(
            currentUser.name,
            currentUser.role,
            "Sinkronisasi EMIS Sukses",
            `Sinkronisasi ${siswaList.length} data siswa berhasil diperbarui pada portal EMIS Madrasah.`
          );
          onAddLog(log);
        }, 1500);
      }, 1500);
    }, 1200);
  };

  const handleDriveBackup = () => {
    if (isBackingUp) return;
    setIsBackingUp(true);
    
    setTimeout(() => {
      setIsBackingUp(false);
      const now = new Date();
      const optionsOutput = now.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
      setBackupDate(optionsOutput);

      const log = addActivityLog(
        currentUser.name,
        currentUser.role,
        "Backup Database Google Drive",
        "Backup otomatis berkas registrasi siswa terenkripsi terkirim ke mabanuhasyim_backup_bi.gz"
      );
      onAddLog(log);
    }, 1500);
  };

  return (
    <div id="dashboard-wrapper" className="space-y-6">
      
      {/* Banner Utama - Welcoming header with gold arches and elegant islamic look */}
      <div className="relative bg-gradient-to-br from-emerald-800 to-green-950 text-white rounded-3xl p-6 shadow-lg overflow-hidden border border-emerald-900">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-amber-300 via-transparent to-transparent"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="bg-emerald-700/60 text-amber-300 border border-amber-400/40 px-3 py-1 text-xs rounded-full inline-block font-medium mb-3 uppercase tracking-wider">
              ✦ Ahlan Wa Sahlan, {currentUser.role}
            </span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold tracking-tight text-white mb-1.5">
              Buku Induk Digital MA Banu Hasyim
            </h2>
            <p className="text-sm text-emerald-100 max-w-xl font-sans font-light">
              Pusat database kependudukan siswa, pencapaian akademik kurikulum, riwayat dokumen digital, dan mutasi terintegrasi.
            </p>
          </div>
          
          <div className="flex flex-wrap gap-2.5">
            <button
              id="dash-sync-emis-btn"
              onClick={handleEmisSync}
              disabled={isSyncingEmis || currentUser.role === UserRole.SISWA}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs transition-all ${
                isSyncingEmis 
                  ? "bg-amber-500 text-white animate-pulse" 
                  : currentUser.role === UserRole.SISWA 
                    ? "bg-gray-700/50 text-gray-400 cursor-not-allowed"
                    : "bg-amber-500 hover:bg-amber-600 text-green-950 shadow-md active:scale-98"
              }`}
            >
              <RefreshCw className={`w-4 h-4 ${isSyncingEmis ? "animate-spin" : ""}`} />
              <span>{isSyncingEmis ? "Sinkronisasi..." : "Sinkron EMIS"}</span>
            </button>
            
            <button
              id="dash-backup-drive-btn"
              onClick={handleDriveBackup}
              disabled={isBackingUp || currentUser.role === UserRole.SISWA}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-medium text-xs transition-all ${
                isBackingUp
                  ? "bg-emerald-600 text-emerald-100"
                  : currentUser.role === UserRole.SISWA
                    ? "bg-gray-700/50 text-gray-400 cursor-not-allowed"
                    : "bg-emerald-600 hover:bg-emerald-700 text-white shadow-md active:scale-98"
              }`}
            >
              <HardDrive className="w-4 h-4" />
              <span>Drive Backup</span>
            </button>
          </div>
        </div>

        {/* Sync loading status dialog */}
        {isSyncingEmis && (
          <div className="mt-4 p-3 bg-white/10 rounded-xl border border-white/20 text-xs flex items-center gap-3 animate-fade-in text-yellow-100 font-mono">
            <div className="w-2.5 h-2.5 bg-yellow-400 rounded-full animate-ping"></div>
            <span>{syncStep}</span>
          </div>
        )}
      </div>

      {/* Grid Indicators (4 Primary Cards) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Total Siswa Aktif */}
        <div className="bg-white rounded-2xl p-5 border border-emerald-800/10 shadow-sm hover:shadow-md transition-all flex items-start gap-4">
          <div className="p-3 rounded-xl bg-emerald-50 text-emerald-700">
            <Users className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium tracking-wide">SISWA AKTIF</p>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mt-1">{aktifSiswa}</h3>
            <p className="text-[10px] text-gray-400 mt-1">{totalSiswa} total siswa terdaftar</p>
          </div>
        </div>

        {/* Card 2: Mutasi Siswa */}
        <div className="bg-white rounded-2xl p-5 border border-emerald-800/10 shadow-sm hover:shadow-md transition-all flex items-start gap-4">
          <div className="p-3 rounded-xl bg-blue-50 text-blue-700">
            <RefreshCw className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium tracking-wide">MUTASI MASUK/KELUAR</p>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mt-1">{mutasiSiswa}</h3>
            <p className="text-[10px] text-gray-400 mt-1">Daftar riwayat mutasi siswa</p>
          </div>
        </div>

        {/* Card 4: Alumni Madrasah */}
        <div className="bg-white rounded-2xl p-5 border border-emerald-800/10 shadow-sm hover:shadow-md transition-all flex items-start gap-4">
          <div className="p-3 rounded-xl bg-amber-50 text-amber-700">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium tracking-wide">ALUMNI TERADAPTASI</p>
            <h3 className="text-2xl font-serif font-bold text-gray-900 mt-1">{alumniSiswa}</h3>
            <p className="text-[10px] text-gray-400 mt-1">Selesai masa belajar di MA</p>
          </div>
        </div>

        {/* Card 3: Status Backup & Kredensial */}
        <div className="bg-white rounded-2xl p-5 border border-emerald-800/10 shadow-sm hover:shadow-md transition-all flex items-start gap-4">
          <div className="p-3 rounded-xl bg-purple-50 text-purple-700">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <p className="text-xs text-gray-500 font-medium tracking-wide">BACKUP TERAKHIR</p>
            <h3 className="text-[13px] font-mono font-semibold text-gray-800 mt-2.5 break-all leading-tight">
              {isBackingUp ? "Mengunggah..." : backupDate}
            </h3>
            <p className="text-[10px] text-emerald-600 mt-1 font-semibold flex items-center gap-1">
              <span>●</span> Otomatis Aktif
            </p>
          </div>
        </div>
      </div>

      {/* Interactive Charts & Stat Modules */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Visual 1: Gender & Curricula Demographics (Pure SVG Charts for high speed & durability) */}
        <div className="bg-white rounded-2xl p-5 border border-emerald-800/10 shadow-sm flex flex-col">
          <h4 className="text-sm font-serif font-semibold text-gray-800 mb-4 border-b border-gray-100 pb-2 uppercase tracking-wider text-green-950 flex items-center gap-2">
            <span className="w-1.5 h-3 bg-emerald-600 rounded"></span> Demografis & Kurikulum
          </h4>
          
          {/* Gender progress indicator */}
          <div className="space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-gray-600 font-medium">Laki-laki vs Perempuan</span>
              <span className="text-emerald-700 font-semibold">{totalMale} L / {totalFemale} P</span>
            </div>
            <div className="w-full h-3 bg-pink-100 rounded-full overflow-hidden flex">
              <div 
                className="bg-emerald-700 h-full transition-all duration-500" 
                style={{ width: `${totalSiswa ? (totalMale/totalSiswa)*100 : 50}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-[10px] text-gray-400">
              <span>Putra ({totalSiswa ? Math.round((totalMale/totalSiswa)*100) : 0}%)</span>
              <span>Putri ({totalSiswa ? Math.round((totalFemale/totalSiswa)*100) : 0}%)</span>
            </div>
          </div>

          <div className="my-5 border-t border-dashed border-gray-100"></div>

          {/* Curricula distribution breakdown */}
          <div className="space-y-4">
            <span className="text-xs text-gray-600 font-medium block">Distribusi Kurikulum Belajar</span>
            
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="p-3 bg-emerald-50/50 rounded-xl border border-emerald-600/10">
                <span className="text-[10px] text-gray-500 block uppercase tracking-wide">Kurikulum Merdeka</span>
                <span className="text-lg font-bold text-emerald-800">{merdekaCount}</span>
                <span className="text-[10px] text-gray-400 block mt-0.5">Siswa Terpapar</span>
              </div>
              
              <div className="p-3 bg-amber-50/50 rounded-xl border border-amber-600/10">
                <span className="text-[10px] text-gray-500 block uppercase tracking-wide">Kurikulum 2013</span>
                <span className="text-lg font-bold text-amber-800">{k13Count}</span>
                <span className="text-[10px] text-gray-400 block mt-0.5">Siswa Terpapar</span>
              </div>
            </div>
          </div>
        </div>

        {/* Visual 2: Kelas Distribution (SVG Bar Diagram) */}
        <div className="bg-white rounded-2xl p-5 border border-emerald-800/10 shadow-sm flex flex-col">
          <h4 className="text-sm font-serif font-semibold text-gray-800 mb-4 border-b border-gray-100 pb-2 uppercase tracking-wider text-green-950 flex items-center gap-2">
            <span className="w-1.5 h-3 bg-emerald-600 rounded"></span> Distribusi Rombel Kelas
          </h4>

          {/* Visual SVG bar graphs */}
          <div className="flex-1 flex flex-col justify-around min-h-[160px] space-y-3">
            {[
              { label: "Kelas X", count: classXCount, color: "bg-emerald-700" },
              { label: "Kelas XI", count: classXICount, color: "bg-emerald-600" },
              { label: "Kelas XII", count: classXIICount, color: "bg-amber-500" }
            ].map((item, idx) => {
              const maxCount = Math.max(classXCount, classXICount, classXIICount, 1);
              const percentage = Math.round((item.count / maxCount) * 100);

              return (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between items-center text-xs">
                    <span className="text-gray-700 font-medium">{item.label}</span>
                    <span className="font-semibold text-gray-900">{item.count} Siswa</span>
                  </div>
                  <div className="w-full bg-gray-100 h-2.5 rounded-full overflow-hidden">
                    <div 
                      className={`${item.color} h-full transition-all duration-700`}
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-4 p-2 bg-gray-50 rounded-lg text-center text-[11px] text-gray-400 font-mono">
            Rataan Kepadatan Rombel: {Math.round(totalSiswa / 3)} Siswa / Jenjang
          </div>
        </div>

        {/* Audit Trail & Live Activity Log Component */}
        <div className="bg-white rounded-2xl p-5 border border-emerald-800/10 shadow-sm flex flex-col">
          <h4 className="text-sm font-serif font-semibold text-gray-800 mb-2 border-b border-gray-100 pb-2 uppercase tracking-wider text-green-950 flex items-center gap-2">
            <History className="w-4 h-4 text-emerald-800" /> Log Aktivitas Terkini
          </h4>
          
          <div id="activity-log-scroll" className="flex-1 overflow-y-auto max-h-[180px] space-y-3 pr-1 text-xs">
            {activityLogs.map((log) => {
              const timeStr = new Date(log.timestamp).toLocaleTimeString("id", {
                hour: "2-digit",
                minute: "2-digit"
              });

              return (
                <div key={log.id} className="p-2 bg-gray-50 rounded-lg border border-gray-100 space-y-1 hover:border-emerald-200 transition-colors">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="font-semibold text-emerald-800">{log.user} ({log.role})</span>
                    <span className="text-gray-400 font-mono">{timeStr}</span>
                  </div>
                  <p className="font-medium text-gray-800 text-[11px]">{log.aktivitas}</p>
                  <p className="text-[10px] text-gray-500 leading-tight">{log.detail}</p>
                </div>
              );
            })}
            {activityLogs.length === 0 && (
              <p className="text-center text-gray-400 italic py-6">Belum ada catatan aktivitas.</p>
            )}
          </div>
        </div>

      </div>

      {/* Quick Search Student Shortcuts */}
      <div className="bg-white rounded-2xl p-5 border border-emerald-800/10 shadow-sm">
        <h4 className="text-sm font-serif font-semibold text-gray-800 mb-3 uppercase tracking-wider text-green-950">
          Akses Cepat Siswa Unggulan
        </h4>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
          {siswaList.slice(0, 3).map((std) => (
            <div 
              key={std.id}
              onClick={() => onViewStudent(std)}
              className="p-3 bg-emerald-50/30 hover:bg-emerald-50 rounded-xl border border-emerald-700/5 cursor-pointer hover:border-emerald-600/30 hover:shadow-sm transition-all flex items-center gap-3 group"
            >
              <img 
                src={std.fotoUrl} 
                alt={std.namaLengkap} 
                referrerPolicy="no-referrer"
                className="w-10 h-10 rounded-lg object-cover bg-gray-100"
              />
              <div className="flex-1 min-w-0">
                <h5 className="text-xs font-semibold text-gray-900 truncate group-hover:text-emerald-800 transition-colors">
                  {std.namaLengkap}
                </h5>
                <p className="text-[10px] text-gray-500 font-mono">NIS {std.nis} • {std.kelasSaatIni}</p>
              </div>
              <ArrowRight className="w-3.5 h-3.5 text-gray-400 group-hover:text-emerald-700 group-hover:translate-x-0.5 transition-all" />
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
