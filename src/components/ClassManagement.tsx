/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { DataKelas, Siswa, User, UserRole } from "../types";
import { 
  Plus, Edit, Trash2, CheckCircle, X, Users, BookOpen, 
  GraduationCap, Calendar, Info, ShieldCheck, AlertCircle, Sparkles, FolderOpen
} from "lucide-react";
import { addActivityLog } from "../utils";

interface ClassManagementProps {
  siswaList: Siswa[];
  classesList: DataKelas[];
  currentUser: User;
  onUpdateClassesList: (updatedClasses: DataKelas[]) => void;
  onAddLog: (log: any) => void;
}

export default function ClassManagement({
  siswaList,
  classesList,
  currentUser,
  onUpdateClassesList,
  onAddLog
}: ClassManagementProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingClass, setEditingClass] = useState<DataKelas | null>(null);
  
  // Form values
  const [namaKelas, setNamaKelas] = useState("");
  const [waliKelasNama, setWaliKelasNama] = useState("");
  const [tahunPelajaran, setTahunPelajaran] = useState("2025/2026");
  const [kurikulum, setKurikulum] = useState<"Merdeka" | "K13">("Merdeka");
  const [keterangan, setKeterangan] = useState("");

  const [feedback, setFeedback] = useState<{ type: "success" | "error" | null; text: string | null }>({
    type: null,
    text: null
  });

  // Check if current user is Operator (Admin)
  const isOperator = currentUser.role === UserRole.OPERATOR;

  // Set values when editing
  useEffect(() => {
    if (editingClass) {
      setNamaKelas(editingClass.namaKelas);
      setWaliKelasNama(editingClass.waliKelasNama);
      setTahunPelajaran(editingClass.tahunPelajaran);
      setKurikulum(editingClass.kurikulum);
      setKeterangan(editingClass.keterangan || "");
      setIsFormOpen(true);
    } else {
      setNamaKelas("");
      setWaliKelasNama("");
      setTahunPelajaran("2025/2026");
      setKurikulum("Merdeka");
      setKeterangan("");
    }
  }, [editingClass]);

  const handleOpenNewClassForm = () => {
    setEditingClass(null);
    setIsFormOpen(true);
    setFeedback({ type: null, text: null });
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingClass(null);
  };

  const handleSaveClass = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isOperator) {
      setFeedback({ type: "error", text: "Anda tidak memiliki wewenang untuk memasukkan atau mengubah data kelas." });
      return;
    }

    if (!namaKelas.trim() || !waliKelasNama.trim()) {
      setFeedback({ type: "error", text: "Nama Kelas dan Wali Kelas wajib diisi." });
      return;
    }

    const trimmedKelas = namaKelas.trim().toUpperCase();

    // Check duplicate if adding new
    if (!editingClass) {
      const isDuplicate = classesList.some(
        c => c.namaKelas.toUpperCase() === trimmedKelas && c.tahunPelajaran === tahunPelajaran
      );
      if (isDuplicate) {
        setFeedback({ 
          type: "error", 
          text: `Kelas ${trimmedKelas} untuk Tahun Pelajaran ${tahunPelajaran} sudah terdaftar!` 
        });
        return;
      }
    }

    let updatedList: DataKelas[];

    if (editingClass) {
      // Edit mode
      updatedList = classesList.map(c => 
        c.id === editingClass.id 
          ? {
              ...c,
              namaKelas: trimmedKelas,
              waliKelasNama: waliKelasNama.trim(),
              tahunPelajaran,
              kurikulum,
              keterangan: keterangan.trim()
            }
          : c
      );

      const log = addActivityLog(
        currentUser.name,
        currentUser.role,
        "Ubah Data Kelas",
        `Memperbarui profil Rombel ${trimmedKelas} dengan Wali Kelas ${waliKelasNama.trim()}.`
      );
      onAddLog(log);

      setFeedback({ type: "success", text: `Berhasil memperbarui data Kelas ${trimmedKelas}!` });
    } else {
      // Add mode
      const newClass: DataKelas = {
        id: "cls_" + Date.now(),
        namaKelas: trimmedKelas,
        waliKelasId: "teacher_" + Math.floor(Math.random() * 1000),
        waliKelasNama: waliKelasNama.trim(),
        tahunPelajaran,
        kurikulum,
        keterangan: keterangan.trim()
      };

      updatedList = [...classesList, newClass];

      const log = addActivityLog(
        currentUser.name,
        currentUser.role,
        "Tambah Kelas Baru",
        `Mendaftarkan Rombel baru ${trimmedKelas} dengan Wali Kelas ${waliKelasNama.trim()} Tahun Pelajaran ${tahunPelajaran}.`
      );
      onAddLog(log);

      setFeedback({ type: "success", text: `Berhasil menambahkan Kelas ${trimmedKelas} baru!` });
    }

    onUpdateClassesList(updatedList);
    setIsFormOpen(false);
    setEditingClass(null);
  };

  const handleDeleteClass = (id: string) => {
    if (!isOperator) return;

    const matchedClass = classesList.find(c => c.id === id);
    if (!matchedClass) return;

    // Check if class has siswa
    const linkedSiswaCount = siswaList.filter(s => s.kelasSaatIni === matchedClass.namaKelas).length;
    if (linkedSiswaCount > 0) {
      setFeedback({
        type: "error",
        text: `Gagal menghapus! Terdeteksi ${linkedSiswaCount} siswa masih aktif di kelas ${matchedClass.namaKelas}. Mutasikan siswa terlebih dahulu.`
      });
      return;
    }

    if (window.confirm(`Yakin ingin menghapus Rombel Kelas ${matchedClass.namaKelas} beserta tugas wali kelas dari sistem lokal?`)) {
      const updatedList = classesList.filter(c => c.id !== id);
      onUpdateClassesList(updatedList);

      const log = addActivityLog(
        currentUser.name,
        currentUser.role,
        "Hapus Data Kelas",
        `Menghapus kelas ${matchedClass.namaKelas} untuk tahun pelajaran ${matchedClass.tahunPelajaran}.`
      );
      onAddLog(log);

      setFeedback({ type: "success", text: `Rombel Kelas ${matchedClass.namaKelas} berhasil dihapus.` });
    }
  };

  // Helper to calculate total siswa in class
  const getStudentCount = (className: string) => {
    return siswaList.filter(s => s.kelasSaatIni === className && s.statusSiswa === "Aktif").length;
  };

  return (
    <div className="space-y-6">
      
      {/* Majestic Header Card */}
      <div className="bg-emerald-950 text-white rounded-3xl p-6 relative overflow-hidden shadow-md">
        {/* Geometric Islamic BG Pattern Accents */}
        <div className="absolute top-0 right-0 w-36 h-36 bg-amber-400/5 rounded-full transform translate-x-12 -translate-y-12"></div>
        <div className="absolute -bottom-6 -left-6 w-24 h-24 bg-white/5 rounded-full blur-md"></div>
        
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-amber-300 font-mono text-[10px] tracking-widest uppercase font-bold">
              <FolderOpen className="w-3.5 h-3.5 text-amber-400" />
              <span>Sistem Buku Induk Digital</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-white flex items-center gap-2">
              <Users className="w-6.5 h-6.5 text-emerald-300" />
              Manajemen Rombel & Wali Kelas
            </h2>
            <p className="text-xs text-emerald-100/70 max-w-xl leading-relaxed">
              Modul Administrator untuk mengatur pembagian rombongan belajar (Kelas), penugasan Guru Wali Kelas, pilihan kurikulum, serta memantau rasio persebaran peserta didik.
            </p>
          </div>

          {isOperator && (
            <button
              id="classes-add-class-btn"
              onClick={handleOpenNewClassForm}
              className="px-4 py-2.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-500 text-emerald-950 font-extrabold text-xs rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 self-start sm:self-center select-none"
            >
              <Plus className="w-4 h-4 text-emerald-950 stroke-[3]" />
              <span>Entri Kelas Baru</span>
            </button>
          )}
        </div>
      </div>

      {feedback.text && (
        <div 
          className={`p-4 rounded-xl text-xs flex items-start gap-2.5 shadow-sm border ${
            feedback.type === "success" 
              ? "bg-emerald-50 border-emerald-200 text-emerald-800" 
              : "bg-red-50 border-red-200 text-red-800"
          }`}
        >
          {feedback.type === "success" ? (
            <CheckCircle className="w-4 h-4 shrink-0 text-emerald-700" />
          ) : (
            <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
          )}
          <div>
            <p className="font-bold">{feedback.type === "success" ? "Proses Berhasil" : "Proses Gagal / Peringatan"}</p>
            <p className="mt-0.5 leading-relaxed">{feedback.text}</p>
          </div>
          <button 
            onClick={() => setFeedback({ type: null, text: null })}
            className="ml-auto text-current opacity-60 hover:opacity-100"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Main Flex Workspace (Form left/top, list right/bottom) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Side: Create / Edit Class Form */}
        {isFormOpen && isOperator && (
          <div className="bg-white rounded-2xl p-5 border border-emerald-800/10 shadow-sm space-y-4 h-fit">
            <div className="flex justify-between items-center border-b border-gray-100 pb-3">
              <h3 className="text-sm font-serif font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                {editingClass ? "Ubah Profil Kelas" : "Entri Kelas Baru"}
              </h3>
              <button 
                onClick={handleCloseForm}
                className="p-1 hover:bg-gray-100 rounded-full transition-all text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveClass} className="space-y-4 text-xs">
              
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Nama Rombel / Kelas</label>
                <input
                  id="form-class-name-input"
                  type="text"
                  value={namaKelas}
                  onChange={(e) => setNamaKelas(e.target.value)}
                  placeholder="Contoh: X-A, XI-MIPA, XII-IPS"
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl font-semibold text-gray-800 text-xs uppercase"
                  required
                />
                <p className="text-[9px] text-gray-400 mt-1">Gunakan kode huruf romawi kapital standar Kemenag.</p>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Gelar Guru Wali Kelas / Homeroom</label>
                <input
                  id="form-class-wali-input"
                  type="text"
                  value={waliKelasNama}
                  onChange={(e) => setWaliKelasNama(e.target.value)}
                  placeholder="Nama Lengkap dengan Gelar"
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs text-gray-850 font-medium"
                  required
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Tahun Pelajaran</label>
                  <select
                    id="form-class-year"
                    value={tahunPelajaran}
                    onChange={(e) => setTahunPelajaran(e.target.value)}
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold"
                  >
                    <option value="2024/2025">2024/2025</option>
                    <option value="2025/2026">2025/2026</option>
                    <option value="2026/2027">2026/2027</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Sistem Kurikulum</label>
                  <select
                    id="form-class-curriculum"
                    value={kurikulum}
                    onChange={(e) => setKurikulum(e.target.value as any)}
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold"
                  >
                    <option value="Merdeka">Kurikulum Merdeka</option>
                    <option value="K13">Kurikulum 2013 (K13)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Keterangan / Lokasi Ruang (Opsional)</label>
                <textarea
                  id="form-class-[#keterangan]"
                  value={keterangan}
                  onChange={(e) => setKeterangan(e.target.value)}
                  rows={2}
                  placeholder="Contoh: Gedung Timur Lt. 2, Kelas Putri, dll."
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs"
                />
              </div>

              <div className="flex gap-2 pt-3 border-t border-gray-100">
                <button
                  type="button"
                  onClick={handleCloseForm}
                  className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-emerald-800 hover:bg-emerald-950 text-white font-bold rounded-xl text-xs shadow-sm flex items-center justify-center gap-1.5"
                >
                  <CheckCircle className="w-3.5 h-3.5 text-white" />
                  <span>Simpan Rombel</span>
                </button>
              </div>

            </form>
          </div>
        )}

        {/* Right Side: Classes Table */}
        <div className={`bg-white rounded-2xl p-5 border border-emerald-800/10 shadow-sm space-y-4 ${isFormOpen ? "lg:col-span-2" : "lg:col-span-3"}`}>
          <div className="flex justify-between items-center border-b border-gray-100 pb-3">
            <h3 className="text-sm font-serif font-bold text-emerald-950 uppercase tracking-wider flex items-center gap-1.5">
              <FolderOpen className="w-4 h-4 text-emerald-800" />
              Daftar Rombongan Belajar (Rombel) Terdaftar
            </h3>
            <span className="bg-emerald-50 text-emerald-850 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold border border-emerald-800/10">
              Total {classesList.length} Rombel
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-emerald-950 text-white text-[10px] uppercase font-bold tracking-wider rounded-t-xl select-none">
                  <th className="p-3 w-10 text-center">No</th>
                  <th className="p-3">Nama Rombel / Kelas</th>
                  <th className="p-3">Wali Kelas / Homeroom</th>
                  <th className="p-3">Kurikulum</th>
                  <th className="p-3 text-center">Tahun Pelajaran</th>
                  <th className="p-3 text-center">Jumlah Siswa</th>
                  <th className="p-3 text-right w-[110px]">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {classesList.map((cls, idx) => {
                  const siswaCount = getStudentCount(cls.namaKelas);
                  return (
                    <tr key={cls.id} className="hover:bg-emerald-50/10 transition-colors">
                      <td className="p-3 text-center text-gray-400 font-bold">{idx + 1}</td>
                      <td className="p-3">
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-sm text-emerald-900 bg-emerald-50 border border-emerald-200/40 px-2 py-0.5 rounded-lg font-mono">
                            {cls.namaKelas}
                          </span>
                          {cls.keterangan && (
                            <span className="text-[10px] text-gray-400 font-medium italic block truncate max-w-[150px]" title={cls.keterangan}>
                              ({cls.keterangan})
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-3 text-gray-850 font-bold">
                        <div className="flex items-center gap-1.5">
                          <span className="p-1 bg-[#f4ebd9] rounded text-emerald-900 leading-none">👤</span>
                          <span>{cls.waliKelasNama}</span>
                        </div>
                      </td>
                      <td className="p-3">
                        <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${
                          cls.kurikulum === "Merdeka" ? "bg-purple-100 text-purple-800" : "bg-teal-100 text-teal-800"
                        }`}>
                          {cls.kurikulum}
                        </span>
                      </td>
                      <td className="p-3 text-center font-mono font-semibold text-gray-500">
                        {cls.tahunPelajaran}
                      </td>
                      <td className="p-3 text-center">
                        <div className="inline-flex items-center gap-1 px-2.5 py-0.5 bg-gray-100 border border-gray-200 text-emerald-950 font-extrabold rounded-full font-mono text-[10px]">
                          <Users className="w-3 h-3 text-emerald-700 shrink-0" />
                          <span>{siswaCount} Anak</span>
                        </div>
                      </td>
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-1 select-none">
                          <button
                            id={`class-edit-${cls.id}`}
                            onClick={() => {
                              setEditingClass(cls);
                              setFeedback({ type: null, text: null });
                            }}
                            disabled={!isOperator}
                            className={`p-1.5 rounded-lg transition-colors text-[11px] font-bold ${
                              isOperator 
                                ? "hover:bg-gray-100 text-emerald-800" 
                                : "text-gray-300 cursor-not-allowed"
                            }`}
                            title="Edit Wali/Kurikulum"
                          >
                            <Edit className="w-3.5 h-3.5" />
                          </button>
                          
                          <button
                            id={`class-delete-${cls.id}`}
                            onClick={() => handleDeleteClass(cls.id)}
                            disabled={!isOperator}
                            className={`p-1.5 rounded-lg transition-colors ${
                              isOperator 
                                ? "hover:bg-red-50 text-red-600" 
                                : "text-gray-200 cursor-not-allowed"
                            }`}
                            title="Hapus Rombel"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
                {classesList.length === 0 && (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-gray-400 italic">
                      Lembaga belum mendaftarkan Rombongan Belajar di database lokal.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div className="bg-[#fffbeb] border border-amber-300/30 rounded-2xl p-4 text-[11px] leading-relaxed text-amber-900 flex gap-2.5">
            <Info className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold uppercase tracking-wider text-[10px] text-amber-950">💡 PETUNJUK ADMINISTRASI:</p>
              <p className="mt-0.5 text-amber-900/90 leading-relaxed">
                Setiap data kelas baru yang dimasukkan ke sini akan otomatis muncul sebagai dropdown pilihan pada lembar Registrasi Buku Induk Siswa. Hubungan dihitung dinamis untuk menjamin keaslian rekapan rapor digital Kemenag.
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
