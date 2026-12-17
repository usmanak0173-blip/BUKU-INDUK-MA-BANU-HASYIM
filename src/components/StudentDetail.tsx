/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Siswa, User, UserRole, DokumenUpload, PrestasiSiswa } from "../types";
import { 
  ArrowLeft, FileText, User as UserIcon, Users, GraduationCap, 
  BookOpen, Award, Sparkles, AlertTriangle, Printer, QrCode, UploadCloud, Plus, Trash2, CheckCircle,
  RefreshCw
} from "lucide-react";
import { generateSimpleQRUrl, renderQRMatrixSVG, addActivityLog } from "../utils";
import SemesterAcademicModule from "./SemesterAcademicModule";

interface StudentDetailProps {
  student: Siswa;
  currentUser: User;
  onBack: () => void;
  onUpdateStudent: (updated: Siswa) => void;
  onAddLog: (log: any) => void;
}

export default function StudentDetail({
  student,
  currentUser,
  onBack,
  onUpdateStudent,
  onAddLog
}: StudentDetailProps) {
  const [activeTab, setActiveTab] = useState("pribadi");
  const [showQRModal, setShowQRModal] = useState(false);
  
  // Document Upload States
  const [newDocName, setNewDocName] = useState("Akte Kelahiran");
  const [newDocType, setNewDocType] = useState<"PDF" | "JPG" | "PNG">("PDF");
  const [isUploadingDoc, setIsUploadingDoc] = useState(false);
  
  // Academic Score Editing states (For Operator or Wali Kelas only)
  const isAuthorizedToEditAcademic = currentUser.role === UserRole.OPERATOR || 
    (currentUser.role === UserRole.WALI_KELAS && currentUser.classCode === student.kelasSaatIni);

  const [activeAcademicSubject, setActiveAcademicSubject] = useState("");
  const [editSubjectScore, setEditSubjectScore] = useState<number>(85);

  // Prestasi state additions
  const [showAddPrestasi, setShowAddPrestasi] = useState(false);
  const [newPresNama, setNewPresNama] = useState("");
  const [newPresJenis, setNewPresJenis] = useState<"Akademik" | "Non Akademik">("Akademik");
  const [newPresTingkat, setNewPresTingkat] = useState<any>("Kabupaten");
  const [newPresTahun, setNewPresTahun] = useState("2026");
  const [newPresJuara, setNewPresJuara] = useState("");

  const handleManualUpload = (e: React.FormEvent) => {
    e.preventDefault();
    setIsUploadingDoc(true);
    
    setTimeout(() => {
      const newD: DokumenUpload = {
        id: "doc_" + Date.now(),
        nama: newDocName,
        fileType: newDocType,
        uploadedAt: new Date().toISOString().split('T')[0],
        fileSize: "1.4 MB",
        url: "#"
      };

      const updatedSiswa: Siswa = {
        ...student,
        dokumen: [...student.dokumen, newD]
      };

      onUpdateStudent(updatedSiswa);
      setIsUploadingDoc(false);

      const log = addActivityLog(
        currentUser.name,
        currentUser.role,
        "Unggah Berkas Digital",
        `Mengunggah dokumen ${newDocName} (${newDocType}) untuk siswa ${student.namaLengkap}.`
      );
      onAddLog(log);
    }, 1200);
  };

  const handleDeleteDoc = (docId: string, docName: string) => {
    if (currentUser.role === UserRole.SISWA) return;
    
    const updatedSiswa: Siswa = {
      ...student,
      dokumen: student.dokumen.filter((d) => d.id !== docId)
    };
    onUpdateStudent(updatedSiswa);

    const log = addActivityLog(
      currentUser.name,
      currentUser.role,
      "Hapus Berkas Digital",
      `Menghapus dokumen ${docName} milik siswa ${student.namaLengkap}.`
    );
    onAddLog(log);
  };

  // Safe update academic scores
  const handleUpdateScore = (subject: string, score: number) => {
    if (!isAuthorizedToEditAcademic) return;
    
    let updatedSiswa = { ...student };
    if (student.kurikulumType === "Merdeka") {
      const currentMerdeka = student.akademikMerdeka || {
        nilaiIntrakurikuler: {},
        capaianPembelajaran: {},
        nilaiP5: [],
        ekstrakurikuler: [],
        kehadiran: { sakit: 0, izin: 0, tanpaKeterangan: 0 },
        catatanWaliKelas: "",
        kenaikanKelas: ""
      };
      
      updatedSiswa.akademikMerdeka = {
        ...currentMerdeka,
        nilaiIntrakurikuler: {
          ...currentMerdeka.nilaiIntrakurikuler,
          [subject]: score
        }
      };
    } else {
      const currentK13 = student.akademikK13 || {
        spiritualKi1: "",
        sosialKi2: "",
        pengetahuanKi3: {},
        keterampilanKi4: {},
        ekstrakurikuler: [],
        catatanWaliKelas: "",
        kehadiran: { sakit: 0, izin: 0, tanpaKeterangan: 0 },
        kenaikanKelas: ""
      };

      updatedSiswa.akademikK13 = {
        ...currentK13,
        pengetahuanKi3: {
          ...currentK13.pengetahuanKi3,
          [subject]: score
        }
      };
    }

    onUpdateStudent(updatedSiswa);
    setActiveAcademicSubject("");

    const log = addActivityLog(
      currentUser.name,
      currentUser.role,
      "Ubah Nilai Akademik",
      `Memperbarui nilai ${subject} siswa ${student.namaLengkap} menjadi ${score}.`
    );
    onAddLog(log);
  };

  const handleAddPrestasi = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPresNama.trim() || !newPresJuara.trim()) return;

    const newPres: PrestasiSiswa = {
      id: "pres_" + Date.now(),
      jenis: newPresJenis,
      namaLomba: newPresNama,
      tingkat: newPresTingkat,
      tahun: newPresTahun,
      juara: newPresJuara
    };

    const updatedSiswa: Siswa = {
      ...student,
      prestasi: [...(student.prestasi || []), newPres]
    };

    onUpdateStudent(updatedSiswa);
    setShowAddPrestasi(false);
    setNewPresNama("");
    setNewPresJuara("");

    const log = addActivityLog(
      currentUser.name,
      currentUser.role,
      "Tambah Prestasi",
      `Menambahkan prestasi ${newPresNama} (${newPresJuara}) untuk siswa ${student.namaLengkap}.`
    );
    onAddLog(log);
  };

  const handleDeletePrestasi = (presId: string, presNama: string) => {
    if (currentUser.role === UserRole.SISWA) return;
    const updatedSiswa: Siswa = {
      ...student,
      prestasi: (student.prestasi || []).filter(p => p.id !== presId)
    };
    onUpdateStudent(updatedSiswa);

    const log = addActivityLog(
      currentUser.name,
      currentUser.role,
      "Hapus Prestasi",
      `Menghapus prestasi ${presNama} milik siswa ${student.namaLengkap}.`
    );
    onAddLog(log);
  };

  // Authentic PDF / Print Layout Trigger
  const handlePrintBukuInduk = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) return;

    const qrUrl = generateSimpleQRUrl(student.nis, student.namaLengkap);

    const htmlContent = `
      <html>
        <head>
          <title>Buku Induk Siswa - ${student.namaLengkap}</title>
          <style>
            @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@600&family=Inter:wght@400;600;700&display=swap');
            body { font-family: 'Inter', sans-serif; padding: 40px; color: #111; line-height: 1.5; font-size: 13px; }
            .header-table { width: 100%; border-bottom: 3px double #15803d; padding-bottom: 12px; margin-bottom: 30px; }
            .logo-cell { width: 80px; text-align: center; }
            .logo-placeholder { width: 70px; height: 70px; border: 2.5px solid #15803d; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-weight: bold; color: #15803d; }
            .title-cell { text-align: center; }
            .main-title { font-size: 20px; font-weight: bold; color: #15803d; font-family: 'Cinzel', serif; margin: 0; }
            .subtitle { font-size: 11px; color: #555; margin-top: 5px; }
            .title-doc { text-align: center; font-size: 16px; font-weight: bold; text-decoration: underline; margin-bottom: 25px; text-transform: uppercase; }
            .section-title { font-size: 13px; font-weight: bold; background-color: #f1f5f9; padding: 6px 12px; border-left: 4px solid #15803d; border-top: 1px solid #cbd5e1; border-bottom: 1px solid #cbd5e1; margin-top: 25px; margin-bottom: 15px; text-transform: uppercase; }
            .data-table { width: 100%; border-collapse: collapse; margin-bottom: 15px; }
            .data-table td { padding: 6px 10px; border-bottom: 1px solid #e2e8f0; vertical-align: top; }
            .data-table td.label-col { width: 35%; color: #475569; font-weight: 500; }
            .data-table td.value-col { width: 65%; font-weight: 600; }
            .score-table { width: 100%; border-collapse: collapse; margin-top: 10px; }
            .score-table th, .score-table td { border: 1px solid #94a3b8; padding: 6px 10px; text-align: left; }
            .score-table th { background-color: #f8fafc; }
            .flex-footer { display: flex; justify-content: space-between; margin-top: 60px; page-break-inside: avoid; }
            .photo-box { width: 3cm; height: 4cm; border: 2px dashed #94a3b8; text-align: center; display: flex; flex-direction: column; align-items: center; justify-content: center; font-size: 10px; font-weight: bold; }
            .photo-img { width: 100%; height: 100%; object-fit: cover; }
            .sign-box { text-align: center; }
            .stamp { text-align: center; margin-top: 15px; }
          </style>
        </head>
        <body>
          <table class="header-table">
            <tr>
              <td class="logo-cell">
                <div class="logo-placeholder">MA</div>
              </td>
              <td class="title-cell">
                <div class="main-title">MA BANU HASYIM JOMBANG</div>
                <div class="subtitle">NOMOR INDUK MADRASAH (NSM): 121235150042 • NPSN: 20584321</div>
                <div class="subtitle">Alamat: Jl. Kyai Mojo No. 17, Tembelang, Jombang, Jawa Timur • Website: mabanuhasyim.sch.id</div>
              </td>
            </tr>
          </table>

          <div class="title-doc">LEMBAR DATA INDUK PESERTA DIDIK (BUKU INDUK)</div>

          <table class="data-table">
            <tr>
              <td class="label-col">Nomor Induk Siswa (NIS)</td>
              <td class="value-col">${student.nis}</td>
            </tr>
            <tr>
              <td class="label-col">NISN</td>
              <td class="value-col">${student.nisn}</td>
            </tr>
            <tr>
              <td class="label-col">Nama Lengkap</td>
              <td class="value-col">${student.namaLengkap}</td>
            </tr>
            <tr>
              <td class="label-col">Nama Panggilan</td>
              <td class="value-col">${student.namaPanggilan}</td>
            </tr>
            <tr>
              <td class="label-col">Jenis Kelamin</td>
              <td class="value-col">${student.jenisKelamin}</td>
            </tr>
            <tr>
              <td class="label-col">Tempat / Tanggal Lahir</td>
              <td class="value-col">${student.tempatLahir}, ${student.tanggalLahir}</td>
            </tr>
            <tr>
              <td class="label-col">NIK</td>
              <td class="value-col">${student.nik}</td>
            </tr>
            <tr>
              <td class="label-col">Agama</td>
              <td class="value-col">${student.agama}</td>
            </tr>
            <tr>
              <td class="label-col">Alamat Rumah</td>
              <td class="value-col">${student.alamat.jalan}, RT/RW ${student.alamat.rtRw}, Kel. ${student.alamat.desaKelurahan}, Kec. ${student.alamat.kecamatan}, Kab. ${student.alamat.kabupatenKota}, Prov. ${student.alamat.provinsi}</td>
            </tr>
          </table>

          <div class="section-title">Data Orang Tua & Wali</div>
          <table class="data-table">
            <tr>
              <td class="label-col">Nama Ayah Kandung / NIK</td>
              <td class="value-col">${student.orangTua.ayah.nama} / ${student.orangTua.ayah.nik}</td>
            </tr>
            <tr>
              <td class="label-col">Pendidikan / Pekerjaan Ayah</td>
              <td class="value-col">${student.orangTua.ayah.pendidikan} / ${student.orangTua.ayah.pekerjaan}</td>
            </tr>
            <tr>
              <td class="label-col">Nama Ibu Kandung / NIK</td>
              <td class="value-col">${student.orangTua.ibu.nama} / ${student.orangTua.ibu.nik}</td>
            </tr>
            <tr>
              <td class="label-col">Pendidikan / Pekerjaan Ibu</td>
              <td class="value-col">${student.orangTua.ibu.pendidikan} / ${student.orangTua.ibu.pekerjaan}</td>
            </tr>
            <tr>
              <td class="label-col">Wali Siswa (Hubungan)</td>
              <td class="value-col">${student.wali ? `${student.wali.nama} (${student.wali.hubungan})` : "Tidak Ada"}</td>
            </tr>
          </table>

          <div class="section-title">Riwayat Pendidikan & Kelas Awal</div>
          <table class="data-table">
            <tr>
              <td class="label-col">Asal Sekolah (SMP/MTs)</td>
              <td class="value-col">${student.riwayatPendidikan.asalSekolah} (NPSN: ${student.riwayatPendidikan.npsnAsal || "-"})</td>
            </tr>
            <tr>
              <td class="label-col">Nomor Ijazah Asal</td>
              <td class="value-col">${student.riwayatPendidikan.noIjazah || "-"}</td>
            </tr>
            <tr>
              <td class="label-col">Kelas Awal Masuk</td>
              <td class="value-col">${student.riwayatPendidikan.kelasAwal}</td>
            </tr>
            <tr>
              <td class="label-col">Jurusan / Peminatan</td>
              <td class="value-col">${student.riwayatPendidikan.jurusanPeminatan}</td>
            </tr>
          </table>

          <div style="page-break-before: always;"></div>

          <div class="section-title">Transkrip Akademik Akhir (Kurikulum ${student.kurikulumType})</div>
          <table class="score-table">
            <thead>
              <tr>
                <th style="width: 10%">No</th>
                <th style="width: 60%">Mata Pelajaran</th>
                <th style="width: 30%">Nilai Akhir (Skala 100)</th>
              </tr>
            </thead>
            <tbody>
              ${student.kurikulumType === "Merdeka" 
                ? Object.entries(student.akademikMerdeka?.nilaiIntrakurikuler || {}).map(([sub, score], i) => `
                    <tr>
                      <td style="text-align: center;">${i+1}</td>
                      <td>${sub}</td>
                      <td style="text-align: center; font-weight: bold; ${score >= 75 ? 'color: #15803d;' : 'color: #dc2626;'}">${score}</td>
                    </tr>
                  `).join("")
                : Object.entries(student.akademikK13?.pengetahuanKi3 || {}).map(([sub, score], i) => `
                    <tr>
                      <td style="text-align: center;">${i+1}</td>
                      <td>${sub}</td>
                      <td style="text-align: center; font-weight: bold; ${score >= 75 ? 'color: #15803d;' : 'color: #dc2626;'}">${score}</td>
                    </tr>
                  `).join("")
              }
            </tbody>
          </table>

          <div class="flex-footer">
            <div class="photo-box">
              ${student.fotoUrl ? `<img src="${student.fotoUrl}" class="photo-img" />` : "Pas Foto<br>3x4"}
            </div>
            
            <div style="text-align: center;">
              <img src="${qrUrl}" style="width: 100px; height: 100px; border: 1px solid #ddd;" /><br>
              <span style="font-size: 10px; font-family: monospace;">QR Otentisitas</span>
            </div>

            <div class="sign-box">
              <p>Jombang, ${new Date().toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              <p style="margin-bottom: 70px;">Kepala Madrasah Aliyah Banu Hasyim</p>
              <p><strong>KH. Muhammad Hasyim, M.Pd.I</strong></p>
              <p style="font-size: 11px; color: #475569;">NIP. 197204122003121002</p>
            </div>
          </div>
        </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div id="student-detail-panel" className="bg-white rounded-3xl border border-emerald-800/10 shadow-sm overflow-hidden animate-fade-in">
      {/* Top action header */}
      <div className="bg-gray-50 border-b border-gray-100 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          id="detail-back-btn"
          onClick={onBack}
          className="flex items-center gap-1.5 text-gray-600 hover:text-emerald-850 text-xs font-semibold"
        >
          <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar
        </button>
        
        <div className="flex gap-2">
          <button
            id="detail-qrmodal-open"
            onClick={() => setShowQRModal(true)}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-xs font-bold rounded-xl active:scale-98 transition-all border border-emerald-600/10"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>QR Tag Siswa</span>
          </button>

          <button
            id="detail-print-btn"
            onClick={handlePrintBukuInduk}
            className="flex items-center gap-1.5 px-4 py-2 bg-emerald-800 hover:bg-emerald-950 text-white text-xs font-bold rounded-xl active:scale-98 transition-all shadow-sm"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Cetak Buku Induk (PDF)</span>
          </button>
        </div>
      </div>

      {/* Student dossier visual header */}
      <div className="bg-gradient-to-br from-emerald-550/10 via-amber-50/5 to-white p-6 border-b border-gray-100">
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="relative">
            <img 
              src={student.fotoUrl} 
              alt={student.namaLengkap} 
              referrerPolicy="no-referrer"
              className="w-24 h-32 rounded-2xl object-cover bg-gray-100 shadow-md border-4 border-white"
            />
            <span className="absolute -bottom-2 -right-2 bg-emerald-800 text-amber-300 border border-amber-300 font-bold text-[10px] py-0.5 px-2.5 rounded-full shadow-sm">
              {student.kelasSaatIni}
            </span>
          </div>

          <div className="flex-1 text-center md:text-left space-y-1">
            <h2 className="text-2xl font-serif font-bold text-green-950">{student.namaLengkap}</h2>
            <p className="text-xs text-gray-500 font-mono">
              NIS: <span className="font-semibold text-gray-800">{student.nis}</span> • NISN: <span className="font-semibold text-gray-800">{student.nisn}</span> • NIK: <span className="font-semibold text-gray-800">{student.nik}</span>
            </p>
            
            <div className="pt-2 flex flex-wrap justify-center md:justify-start gap-2 text-xs">
              <span className="bg-emerald-50 text-emerald-800 px-3 py-1 rounded-full font-medium">
                Peminatan: {student.riwayatPendidikan.jurusanPeminatan}
              </span>
              <span className="bg-purple-50 text-purple-800 px-3 py-1 rounded-full font-medium font-mono text-[11px]">
                Kurikulum {student.kurikulumType}
              </span>
              <span className="bg-amber-50 text-amber-800 px-3 py-1 rounded-full font-semibold">
                Status: {student.statusSiswa}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation tabs row */}
      <div className="flex border-b border-gray-100 overflow-x-auto bg-gray-50/40 font-serif">
        {[
          { key: "pribadi", label: "A. Pribadi", icon: UserIcon },
          { key: "alamat", label: "B. Alamat & Kontak", icon: FileText },
          { key: "keluarga", label: "C. Orang Tua & Wali", icon: Users },
          { key: "pendidikan", label: "D. Riwayat Pendidikan", icon: GraduationCap },
          { key: "akademik", label: "E. Data Akademik", icon: BookOpen },
          { key: "prestasi", label: "F. Prestasi & IPNU", icon: Award },
          { key: "berkas", label: "G. Dokumen Digital", icon: UploadCloud },
          { key: "rdm", label: "H. Nilai RDM Semester", icon: RefreshCw }
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.key;
          return (
            <button
              key={tab.key}
              id={`tab-nav-${tab.key}`}
              onClick={() => setActiveTab(tab.key)}
              className={`flex items-center gap-1.5 px-5 py-3.5 border-b-2 text-xs font-semibold whitespace-nowrap transition-all ${
                isActive
                  ? "border-emerald-700 text-emerald-800 bg-white"
                  : "border-transparent text-gray-500 hover:text-emerald-700 hover:bg-gray-50/50"
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Tab Panels Contents */}
      <div className="p-6">
        
        {/* Panel A: Pribadi */}
        {activeTab === "pribadi" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            {[
              { label: "Nama Lengkap", val: student.namaLengkap },
              { label: "Nama Panggilan", val: student.namaPanggilan },
              { label: "Nomor Induk Siswa (NIS)", val: student.nis, mono: true },
              { label: "NISN", val: student.nisn, mono: true },
              { label: "Nomor Induk Kependudukan (NIK)", val: student.nik, mono: true },
              { label: "Jenis Kelamin", val: student.jenisKelamin },
              { label: "Tempat, Tanggal Lahir", val: `${student.tempatLahir}, ${student.tanggalLahir}` },
              { label: "Agama", val: student.agama },
              { label: "Kewarganegaraan", val: student.kewaganegaraan },
              { label: "Anak Ke- / Jumlah Saudara", val: `Anak ke ${student.anakKe} dari ${student.jumlahSaudara} bersaudara` },
              { label: "Bahasa Sehari-hari", val: student.bahasaSehariHari },
              { label: "Golongan Darah", val: student.golonganDarah || "Belum Diketahui" },
              { label: "Hobi", val: student.hobi },
              { label: "Cita-cita", val: student.citaCita },
              { label: "Tinggi / Berat Badan", val: `${student.tinggiBadan} cm / ${student.beratBadan} kg` }
            ].map((item, id) => (
              <div key={id} className="flex justify-between py-2.5 border-b border-gray-100 text-xs">
                <span className="text-gray-500 font-medium">{item.label}</span>
                <span className={`font-semibold text-gray-950 ${item.mono ? "font-mono text-gray-800" : ""}`}>{item.val}</span>
              </div>
            ))}
          </div>
        )}

        {/* Panel B: Alamat */}
        {activeTab === "alamat" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
              {[
                { label: "Alamat Lengkap", val: student.alamat.jalan },
                { label: "RT / RW", val: student.alamat.rtRw },
                { label: "Desa / Kelurahan", val: student.alamat.desaKelurahan },
                { label: "Kecamatan", val: student.alamat.kecamatan },
                { label: "Kabupaten / Kota", val: student.alamat.kabupatenKota },
                { label: "Provinsi", val: student.alamat.provinsi },
                { label: "Kode Pos", val: student.alamat.kodePos, mono: true },
                { label: "Status Tempat Tinggal", val: student.alamat.statusTinggal },
                { label: "Jarak Rumah ke Sekolah", val: student.alamat.jarakSekolah },
                { label: "Koordinat Lokasi GPS", val: student.alamat.koordinat || "Tidak diisi", mono: true }
              ].map((item, id) => (
                <div key={id} className="flex justify-between py-2.5 border-b border-gray-100 text-xs">
                  <span className="text-gray-500 font-medium">{item.label}</span>
                  <span className={`font-semibold text-gray-950 ${item.mono ? "font-mono text-gray-800" : ""}`}>{item.val}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Panel C: Keluarga */}
        {activeTab === "keluarga" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              
              {/* Ayah */}
              <div className="bg-emerald-50/20 p-5 rounded-2xl border border-emerald-700/5">
                <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-widest mb-3 flex items-center gap-1.5 border-b border-emerald-600/10 pb-1.5">
                  ✦ Data Ayah Kandung
                </h4>
                <div className="space-y-3.5 text-xs">
                  {[
                    { label: "Nama Lengkap", val: student.orangTua.ayah.nama },
                    { label: "NIK Ayah", val: student.orangTua.ayah.nik, mono: true },
                    { label: "Tempat, Tanggal Lahir", val: `${student.orangTua.ayah.tempatLahir}, ${student.orangTua.ayah.tanggalLahir}` },
                    { label: "Pendidikan", val: student.orangTua.ayah.pendidikan },
                    { label: "Pekerjaan Utama", val: student.orangTua.ayah.pekerjaan },
                    { label: "Penghasilan Bulanan", val: student.orangTua.ayah.penghasilan },
                    { label: "Nomor HP / WA", val: student.orangTua.ayah.noHp, mono: true }
                  ].map((it, idx) => (
                    <div key={idx} className="flex justify-between border-b border-gray-100/70 pb-1">
                      <span className="text-gray-500">{it.label}</span>
                      <span className={`font-semibold text-gray-900 ${it.mono ? "font-mono" : ""}`}>{it.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Ibu */}
              <div className="bg-emerald-50/20 p-5 rounded-2xl border border-emerald-700/5">
                <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-widest mb-3 flex items-center gap-1.5 border-b border-emerald-600/10 pb-1.5">
                  ✦ Data Ibu Kandung
                </h4>
                <div className="space-y-3.5 text-xs">
                  {[
                    { label: "Nama Lengkap", val: student.orangTua.ibu.nama },
                    { label: "NIK Ibu", val: student.orangTua.ibu.nik, mono: true },
                    { label: "Tempat, Tanggal Lahir", val: `${student.orangTua.ibu.tempatLahir}, ${student.orangTua.ibu.tanggalLahir}` },
                    { label: "Pendidikan", val: student.orangTua.ibu.pendidikan },
                    { label: "Pekerjaan Utama", val: student.orangTua.ibu.pekerjaan },
                    { label: "Penghasilan Bulanan", val: student.orangTua.ibu.penghasilan },
                    { label: "Nomor HP / WA", val: student.orangTua.ibu.noHp, mono: true }
                  ].map((it, idx) => (
                    <div key={idx} className="flex justify-between border-b border-gray-100/70 pb-1">
                      <span className="text-gray-500">{it.label}</span>
                      <span className={`font-semibold text-gray-900 ${it.mono ? "font-mono" : ""}`}>{it.val}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Wali jika ada */}
            <div className="p-4 bg-amber-50/20 border border-amber-500/10 rounded-2xl text-xs">
              <h4 className="font-semibold text-amber-900 mb-2 uppercase text-[10px] tracking-wider">Metode Wali Alternatif</h4>
              {student.wali ? (
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  <p><strong>Nama Wali:</strong> {student.wali.nama}</p>
                  <p><strong>Hubungan Keluarga:</strong> {student.wali.hubungan}</p>
                  <p><strong>Hubungi No HP:</strong> <span className="font-mono font-medium">{student.wali.noHp}</span></p>
                </div>
              ) : (
                <p className="text-gray-500 italic">Siswa ini tidak menggunakan pendataan wali (langsung di bawah asuhan orang tua kandung).</p>
              )}
            </div>
          </div>
        )}

        {/* Panel D: Riwayat Pendidikan */}
        {activeTab === "pendidikan" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            {[
              { label: "Asal Sekolah (SMP/MTs)", val: student.riwayatPendidikan.asalSekolah },
              { label: "NPSN Sekolah Asal", val: student.riwayatPendidikan.npsnAsal || "Tidak terisi", mono: true },
              { label: "Nomor Ijazah Asal", val: student.riwayatPendidikan.noIjazah, mono: true },
              { label: "Nomor SKHUN Asal", val: student.riwayatPendidikan.noSkhun || "Tidak Berlaku", mono: true },
              { label: "Tahun Kelulusan Asal", val: student.riwayatPendidikan.tahunLulus, mono: true },
              { label: "Tanggal Masuk MA Banu Hasyim", val: student.riwayatPendidikan.tanggalMasuk, mono: true },
              { label: "Jalur Penerimaan Seleksi", val: student.riwayatPendidikan.jalurPenerimaan },
              { label: "Pilihan Jurusan / Peminatan", val: student.riwayatPendidikan.jurusanPeminatan },
              { label: "Kelas Awal Registrasi", val: student.riwayatPendidikan.kelasAwal },
              { label: "Tahun Pelajaran Mulai", val: student.riwayatPendidikan.tahunPelajaranMasuk, mono: true }
            ].map((item, id) => (
              <div key={id} className="flex justify-between py-2.5 border-b border-gray-100 text-xs">
                <span className="text-gray-500 font-medium">{item.label}</span>
                <span className={`font-semibold text-gray-950 ${item.mono ? "font-mono text-gray-800" : ""}`}>{item.val}</span>
              </div>
            ))}
          </div>
        )}

        {/* Panel E: Akademik */}
        {activeTab === "akademik" && (
          <div className="space-y-6">
            
            <div className="p-4 bg-emerald-50 text-emerald-800 rounded-2xl border border-emerald-600/10 flex flex-col md:flex-row md:items-center justify-between gap-3">
              <div>
                <span className="text-[10px] font-bold bg-emerald-700 text-white px-2 py-0.5 rounded uppercase font-mono mr-2">
                  {student.kurikulumType} ACTIVE
                </span>
                <span className="text-xs font-semibold">Tabel Nilai Intrakurikuler & Capaian Belajar</span>
              </div>
              
              {isAuthorizedToEditAcademic && (
                <span className="text-[10px] text-emerald-700 italic font-mono">
                  ✓ Anda adalah {currentUser.role} (Berwenang Mengubah Nilai)
                </span>
              )}
            </div>

            {/* List of Subjects */}
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 uppercase font-semibold text-[10px]">
                    <th className="p-3 w-12 text-center">No</th>
                    <th className="p-3">Mata Pelajaran Kemenag</th>
                    <th className="p-3 text-center w-36">Nilai Akhir</th>
                    <th className="p-3 hidden md:table-cell">Deskripsi Kompetensi / Capaian Pembelajaran</th>
                    {isAuthorizedToEditAcademic && <th className="p-3 text-center w-24">Aksi</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {/* Iterate depending on Kurikulum type */}
                  {student.kurikulumType === "Merdeka" ? (
                    Object.entries(student.akademikMerdeka?.nilaiIntrakurikuler || {}).map(([subject, score], i) => (
                      <tr key={subject} className="hover:bg-gray-50/50">
                        <td className="p-3 text-center text-gray-400 font-semibold">{i + 1}</td>
                        <td className="p-3 font-semibold text-gray-900">{subject}</td>
                        <td className="p-3 text-center">
                          {activeAcademicSubject === subject ? (
                            <input
                              type="number"
                              value={editSubjectScore}
                              min="0"
                              max="100"
                              onChange={(e) => setEditSubjectScore(parseInt(e.target.value) || 0)}
                              className="w-16 p-1 border rounded text-xs text-center font-bold"
                            />
                          ) : (
                            <span className={`font-mono text-sm font-bold ${score >= 75 ? "text-emerald-700" : "text-red-500"}`}>
                              {score}
                            </span>
                          )}
                        </td>
                        <td className="p-3 text-gray-500 hidden md:table-cell text-[11px] leading-relaxed">
                          {student.akademikMerdeka?.capaianPembelajaran[subject] || `Telah menuntaskan kriteria ketercapaian tujuan pembelajaran (KKTP) mata pelajaran ${subject} semester genap.`}
                        </td>
                        {isAuthorizedToEditAcademic && (
                          <td className="p-3 text-center">
                            {activeAcademicSubject === subject ? (
                              <button
                                onClick={() => handleUpdateScore(subject, editSubjectScore)}
                                className="px-2 py-1 bg-emerald-700 hover:bg-emerald-800 text-white text-[10px] font-bold rounded"
                              >
                                Simpan
                              </button>
                            ) : (
                              <button
                                onClick={() => {
                                  setActiveAcademicSubject(subject);
                                  setEditSubjectScore(score);
                                }}
                                className="px-2 py-1 hover:bg-emerald-50 text-emerald-800 text-[10px] font-semibold rounded"
                              >
                                Edit
                              </button>
                            )}
                          </td>
                        )}
                      </tr>
                    ))
                  ) : (
                    Object.entries(student.akademikK13?.pengetahuanKi3 || {}).map(([subject, score], i) => (
                      <tr key={subject} className="hover:bg-gray-50/50">
                        <td className="p-3 text-center text-gray-400 font-semibold">{i + 1}</td>
                        <td className="p-3 font-semibold text-gray-900">{subject}</td>
                        <td className="p-3 text-center">
                          {activeAcademicSubject === subject ? (
                            <input
                              type="number"
                              value={editSubjectScore}
                              min="0"
                              max="100"
                              onChange={(e) => setEditSubjectScore(parseInt(e.target.value) || 0)}
                              className="w-16 p-1 border rounded text-xs text-center font-bold"
                            />
                          ) : (
                            <span className={`font-mono text-sm font-bold ${score >= 75 ? "text-emerald-700" : "text-red-500"}`}>
                              {score}
                            </span>
                          )}
                        </td>
                        <td className="p-3 text-gray-500 hidden md:table-cell text-[11px] leading-relaxed">
                          Mencapai kompetensi dasar pengetahuan KI-3 dengan predikat baik.
                        </td>
                        {isAuthorizedToEditAcademic && (
                          <td className="p-3 text-center">
                            {activeAcademicSubject === subject ? (
                              <button
                                onClick={() => handleUpdateScore(subject, editSubjectScore)}
                                className="px-2 py-1 bg-emerald-700 hover:bg-emerald-800 text-white text-[10px] font-bold rounded"
                              >
                                Simpan
                              </button>
                            ) : (
                              <button
                                onClick={() => {
                                  setActiveAcademicSubject(subject);
                                  setEditSubjectScore(score);
                                }}
                                className="px-2 py-1 hover:bg-emerald-50 text-emerald-800 text-[10px] font-semibold rounded"
                              >
                                Edit
                              </button>
                            )}
                          </td>
                        )}
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Extra Curricular & Project P5 if Merdeka */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs text-gray-700">
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-150">
                <h5 className="font-semibold text-gray-900 mb-2 border-b border-gray-200 pb-1 flex items-center gap-1.5 font-serif uppercase tracking-wider text-[10px] text-emerald-800">
                  ⛺ Kegiatan Ekstrakurikuler
                </h5>
                <ul className="space-y-2">
                  {(student.kurikulumType === "Merdeka" ? student.akademikMerdeka : student.akademikK13)?.ekstrakurikuler.map((e, idx) => (
                    <li key={idx} className="bg-white p-2 rounded-lg border border-gray-100 flex justify-between items-start">
                      <div>
                        <strong className="text-gray-800 block text-xs">{e.nama}</strong>
                        <span className="text-[10px] text-gray-400 block">{e.keterangan}</span>
                      </div>
                      <span className="bg-emerald-50 text-emerald-850 px-2 py-0.5 rounded font-bold font-mono text-xs">{e.nilai}</span>
                    </li>
                  ))}
                  {((student.kurikulumType === "Merdeka" ? student.akademikMerdeka : student.akademikK13)?.ekstrakurikuler.length === 0) && (
                    <li className="text-gray-400 italic">Belum terdaftar di ekstrakurikuler mana pun.</li>
                  )}
                </ul>
              </div>

              {/* Attendance count */}
              <div className="p-4 bg-gray-50 rounded-2xl border border-gray-150 flex flex-col justify-between">
                <div>
                  <h5 className="font-semibold text-gray-900 mb-3 border-b border-gray-200 pb-1 flex items-center gap-1.5 font-serif uppercase tracking-wider text-[10px] text-emerald-800">
                    🕒 Rekapitulasi Kehadiran
                  </h5>
                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="bg-white p-2 border border-gray-100 rounded-xl">
                      <span className="text-[10px] text-gray-400 block mb-0.5">Sakit</span>
                      <span className="text-base font-bold font-mono text-gray-750">
                        {(student.kurikulumType === "Merdeka" ? student.akademikMerdeka : student.akademikK13)?.kehadiran.sakit || 0}
                      </span>
                    </div>
                    <div className="bg-white p-2 border border-gray-100 rounded-xl">
                      <span className="text-[10px] text-gray-400 block mb-0.5">Izin</span>
                      <span className="text-base font-bold font-mono text-gray-750">
                        {(student.kurikulumType === "Merdeka" ? student.akademikMerdeka : student.akademikK13)?.kehadiran.izin || 0}
                      </span>
                    </div>
                    <div className="bg-white p-2 border border-gray-100 rounded-xl">
                      <span className="text-[10px] text-gray-400 block mb-0.5">Alpa</span>
                      <span className="text-base font-bold font-mono text-red-500">
                        {(student.kurikulumType === "Merdeka" ? student.akademikMerdeka : student.akademikK13)?.kehadiran.tanpaKeterangan || 0}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 p-2 bg-emerald-50 text-[11px] text-emerald-800 rounded font-medium italic border border-emerald-100">
                  Catatan Guru: "{ (student.kurikulumType === "Merdeka" ? student.akademikMerdeka : student.akademikK13)?.catatanWaliKelas }"
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Panel F: Prestasi */}
        {activeTab === "prestasi" && (
          <div className="space-y-6">
            
            {/* Keaktifan Organisasi */}
            <div className="p-5 bg-gray-50 border border-gray-200 rounded-2xl">
              <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-widest mb-3.5 flex items-center gap-1">
                ✦ Keterlibatan Organisasi Non-Akademik
              </h4>
              <div className="grid grid-cols-2 md:grid-cols-5 gap-3 text-center">
                {[
                  { label: "OSIS", active: student.organisasi.osis },
                  { label: "Pramuka", active: student.organisasi.pramuka },
                  { label: "PMR Kemanusiaan", active: student.organisasi.pmr },
                  { label: "Paskibra", active: student.organisasi.paskibra },
                  { label: "IPNU / IPPNU", active: student.organisasi.ippnu }
                ].map((org, id) => (
                  <div key={id} className={`p-3 rounded-xl border ${org.active ? "bg-emerald-50 text-emerald-800 border-emerald-500/20 font-semibold" : "bg-white text-gray-450 border-gray-100"}`}>
                    <span className="text-xs block">{org.label}</span>
                    <span className="text-[10px] mt-1 inline-block uppercase text-semibold tracking-wider">
                      {org.active ? "✔ Aktif" : "✖ N/A"}
                    </span>
                  </div>
                ))}
              </div>
              {student.organisasi.lainnya && (
                <div className="mt-3.5 p-2.5 bg-white border border-gray-150 text-xs rounded text-gray-650">
                  <strong>Organisasi Lainnya / Ekstra Pesantren:</strong> {student.organisasi.lainnya}
                </div>
              )}
            </div>

            {/* Prestasi */}
            <div>
              <div className="flex justify-between items-center mb-3">
                <h4 className="text-xs font-bold text-gray-700 uppercase tracking-widest flex items-center gap-1">
                  ✦ Lembar Prestasi Berkelanjutan
                </h4>
                {currentUser.role !== UserRole.SISWA && (
                  <button
                    onClick={() => setShowAddPrestasi(!showAddPrestasi)}
                    className="flex items-center gap-1 px-3 py-1.5 bg-emerald-800 text-white rounded-lg text-[11px] font-semibold"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Catat Prestasi</span>
                  </button>
                )}
              </div>

              {showAddPrestasi && (
                <form onSubmit={handleAddPrestasi} className="bg-gray-50 border border-gray-200 rounded-2xl p-4 mb-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-end">
                  <div>
                    <label className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Nama Capaian / Lomba</label>
                    <input
                      type="text"
                      value={newPresNama}
                      onChange={(e) => setNewPresNama(e.target.value)}
                      placeholder="e.g. Pidato Bahasa Arab"
                      className="w-full p-2 bg-white border border-gray-200 rounded text-xs focus:ring-1 focus:ring-emerald-700 focus:outline-none"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Kategori</label>
                    <select
                      value={newPresJenis}
                      onChange={(e: any) => setNewPresJenis(e.target.value)}
                      className="w-full p-2 bg-white border border-gray-200 rounded text-xs focus:outline-none"
                    >
                      <option value="Akademik">Akademik/Sains</option>
                      <option value="Non Akademik">Non Akademik/Olahraga/Seni</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Tingkat</label>
                    <select
                      value={newPresTingkat}
                      onChange={(e: any) => setNewPresTingkat(e.target.value)}
                      className="w-full p-2 bg-white border border-gray-200 rounded text-xs"
                    >
                      <option value="Kecamatan">Kecamatan</option>
                      <option value="Kabupaten">Kabupaten</option>
                      <option value="Provinsi">Provinsi</option>
                      <option value="Nasional">Nasional</option>
                      <option value="Internasional">Internasional</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Tahun Lomba</label>
                    <input
                      type="text"
                      value={newPresTahun}
                      onChange={(e) => setNewPresTahun(e.target.value)}
                      placeholder="e.g. 2026"
                      className="w-full p-2 bg-white border border-gray-200 rounded text-xs"
                    />
                  </div>
                  <div className="flex gap-2">
                    <div className="flex-1">
                      <label className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Juara</label>
                      <input
                        type="text"
                        value={newPresJuara}
                        onChange={(e) => setNewPresJuara(e.target.value)}
                        placeholder="e.g. Juara 1"
                        className="w-full p-2 bg-white border border-gray-200 rounded text-xs"
                        required
                      />
                    </div>
                    <button
                      type="submit"
                      className="py-2.5 px-3 bg-emerald-800 text-white rounded text-xs font-semibold"
                    >
                      Simpan
                    </button>
                  </div>
                </form>
              )}

              <div className="bg-white border border-gray-150 rounded-2xl overflow-hidden shadow-xs">
                <table className="w-full text-xs text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 text-[10px] text-gray-500 uppercase font-semibold">
                      <th className="p-3">Kategori</th>
                      <th className="p-3">Nama Lomba / Pencapaian</th>
                      <th className="p-3 text-center">Tingkat</th>
                      <th className="p-3 text-center font-mono">Tahun</th>
                      <th className="p-3 text-center">Juara / Predikat</th>
                      {currentUser.role !== UserRole.SISWA && <th className="p-3 text-right">Aksi</th>}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {(student.prestasi || []).map((p) => (
                      <tr key={p.id} className="hover:bg-gray-50/50">
                        <td className="p-3">
                          <span className={`px-1.5 py-0.5 rounded text-[10px] font-semibold ${p.jenis === "Akademik" ? "bg-cyan-50 text-cyan-800" : "bg-amber-50 text-amber-800"}`}>
                            {p.jenis}
                          </span>
                        </td>
                        <td className="p-3 font-semibold text-gray-950">{p.namaLomba}</td>
                        <td className="p-3 text-center">{p.tingkat}</td>
                        <td className="p-3 text-center font-mono">{p.tahun}</td>
                        <td className="p-3 text-center text-emerald-800 font-bold">{p.juara}</td>
                        {currentUser.role !== UserRole.SISWA && (
                          <td className="p-3 text-right">
                            <button
                              onClick={() => handleDeletePrestasi(p.id, p.namaLomba)}
                              className="p-1 hover:bg-red-50 text-red-600 rounded"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        )}
                      </tr>
                    ))}
                    {(student.prestasi || []).length === 0 && (
                      <tr>
                        <td colSpan={6} className="p-6 text-center text-gray-400 italic">
                          Belum mencatatkan sertifikat prestasi.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>

          </div>
        )}

        {/* Panel G: Berkas */}
        {activeTab === "berkas" && (
          <div className="space-y-6">
            
            {/* Upload Document Form */}
            <div className="bg-[#fcfcf9] p-5 rounded-2xl border border-amber-200/40">
              <h4 className="text-xs font-bold text-amber-900 uppercase tracking-widest mb-3 flex items-center gap-1.5">
                <UploadCloud className="w-4 h-4 text-emerald-800" /> Unggah Dokumen Pendukung Baru (Format PDF / JPG / PNG)
              </h4>
              
              <form onSubmit={handleManualUpload} className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end">
                <div className="sm:col-span-2">
                  <label className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Klasifikasi Berkas</label>
                  <select
                    value={newDocName}
                    onChange={(e) => setNewDocName(e.target.value)}
                    className="w-full p-2.5 bg-white border border-gray-200 rounded-xl text-xs font-semibold focus:outline-none"
                  >
                    <option value="Akte Kelahiran">Akte Kelahiran</option>
                    <option value="Kartu Keluarga">Kartu Keluarga (KK)</option>
                    <option value="KTP Orang Tua">KTP Orang Tua</option>
                    <option value="KIP / PIP Kemenag">KIP / PIP Kemenag</option>
                    <option value="KKS / PKH Sosial">KKS / PKH Sosial</option>
                    <option value="Kartu BPJS Kesehatan">Kartu BPJS Kesehatan</option>
                    <option value="Ijazah SMP / MTs">Ijazah SMP / MTs</option>
                    <option value="Surat Keterangan Lulus (SKL)">Surat Keterangan Lulus (SKL)</option>
                    <option value="Sertifikat Piagam Lainnya">Sertifikat Piagam Lainnya</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] text-gray-500 font-bold uppercase block mb-1">Format File</label>
                  <select
                    value={newDocType}
                    onChange={(e) => setNewDocType(e.target.value as any)}
                    className="w-full p-2.5 bg-white border border-gray-200 rounded-xl text-xs focus:outline-none"
                  >
                    <option value="PDF">PDF (Dokumen)</option>
                    <option value="JPG">JPG (Gambar)</option>
                    <option value="PNG">PNG (Gambar Transparan)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isUploadingDoc}
                  className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-950 text-white font-bold rounded-xl text-xs transition-colors shadow-sm active:scale-98"
                >
                  {isUploadingDoc ? "Memproses..." : "Pasang Berkas"}
                </button>
              </form>
            </div>

            {/* List of Documents */}
            <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-xs">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-[10px] text-gray-500 uppercase font-semibold">
                    <th className="p-3 w-12 text-center">No</th>
                    <th className="p-3">Nama Klasifikasi Dokumen</th>
                    <th className="p-3 text-center">Tipe file</th>
                    <th className="p-3 text-center">Ukuran</th>
                    <th className="p-3 text-center">Tanggal Unggah</th>
                    <th className="p-3 text-right">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 font-medium">
                  {student.dokumen.map((doc, idx) => (
                    <tr key={doc.id} className="hover:bg-gray-50/50">
                      <td className="p-3 text-center text-gray-400">{idx + 1}</td>
                      <td className="p-3">
                        <span className="font-semibold text-gray-900 block">{doc.nama}</span>
                        <span className="text-[9px] text-emerald-700 italic flex items-center gap-1 mt-0.5">
                          <CheckCircle className="w-2.5 h-2.5" /> Terverifikasi Server
                        </span>
                      </td>
                      <td className="p-3 text-center">
                        <span className={`px-1.5 py-0.5 rounded font-bold text-[10px] ${doc.fileType === "PDF" ? "bg-red-100 text-red-800" : "bg-blue-100 text-blue-800"}`}>
                          {doc.fileType}
                        </span>
                      </td>
                      <td className="p-3 text-center text-gray-500 font-mono text-[11px]">{doc.fileSize}</td>
                      <td className="p-3 text-center text-gray-400 font-mono text-[11px]">{doc.uploadedAt}</td>
                      <td className="p-3 text-right">
                        <div className="flex justify-end gap-1.5">
                          <a
                            href={doc.url}
                            target="_blank"
                            rel="noreferrer"
                            className="px-2 py-1 hover:bg-emerald-50 text-emerald-800 font-semibold rounded text-[11px]"
                          >
                            Unduh
                          </a>
                          
                          {currentUser.role !== UserRole.SISWA && (
                            <button
                              onClick={() => handleDeleteDoc(doc.id, doc.nama)}
                              className="p-1 hover:bg-red-50 text-red-650 rounded"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                  {student.dokumen.length === 0 && (
                    <tr>
                      <td colSpan={6} className="p-6 text-center text-gray-450 italic">
                        Belum ada dokumen digital yang dilampirkan.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

          </div>
        )}

        {/* Panel H: RDM */}
        {activeTab === "rdm" && (
          <div className="animate-fade-in">
            <SemesterAcademicModule
              student={student}
              currentUser={currentUser}
              onUpdateStudent={onUpdateStudent}
              onAddLog={onAddLog}
            />
          </div>
        )}

      </div>

      {/* Dynamic QR Code Modal tag */}
      {showQRModal && (
        <div id="qr-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-sm w-full p-6 shadow-2xl border border-emerald-800/15 text-center relative overflow-hidden">
            {/* Emerald floral background */}
            <div className="absolute top-0 inset-x-0 h-2 bg-emerald-800"></div>

            <h3 className="text-base font-serif font-bold text-green-950 mt-2 mb-1 uppercase tracking-wider">
              QR Otentisitas Siswa
            </h3>
            <p className="text-[10px] text-gray-400 font-mono leading-none tracking-widest mb-4">MA BANU HASYIM JOMBANG</p>

            {/* Matrix grid render */}
            <div className="p-4 bg-emerald-50/30 inline-block rounded-2xl border border-emerald-800/10 mb-4 shadow-inner">
              <img 
                src={generateSimpleQRUrl(student.nis, student.namaLengkap)}
                alt="Simulated QR Tag"
                className="w-44 h-44 rounded-lg bg-white p-2 border"
              />
            </div>

            <div className="text-xs text-gray-600 space-y-1 inline-block text-left p-3.5 bg-gray-50 rounded-xl leading-relaxed max-w-xs mb-5">
              <p><strong>Nama:</strong> {student.namaLengkap}</p>
              <p><strong>NIS / Rombel:</strong> {student.nis} / {student.kelasSaatIni}</p>
              <p className="text-[11px] text-gray-400 italic">Pindai QR Code di atas dengan ponsel petugas untuk memverifikasi entri Buku Induk secara cepat.</p>
            </div>

            <button
              id="qr-close-btn"
              onClick={() => setShowQRModal(false)}
              className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-950 text-white font-bold rounded-xl text-xs transition-colors"
            >
              Selesai & Tutup
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
