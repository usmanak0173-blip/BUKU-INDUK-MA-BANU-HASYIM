/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Siswa, User, UserRole } from "../types";
import { Search, Filter, Plus, FileSpreadsheet, Eye, Trash2, Printer, Check, X, Sparkles, UploadCloud, RefreshCw, Database } from "lucide-react";
import { exportToExcel } from "../utils";

const simulatedEmisStudents: Siswa[] = [
  {
    id: "emis_1",
    nis: "24981",
    nisn: "0091230001",
    namaLengkap: "Ahmad Fauzan Lubis",
    namaPanggilan: "Fauzan",
    jenisKelamin: "Laki-laki",
    tempatLahir: "Jombang",
    tanggalLahir: "2009-10-12",
    nik: "3517011210090001",
    agama: "Islam",
    kewaganegaraan: "WNI",
    anakKe: 1,
    jumlahSaudara: 2,
    bahasaSehariHari: "Bahasa Indonesia",
    hobi: "Membaca",
    citaCita: "Insinyur Pertanian",
    golonganDarah: "O",
    tinggiBadan: 168,
    beratBadan: 54,
    fotoUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200",
    kelasSaatIni: "X-A",
    statusSiswa: "Aktif",
    alamat: {
      jalan: "Jl. Ponorogo No. 42",
      rtRw: "02/03",
      desaKelurahan: "Tembelang",
      kecamatan: "Tembelang",
      kabupatenKota: "Jombang",
      provinsi: "Jawa Timur",
      kodePos: "61482",
      koordinat: "",
      statusTinggal: "Bersama Orang Tua",
      jarakSekolah: "1-3 km"
    },
    orangTua: {
      ayah: { nama: "Supardi Lubis", nik: "3517012903720001", tempatLahir: "Jombang", tanggalLahir: "1972-03-29", pendidikan: "SLTA", pekerjaan: "Petani", penghasilan: "Rp 1.000.000 - Rp 2.000.000", noHp: "081234567001" },
      ibu: { nama: "Siti Rahma", nik: "3517014406750002", tempatLahir: "Jombang", tanggalLahir: "1975-06-04", pendidikan: "SLTA", pekerjaan: "Wiraswasta", penghasilan: "Rp 1.000.000 - Rp 2.000.000", noHp: "081234567002" }
    },
    riwayatPendidikan: {
      asalSekolah: "MTs Negeri 1 Jombang",
      npsnAsal: "20584213",
      noIjazah: "DN-05/MTs/12/0342",
      noSkhun: "",
      tahunLulus: "2025",
      tanggalMasuk: "2025-07-15",
      jalurPenerimaan: "Reguler",
      kelasAwal: "X-A",
      jurusanPeminatan: "Umum",
      tahunPelajaranMasuk: "2025/2026"
    },
    kurikulumType: "Merdeka",
    dokumen: [],
    prestasi: [],
    organisasi: { osis: false, pramuka: true, pmr: false, paskibra: false, ippnu: false, lainnya: "" },
    mutasi: { jenis: "Tidak Ada", noSurat: "", tanggal: "", alasan: "" }
  },
  {
    id: "emis_2",
    nis: "24982",
    nisn: "0091230002",
    namaLengkap: "Nur Lailatul Qadr",
    namaPanggilan: "Laila",
    jenisKelamin: "Perempuan",
    tempatLahir: "Kediri",
    tanggalLahir: "2009-05-02",
    nik: "3517010205090002",
    agama: "Islam",
    kewaganegaraan: "WNI",
    anakKe: 2,
    jumlahSaudara: 3,
    bahasaSehariHari: "Bahasa Indonesia",
    hobi: "Kaligrafi",
    citaCita: "Dosen Sastra",
    golonganDarah: "A",
    tinggiBadan: 156,
    beratBadan: 46,
    fotoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200",
    kelasSaatIni: "X-A",
    statusSiswa: "Aktif",
    alamat: {
      jalan: "Jl. Kyai Sahlan No. 12",
      rtRw: "04/01",
      desaKelurahan: "Tembelang",
      kecamatan: "Tembelang",
      kabupatenKota: "Jombang",
      provinsi: "Jawa Timur",
      kodePos: "61482",
      koordinat: "",
      statusTinggal: "Pondok",
      jarakSekolah: "< 1 km"
    },
    orangTua: {
      ayah: { nama: "HM. Zuber Efendi", nik: "3517021102690001", tempatLahir: "Kediri", tanggalLahir: "1969-02-11", pendidikan: "S1", pekerjaan: "PNS Kemenag", penghasilan: "Rp 4.000.000 - Rp 6.000.000", noHp: "081234567011" },
      ibu: { nama: "Hj. Ummu Kultsum", nik: "3517024808720002", tempatLahir: "Kediri", tanggalLahir: "1972-08-08", pendidikan: "SLTA", pekerjaan: "Guru TPQ", penghasilan: "Rp 1.000.000 - Rp 2.000.000", noHp: "081234567012" }
    },
    riwayatPendidikan: {
      asalSekolah: "SMP Khadijah Surabaya",
      npsnAsal: "20584711",
      noIjazah: "DN-05/SMP/12/1231",
      noSkhun: "",
      tahunLulus: "2025",
      tanggalMasuk: "2025-07-15",
      jalurPenerimaan: "Reguler",
      kelasAwal: "X-A",
      jurusanPeminatan: "Umum",
      tahunPelajaranMasuk: "2025/2026"
    },
    kurikulumType: "Merdeka",
    dokumen: [],
    prestasi: [],
    organisasi: { osis: true, pramuka: false, pmr: false, paskibra: false, ippnu: true, lainnya: "" },
    mutasi: { jenis: "Tidak Ada", noSurat: "", tanggal: "", alasan: "" }
  },
  {
    id: "emis_3",
    nis: "23091",
    nisn: "0081230003",
    namaLengkap: "Muhammad Thariq Al-Ghifari",
    namaPanggilan: "Thariq",
    jenisKelamin: "Laki-laki",
    tempatLahir: "Surabaya",
    tanggalLahir: "2008-11-11",
    nik: "3517021111080003",
    agama: "Islam",
    kewaganegaraan: "WNI",
    anakKe: 1,
    jumlahSaudara: 0,
    bahasaSehariHari: "Bahasa Indonesia",
    hobi: "Futsal",
    citaCita: "Insinyur IT",
    golonganDarah: "B",
    tinggiBadan: 172,
    beratBadan: 63,
    fotoUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=200",
    kelasSaatIni: "XI-MIPA",
    statusSiswa: "Aktif",
    alamat: {
      jalan: "Jl. Basuki Rahmat No. 100",
      rtRw: "02/09",
      desaKelurahan: "Mojokrapak",
      kecamatan: "Tembelang",
      kabupatenKota: "Jombang",
      provinsi: "Jawa Timur",
      kodePos: "61482",
      koordinat: "",
      statusTinggal: "Bersama Orang Tua",
      jarakSekolah: "> 5 km"
    },
    orangTua: {
      ayah: { nama: "Ir. Hendri Al-Ghifari", nik: "3517031405700001", tempatLahir: "Madiun", tanggalLahir: "1970-05-14", pendidikan: "S1", pekerjaan: "Swasta", penghasilan: "Rp 6.000.000 - Rp 10.000.000", noHp: "081234567021" },
      ibu: { nama: "dr. Linda Susanti", nik: "3517035109740002", tempatLahir: "Surabaya", tanggalLahir: "1974-09-11", pendidikan: "S1", pekerjaan: "Dokter Umum", penghasilan: "Rp 6.000.000 - Rp 10.000.000", noHp: "081234567022" }
    },
    riwayatPendidikan: {
      asalSekolah: "MTs Negeri 2 Jombang",
      npsnAsal: "20584214",
      noIjazah: "DN-05/MTs/12/0563",
      noSkhun: "",
      tahunLulus: "2024",
      tanggalMasuk: "2024-07-15",
      jalurPenerimaan: "Prestasi",
      kelasAwal: "X-A",
      jurusanPeminatan: "MIPA",
      tahunPelajaranMasuk: "2024/2025"
    },
    kurikulumType: "Merdeka",
    dokumen: [],
    prestasi: [],
    organisasi: { osis: true, pramuka: true, pmr: true, paskibra: false, ippnu: false, lainnya: "" },
    mutasi: { jenis: "Tidak Ada", noSurat: "", tanggal: "", alasan: "" }
  }
];

const simulatedExcelStudents: Siswa[] = [
  {
    id: "emis_xls_1",
    nis: "24984",
    nisn: "0091230004",
    namaLengkap: "Aulia Azzahra",
    namaPanggilan: "Aulia",
    jenisKelamin: "Perempuan",
    tempatLahir: "Jombang",
    tanggalLahir: "2009-08-11",
    nik: "3517011108090001",
    agama: "Islam",
    kewaganegaraan: "WNI",
    anakKe: 1,
    jumlahSaudara: 1,
    bahasaSehariHari: "Bahasa Indonesia",
    hobi: "Menulis",
    citaCita: "Sastrawan",
    golonganDarah: "AB",
    tinggiBadan: 158,
    beratBadan: 44,
    fotoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200",
    kelasSaatIni: "X-A",
    statusSiswa: "Aktif",
    alamat: {
      jalan: "Jl. Mojokerto No. 19",
      rtRw: "01/02",
      desaKelurahan: "Tembelang",
      kecamatan: "Tembelang",
      kabupatenKota: "Jombang",
      provinsi: "Jawa Timur",
      kodePos: "61482",
      koordinat: "",
      statusTinggal: "Bersama Orang Tua",
      jarakSekolah: "1-3 km"
    },
    orangTua: {
      ayah: { nama: "HM. Sholahuddin", nik: "3517012101680001", tempatLahir: "Jombang", tanggalLahir: "1968-01-21", pendidikan: "S1", pekerjaan: "Guru Madin", penghasilan: "Rp 1.000.000 - Rp 2.000.000", noHp: "081234567088" },
      ibu: { nama: "Siti Khotimah", nik: "3517014112710002", tempatLahir: "Jombang", tanggalLahir: "1971-12-01", pendidikan: "SLTA", pekerjaan: "IRT", penghasilan: "Tidak Berpenghasilan", noHp: "081234567089" }
    },
    riwayatPendidikan: {
      asalSekolah: "MTs Banu Hasyim Jombang",
      npsnAsal: "20584215",
      noIjazah: "DN-05/MTs/12/0912",
      noSkhun: "",
      tahunLulus: "2025",
      tanggalMasuk: "2025-07-15",
      jalurPenerimaan: "Reguler",
      kelasAwal: "X-A",
      jurusanPeminatan: "Umum",
      tahunPelajaranMasuk: "2025/2026"
    },
    kurikulumType: "Merdeka",
    dokumen: [],
    prestasi: [],
    organisasi: { osis: false, pramuka: true, pmr: false, paskibra: false, ippnu: true, lainnya: "" },
    mutasi: { jenis: "Tidak Ada", noSurat: "", tanggal: "", alasan: "" }
  },
  {
    id: "emis_xls_2",
    nis: "23094",
    nisn: "0081230005",
    namaLengkap: "Rizki Aditya",
    namaPanggilan: "Rizki",
    jenisKelamin: "Laki-laki",
    tempatLahir: "Jombang",
    tanggalLahir: "2008-03-12",
    nik: "3517011203080002",
    agama: "Islam",
    kewaganegaraan: "WNI",
    anakKe: 2,
    jumlahSaudara: 2,
    bahasaSehariHari: "Bahasa Indonesia",
    hobi: "Menggambar",
    citaCita: "Arsitek",
    golonganDarah: "B",
    tinggiBadan: 170,
    beratBadan: 58,
    fotoUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=200",
    kelasSaatIni: "XI-MIPA",
    statusSiswa: "Aktif",
    alamat: {
      jalan: "Jl. Wahid Hasyim No. 11",
      rtRw: "03/05",
      desaKelurahan: "Sari Mulya",
      kecamatan: "Jombang",
      kabupatenKota: "Jombang",
      provinsi: "Jawa Timur",
      kodePos: "61411",
      koordinat: "",
      statusTinggal: "Bersama Orang Tua",
      jarakSekolah: "1-3 km"
    },
    orangTua: {
      ayah: { nama: "Bambang Subiakto", nik: "3517011212720001", tempatLahir: "Jombang", tanggalLahir: "1972-12-12", pendidikan: "SLTA", pekerjaan: "Pedagang", penghasilan: "Rp 2.000.000 - Rp 4.000.000", noHp: "081234567098" },
      ibu: { nama: "Neneng Hasanah", nik: "3517015210740002", tempatLahir: "Bandung", tanggalLahir: "1974-10-12", pendidikan: "SLTA", pekerjaan: "IRT", penghasilan: "Tidak Berpenghasilan", noHp: "081234567099" }
    },
    riwayatPendidikan: {
      asalSekolah: "SMP Negeri 1 Jombang",
      npsnAsal: "20584100",
      noIjazah: "DN-05/SMP/12/0321",
      noSkhun: "",
      tahunLulus: "2024",
      tanggalMasuk: "2024-07-15",
      jalurPenerimaan: "Reguler",
      kelasAwal: "X-A",
      jurusanPeminatan: "MIPA",
      tahunPelajaranMasuk: "2024/2025"
    },
    kurikulumType: "Merdeka",
    dokumen: [],
    prestasi: [],
    organisasi: { osis: false, pramuka: true, pmr: false, paskibra: true, ippnu: false, lainnya: "" },
    mutasi: { jenis: "Tidak Ada", noSurat: "", tanggal: "", alasan: "" }
  }
];

interface StudentListProps {
  siswaList: Siswa[];
  currentUser: User;
  onBulkImport?: (newStudents: Siswa[]) => void;
  onAddStudentClick: () => void;
  onEditStudentClick: (student: Siswa) => void;
  onDeleteStudent: (id: string) => void;
  onViewStudent: (student: Siswa) => void;
}

export default function StudentList({
  siswaList,
  currentUser,
  onBulkImport,
  onAddStudentClick,
  onEditStudentClick,
  onDeleteStudent,
  onViewStudent
}: StudentListProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterClass, setFilterClass] = useState("semua");
  const [filterStatus, setFilterStatus] = useState("semua");
  const [filterCurriculum, setFilterCurriculum] = useState("semua");
  const [showPrintRekapModal, setShowPrintRekapModal] = useState(false);
  const [rekapClassCode, setRekapClassCode] = useState("XI-MIPA");

  // EMIS 4.0 Integration States
  const [showEmisModal, setShowEmisModal] = useState(false);
  const [emisTab, setEmisTab] = useState<"api" | "excel">("api");
  const [emisNsm, setEmisNsm] = useState("121235150042");
  const [emisToken, setEmisToken] = useState("emis_token_banuhasyim_prod");
  const [emisLoading, setEmisLoading] = useState(false);
  const [emisLogs, setEmisLogs] = useState<string[]>([]);
  const [emisFetchedStudents, setEmisFetchedStudents] = useState<Siswa[]>([]);
  const [excelPreviewStudents, setExcelPreviewStudents] = useState<Siswa[]>([]);
  const [bulkSuccessMsg, setBulkSuccessMsg] = useState("");

  // Get list of unique classes for filter list
  const classes = Array.from(new Set(siswaList.map((s) => s.kelasSaatIni))).filter(Boolean);

  // Apply filters
  const filteredSiswa = siswaList.filter((s) => {
    const matchesSearch =
      s.namaLengkap.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.nis.includes(searchQuery) ||
      s.nisn.includes(searchQuery) ||
      s.nik.includes(searchQuery);

    const matchesClass = filterClass === "semua" || s.kelasSaatIni === filterClass;
    const matchesStatus = filterStatus === "semua" || s.statusSiswa === filterStatus;
    const matchesCurriculum = filterCurriculum === "semua" || s.kurikulumType === filterCurriculum;

    return matchesSearch && matchesClass && matchesStatus && matchesCurriculum;
  });

  // Export spreadsheet with visual feedback
  const handleExportExcel = () => {
    exportToExcel(filteredSiswa, `${filterClass}_${filterStatus}`);
  };

  const executeBulkImportSync = (listToImport: Siswa[], source: 'api' | 'excel') => {
    if (onBulkImport) {
      onBulkImport(listToImport);
      setBulkSuccessMsg(`Sudah selesai mensinkronkan ${listToImport.length} data siswa dari portal EMIS Kemenag ke database Buku Induk siswa!`);
      
      if (source === 'api') {
        setEmisFetchedStudents([]);
      } else {
        setExcelPreviewStudents([]);
      }
      
      setTimeout(() => {
        setShowEmisModal(false);
        setBulkSuccessMsg("");
      }, 2500);
    }
  };

  // Simulated rekap layout printer trigger
  const handlePrintRekap = () => {
    const printWindow = window.open("", "_blank");
    if (!printWindow) {
      alert("Gagal membuka jendela cetak. Pastikan pop-up blocker dimatikan.");
      return;
    }

    const eligibleStudents = siswaList.filter((s) => s.kelasSaatIni === rekapClassCode && s.statusSiswa === "Aktif");

    const htmlContent = `
      <html>
        <head>
          <title>Rekapitulasi Kelas ${rekapClassCode} - MA Banu Hasyim</title>
          <style>
            body { font-family: 'Times New Roman', serif; padding: 30px; color: #333; }
            .header { text-align: center; border-bottom: 3px double #166534; padding-bottom: 10px; margin-bottom: 20px; }
            .school-title { font-size: 20px; font-weight: bold; color: #166534; margin: 0; }
            .subtitle { font-size: 12px; margin: 5px 0; }
            table { width: 100%; border-collapse: collapse; margin-top: 20px; font-size: 12px; }
            th, td { border: 1px solid #777; padding: 8px; text-align: left; }
            th { background-color: #f2f7f4; color: #166534; }
            .signature-box { margin-top: 50px; display: flex; justify-content: space-between; font-size: 13px; }
            .footer-line { margin-top: 100px; text-align: center; font-size: 10px; color: #888; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1 class="school-title">MA BANU HASYIM</h1>
            <div class="subtitle">NSM: 121235150042 | NPSN: 20584321</div>
            <div class="subtitle">Alamat: Jl. Kyai Mojo No. 17, Tembelang, Jombang, Jawa Timur</div>
            <h2 style="font-size: 15px; margin: 15px 0 0 0; text-transform: uppercase;">REKAPITULASI DATA INDUK SISWA AKTIF - KELAS ${rekapClassCode}</h2>
          </div>

          <table>
            <thead>
              <tr>
                <th style="width: 5%">No</th>
                <th style="width: 12%">NIS / NISN</th>
                <th style="width: 25%">Nama Lengkap</th>
                <th style="width: 10%">L/P</th>
                <th style="width: 20%">Tempat, Tgl Lahir</th>
                <th style="width: 15%">Agama</th>
                <th style="width: 13%">Kurikulum</th>
              </tr>
            </thead>
            <tbody>
              ${eligibleStudents.length > 0 
                ? eligibleStudents.map((s, index) => `
                    <tr>
                      <td style="text-align: center;">${index + 1}</td>
                      <td>${s.nis} / ${s.nisn}</td>
                      <td><strong>${s.namaLengkap}</strong></td>
                      <td>${s.jenisKelamin}</td>
                      <td>${s.tempatLahir}, ${s.tanggalLahir}</td>
                      <td>${s.agama}</td>
                      <td>${s.kurikulumType}</td>
                    </tr>
                  `).join("")
                : `<tr><td colspan="7" style="text-align: center; font-style: italic;">Tidak ada siswa aktif di kelas ini.</td></tr>`
              }
            </tbody>
          </table>

          <div class="signature-box">
            <div>
              <p>Mengetahui,</p>
              <p style="margin-bottom: 60px;">Kepala Madrasah</p>
              <p><strong>KH. Muhammad Hasyim, M.Pd.I</strong></p>
            </div>
            <div>
              <p>Jombang, ${new Date().toLocaleDateString("id-ID", { day: 'numeric', month: 'long', year: 'numeric' })}</p>
              <p style="margin-bottom: 60px;">Wali Kelas / Operator</p>
              <p><strong>Ustadz / Ustadzah</strong></p>
            </div>
          </div>
          
          <div class="footer-line">Dicetak otomatis dari Sistem Buku Induk Digital (Si-BID) MA Banu Hasyim</div>
        </body>
      </html>
    `;

    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.print();
  };

  return (
    <div id="student-list-container" className="space-y-4">
      {/* Search & Action Bar */}
      <div className="bg-white rounded-2xl p-4 border border-emerald-800/10 shadow-sm space-y-4">
        
        {/* Buttons actions */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-base font-serif font-bold text-green-950 flex items-center gap-1.5">
            <Filter className="w-4 h-4 text-emerald-800" /> Database Buku Induk Siswa
          </h3>
          
          <div className="flex flex-wrap items-center gap-2">
            <button
              id="list-rekap-modal-btn"
              onClick={() => setShowPrintRekapModal(true)}
              className="flex items-center gap-1.5 px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-xl active:scale-98 transition-all"
            >
              <Printer className="w-3.5 h-3.5 text-gray-500" />
              <span>Cetak Rekap Kelas</span>
            </button>
            
            <button
              id="list-export-excel-btn"
              onClick={handleExportExcel}
              className="flex items-center gap-1.5 px-3 py-2 bg-emerald-50 text-emerald-800 hover:bg-emerald-100 text-xs font-semibold rounded-xl active:scale-98 transition-all border border-emerald-600/10"
            >
              <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-700" />
              <span>Ekspor Excel (CSV)</span>
            </button>

            {currentUser.role === UserRole.OPERATOR && (
              <>
                <button
                  id="list-emis-modal-btn"
                  onClick={() => {
                    setShowEmisModal(true);
                    setBulkSuccessMsg("");
                  }}
                  className="flex items-center gap-1.5 px-3 py-2 bg-[#fffbeb] text-amber-900 border border-amber-302 hover:bg-amber-100 text-xs font-bold rounded-xl active:scale-98 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>Integrasi EMIS 4.0</span>
                </button>

                <button
                  id="list-add-student-btn"
                  onClick={onAddStudentClick}
                  className="flex items-center gap-1 px-4 py-2 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-xl active:scale-98 transition-all shadow-sm"
                >
                  <Plus className="w-4 h-4" />
                  <span>Registrasi Siswa</span>
                </button>
              </>
            )}
          </div>
        </div>

        {/* Inputs row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
          {/* Searching input */}
          <div className="relative">
            <Search className="absolute left-3 top-3.5 w-4 h-4 text-gray-400" />
            <input
              id="list-search-siswa-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari Nama, NIS, NISN, NIK..."
              className="w-full pl-9 pr-3 py-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-emerald-600 focus:outline-none transition-all placeholder-gray-400"
            />
          </div>

          {/* Filtering Class */}
          <div className="flex items-center gap-1.5 p-1 bg-gray-50 border border-gray-200 rounded-xl">
            <span className="text-[10px] text-gray-400 font-semibold px-2 uppercase">Rombel</span>
            <select
              id="list-filter-class-dropdown"
              value={filterClass}
              onChange={(e) => setFilterClass(e.target.value)}
              className="flex-1 bg-transparent border-none text-xs focus:outline-none focus:ring-0 p-1 text-gray-700 font-semibold"
            >
              <option value="semua">Semua Rombel</option>
              {classes.map((cls) => (
                <option key={cls} value={cls}>{cls}</option>
              ))}
            </select>
          </div>

          {/* Filtering Status */}
          <div className="flex items-center gap-1.5 p-1 bg-gray-50 border border-gray-200 rounded-xl">
            <span className="text-[10px] text-gray-400 font-semibold px-2 uppercase">Status</span>
            <select
              id="list-filter-status-dropdown"
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="flex-1 bg-transparent border-none text-xs focus:outline-none focus:ring-0 p-1 text-gray-700 font-semibold"
            >
              <option value="semua">Semua Status</option>
              <option value="Aktif">Aktif</option>
              <option value="Mutasi">Mutasi</option>
              <option value="Alumni">Alumni</option>
              <option value="Keluar">Keluar</option>
            </select>
          </div>

          {/* Filtering Kurikulum */}
          <div className="flex items-center gap-1.5 p-1 bg-gray-50 border border-gray-200 rounded-xl">
            <span className="text-[10px] text-gray-400 font-semibold px-2 uppercase">Kurikulum</span>
            <select
              id="list-filter-curriculum-dropdown"
              value={filterCurriculum}
              onChange={(e) => setFilterCurriculum(e.target.value)}
              className="flex-1 bg-transparent border-none text-xs focus:outline-none focus:ring-0 p-1 text-gray-700 font-semibold"
            >
              <option value="semua">Semua Jenis</option>
              <option value="Merdeka">Kurikulum Merdeka</option>
              <option value="K13">Kurikulum 2013</option>
            </select>
          </div>
        </div>

      </div>

      {/* Main Students Table */}
      <div className="bg-white rounded-2xl border border-emerald-800/10 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-emerald-800 text-white text-[11px] font-semibold uppercase tracking-wider">
                <th className="py-4 px-4 text-center w-[50px]">No</th>
                <th className="py-4 px-4 min-w-[200px]">Nama Lengkap / NISN</th>
                <th className="py-4 px-4">Rombel Kelas</th>
                <th className="py-4 px-4">Identitas Pribadi</th>
                <th className="py-4 px-4">Kurikulum</th>
                <th className="py-4 px-4 text-center">Status</th>
                <th className="py-4 px-4 text-right w-[150px]">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 text-xs">
              {filteredSiswa.map((s, idx) => {
                let statusColor = "bg-green-100 text-green-800";
                if (s.statusSiswa === "Mutasi") statusColor = "bg-blue-100 text-blue-800";
                if (s.statusSiswa === "Alumni") statusColor = "bg-amber-100 text-amber-800";
                if (s.statusSiswa === "Keluar") statusColor = "bg-red-100 text-red-800";

                return (
                  <tr key={s.id} className="hover:bg-emerald-50/20 transition-colors">
                    <td className="py-3 px-4 text-center font-semibold text-gray-400">{idx + 1}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-3">
                        <img 
                          src={s.fotoUrl} 
                          alt={s.namaLengkap} 
                          referrerPolicy="no-referrer"
                          className="w-9 h-9 rounded-full object-cover bg-gray-150 border border-emerald-100 shadow-sm"
                        />
                        <div>
                          <p onClick={() => onViewStudent(s)} className="font-semibold text-gray-900 hover:text-emerald-800 cursor-pointer text-sm">
                            {s.namaLengkap}
                          </p>
                          <p className="text-[10px] text-gray-500 font-mono mt-0.5">
                            NIS: <span className="font-semibold">{s.nis}</span> • NISN: <span className="font-semibold">{s.nisn}</span>
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 font-semibold text-emerald-840">
                      {s.kelasSaatIni}
                    </td>
                    <td className="py-3 px-4 text-gray-600">
                      <span className="block font-medium">{s.jenisKelamin}</span>
                      <span className="block text-[10px] mt-0.5 text-gray-400 italic">Lahir: {s.tempatLahir}, {s.tanggalLahir}</span>
                    </td>
                    <td className="py-3 px-4 font-mono">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-semibold ${s.kurikulumType === "Merdeka" ? "bg-purple-100 text-purple-800" : "bg-teal-100 text-teal-800"}`}>
                        {s.kurikulumType}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${statusColor}`}>
                        {s.statusSiswa}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        <button
                          id={`list-view-${s.nis}`}
                          onClick={() => onViewStudent(s)}
                          title="Lihat Buku Induk"
                          className="p-1.5 hover:bg-emerald-100 text-emerald-800 rounded-lg transition-colors flex items-center gap-1 text-[11px] font-semibold"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Dossier</span>
                        </button>
                        
                        {currentUser.role === UserRole.OPERATOR && (
                          <>
                            <button
                              id={`list-edit-${s.nis}`}
                              onClick={() => onEditStudentClick(s)}
                              title="Ubah Data"
                              className="p-1.5 hover:bg-gray-100 text-gray-600 rounded-lg transition-colors text-[11px] font-medium"
                            >
                              Edit
                            </button>
                            
                            <button
                              id={`list-delete-${s.nis}`}
                              onClick={() => {
                                if (window.confirm(`Apakah Anda yakin ingin menghapus data induk ${s.namaLengkap} dari sistem digital? Tindakan ini tidak dapat dibatalkan.`)) {
                                  onDeleteStudent(s.id);
                                }
                              }}
                              title="Hapus Data"
                              className="p-1.5 hover:bg-red-50 text-red-600 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredSiswa.length === 0 && (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-gray-400 italic">
                    Tidak ditemukan siswa yang cocok dengan kriteria pencarian Anda.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Class Ledger Custom Printing Modal overlay */}
      {showPrintRekapModal && (
        <div id="rekap-print-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-2xl border border-emerald-800/20">
            <h3 className="text-base font-serif font-bold text-green-950 mb-3 uppercase tracking-wider flex items-center gap-2">
              <Printer className="w-5 h-5 text-emerald-800" /> Cetak Rekapitulasi Rombel
            </h3>
            
            <p className="text-xs text-gray-650 leading-relaxed mb-4">
              Pilih kelas/rombel untuk mencetak lembar rekapitulasi data induk secara fisik yang sesuai format Kemenag.
            </p>

            <div className="space-y-3.5 mb-5">
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Rombel Kelas</label>
                <select
                  id="rekap-class-selector"
                  value={rekapClassCode}
                  onChange={(e) => setRekapClassCode(e.target.value)}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-emerald-600 focus:outline-none font-semibold text-gray-700"
                >
                  {classes.map((cls) => (
                    <option key={cls} value={cls}>{cls}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                id="btn-rekap-close"
                onClick={() => setShowPrintRekapModal(false)}
                className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl text-xs transition-colors"
              >
                Kembali
              </button>
              
              <button
                id="btn-rekap-execute"
                onClick={() => {
                  setShowPrintRekapModal(false);
                  handlePrintRekap();
                }}
                className="flex-1 py-2 bg-emerald-800 hover:bg-emerald-950 text-white font-bold rounded-xl text-xs transition-colors shadow-sm flex items-center justify-center gap-1"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Cetak Lembar</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* EMIS 4.0 Integration Modal Dialogue */}
      {showEmisModal && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col overflow-hidden shadow-2xl border border-emerald-800/10 animate-scale-up">
            
            {/* Header branding */}
            <div className="bg-emerald-950 p-5/6 p-6 text-white flex justify-between items-start">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="bg-amber-450 text-emerald-950 text-[9px] font-bold tracking-widest px-2 py-0.5 rounded uppercase">SIMULASI API</span>
                  <span className="text-emerald-300 text-xs font-mono">Gateway EMIS 4.0 Kemenag Active</span>
                </div>
                <h3 className="text-lg font-serif font-bold tracking-wide text-white">
                  Dashboard Integrasi & Sinkronisasi EMIS 4.0
                </h3>
                <p className="text-xs text-emerald-100/70 mt-1 max-w-xl">
                  Hubungkan database Buku Induk Digital MA Banu Hasyim langsung dengan pangkalan data Pendidikan Islam (Pendis) Kementerian Agama RI.
                </p>
              </div>
              <button 
                onClick={() => setShowEmisModal(false)}
                className="p-1.5 hover:bg-white/10 rounded-full text-emerald-200 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 overflow-y-auto flex-1 space-y-5">
              
              {bulkSuccessMsg && (
                <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-center gap-3 animate-pulse">
                  <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-850 text-lg">✓</div>
                  <div>
                    <h4 className="text-xs font-bold text-emerald-900">Sinkronisasi Selesai Sukses!</h4>
                    <p className="text-[11px] text-emerald-700">{bulkSuccessMsg}</p>
                  </div>
                </div>
              )}

              {/* Tabs selectors */}
              <div className="flex border-b border-gray-100 text-xs font-bold text-gray-500">
                <button
                  onClick={() => setEmisTab("api")}
                  className={`pb-3 px-4 flex items-center gap-1.5 border-b-2 transition-all ${emisTab === "api" ? "border-emerald-800 text-emerald-800" : "border-transparent hover:text-emerald-750"}`}
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${emisLoading ? "animate-spin text-emerald-650" : ""}`} />
                  Tarik Langsung (Web Service API)
                </button>
                <button
                  onClick={() => setEmisTab("excel")}
                  className={`pb-3 px-4 flex items-center gap-1.5 border-b-2 transition-all ${emisTab === "excel" ? "border-emerald-800 text-emerald-800" : "border-transparent hover:text-emerald-750"}`}
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  Unggah Dokumen EMIS Excel/CSV
                </button>
              </div>

              {/* Tab Content A: API Direct Sync */}
              {emisTab === "api" && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold text-gray-550 uppercase mb-1">Nomor Statistik Madrasah (NSM)</label>
                      <input
                        type="text"
                        value={emisNsm}
                        onChange={(e) => setEmisNsm(e.target.value)}
                        className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-mono font-bold"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-gray-550 uppercase mb-1">Kemenag API Access Token</label>
                      <input
                        type="password"
                        value={emisToken}
                        onChange={(e) => setEmisToken(e.target.value)}
                        className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-mono font-bold"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={() => {
                        setEmisLoading(true);
                        setEmisFetchedStudents([]);
                        setEmisLogs([]);
                        
                        const messages = [
                          "Menghubungkan ke API Master EMIS Kemenag...",
                          "Berhasil otentikasi kredensial Token Madrasah NSM: " + emisNsm,
                          "Mengambil rombel data siswa terdaftar aktif TA 2025/2026...",
                          "Melakukan rekonsiliasi database Buku Induk...",
                          "Skema biodata EMIS 4.0 berhasil diunduh secara komplit!"
                        ];
                        
                        messages.forEach((msg, idx) => {
                          setTimeout(() => {
                            setEmisLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
                            if (idx === messages.length - 1) {
                              setEmisFetchedStudents(simulatedEmisStudents);
                              setEmisLoading(false);
                            }
                          }, (idx + 1) * 750);
                        });
                      }}
                      disabled={emisLoading}
                      className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900 disabled:bg-gray-400 text-white text-xs font-bold rounded-xl active:scale-98 transition-all shadow-sm flex items-center gap-1.5"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${emisLoading ? "animate-spin" : ""}`} />
                      <span>{emisLoading ? "Menarik Data..." : "Mulai Tarik Data EMIS"}</span>
                    </button>
                  </div>

                  {/* Log terminal */}
                  {(emisLoading || emisLogs.length > 0) && (
                    <div className="space-y-1.5">
                      <span className="block text-[10px] font-bold text-gray-500 uppercase">Live Console Sinkronisasi</span>
                      <div className="bg-slate-950 p-4 rounded-xl font-mono text-[10px] text-emerald-400 min-h-28 max-h-48 overflow-y-auto space-y-1 shadow-inner border border-slate-900 leading-relaxed select-text">
                        {emisLogs.map((log, i) => (
                          <div key={i}>{log}</div>
                        ))}
                        {emisLoading && <div className="animate-pulse inline-block text-white">▋ Mengunduh data siswa aktif...</div>}
                      </div>
                    </div>
                  )}

                  {/* Fetched list table preview */}
                  {emisFetchedStudents.length > 0 && (
                    <div className="space-y-3.5 pt-2 animate-fade-in">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-emerald-950 flex items-center gap-1.5">
                          <Database className="w-4 h-4 text-amber-500" /> Hasil Unduhan EMIS (Ditemukan {emisFetchedStudents.length} Santri)
                        </span>
                        <button
                          onClick={() => executeBulkImportSync(emisFetchedStudents, 'api')}
                          className="px-3.5 py-1.5 bg-amber-400 hover:bg-amber-500 text-emerald-950 text-xs font-bold rounded-xl transition-all shadow-sm flex items-center gap-1 text-slate-900"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Simpan Seluruh ke Buku Induk Digital</span>
                        </button>
                      </div>

                      <div className="border border-gray-150 rounded-2xl overflow-hidden shadow-sm">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-150">
                            <tr>
                              <th className="p-3">Nama Santri</th>
                              <th className="p-3">NIS / NISN</th>
                              <th className="p-3">Jenis Kelamin</th>
                              <th className="p-3">Rombel Kelas</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100 text-gray-700 bg-white">
                            {emisFetchedStudents.map((std) => (
                              <tr key={std.id} className="hover:bg-gray-50 transition-colors">
                                <td className="p-3">
                                  <div className="font-semibold text-gray-900">{std.namaLengkap}</div>
                                  <div className="text-[10px] text-gray-500">NIK: {std.nik}</div>
                                </td>
                                <td className="p-3 font-mono text-gray-600">
                                  <div>NIS: {std.nis}</div>
                                  <div>NISN: {std.nisn}</div>
                                </td>
                                <td className="p-3">{std.jenisKelamin}</td>
                                <td className="p-3">
                                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-800 rounded font-bold text-[10px]">{std.kelasSaatIni}</span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                </div>
              )}

              {/* Tab Content B: Excel / CSV Upload */}
              {emisTab === "excel" && (
                <div className="space-y-4">
                  
                  <div className="bg-gray-50 border border-gray-150 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div>
                      <h4 className="text-xs font-bold text-gray-950 flex items-center gap-1">
                        <FileSpreadsheet className="w-4 h-4 text-emerald-800" /> Unduh Dokumen Template EMIS 4.0
                      </h4>
                      <p className="text-[11px] text-gray-500 mt-0.5">Format file yang siap diunggah memiliki kolom biodata standar Kemenag.</p>
                    </div>
                    <button
                      onClick={() => {
                        const headers = "No,NISN,NIS,Nama_Lengkap,Jenis_Kelamin,Tempat_Lahir,Tanggal_Lahir,NIK,Nama_Ayah,Nama_Ibu,Kelas_Rombel,Kurikulum\n";
                        const row1 = "1,0091230004,24984,Aulia Azzahra,Perempuan,Jombang,2009-08-11,3517011108090001,HM. Sholahuddin,Siti Khotimah,X-A,Merdeka\n";
                        const row2 = "2,0081230005,23094,Rizki Aditya,Laki-laki,Jombang,2008-03-12,3517011203080002,Bambang Subiakto,Neneng Hasanah,XI-MIPA,Merdeka\n";
                        
                        const blob = new Blob([headers + row1 + row2], { type: "text/csv;charset=utf-8;" });
                        const url = URL.createObjectURL(blob);
                        const link = document.createElement("a");
                        link.setAttribute("href", url);
                        link.setAttribute("download", `Template_EMIS40_Siswa_MABanuHasyim.csv`);
                        link.style.visibility = 'hidden';
                        document.body.appendChild(link);
                        link.click();
                        document.body.removeChild(link);
                      }}
                      className="px-3.5 py-2 bg-white border border-gray-250 hover:bg-gray-100 text-gray-700 text-xs font-bold rounded-xl active:scale-98 transition-all shadow-sm flex items-center gap-1 shrink-0"
                    >
                      <FileSpreadsheet className="w-3.5 h-3.5" />
                      Download Format CSV
                    </button>
                  </div>

                  {/* Drag drop box */}
                  <div className="border-2 border-dashed border-gray-250 hover:border-emerald-700/50 bg-gray-50/50 hover:bg-emerald-50/10 p-6 rounded-2xl flex flex-col items-center justify-center text-center transition-all cursor-pointer relative group">
                    <input 
                      type="file" 
                      accept=".csv,.txt"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (!file) return;
                        
                        const reader = new FileReader();
                        reader.onload = (evt) => {
                          const text = evt.target?.result as string;
                          if (!text) return;
                          
                          try {
                            const lines = text.split("\n");
                            const parsed: Siswa[] = [];
                            
                            for (let i = 1; i < lines.length; i++) {
                              const line = lines[i].trim();
                              if (!line) continue;
                              
                              const parts = line.split(",");
                              if (parts.length >= 8) {
                                const nisn = parts[1];
                                const nis = parts[2];
                                const nama = parts[3];
                                const jk = parts[4] as "Laki-laki" | "Perempuan" || "Laki-laki";
                                const tempatLahir = parts[5];
                                const tanggalLahir = parts[6];
                                const nik = parts[7];
                                const ayahNama = parts[8] || "Nama Ayah";
                                const ibuNama = parts[9] || "Nama Ibu";
                                const rombel = parts[10] || "XI-MIPA";
                                const kurikulum = parts[11] as "K13" | "Merdeka" || "Merdeka";
                                
                                parsed.push({
                                  id: `uploaded_${Date.now()}_${i}`,
                                  nis,
                                  nisn,
                                  namaLengkap: nama,
                                  namaPanggilan: nama.split(" ")[0] || nama,
                                  jenisKelamin: jk,
                                  tempatLahir,
                                  tanggalLahir,
                                  nik,
                                  agama: "Islam",
                                  kewaganegaraan: "WNI",
                                  anakKe: 1,
                                  jumlahSaudara: 2,
                                  bahasaSehariHari: "Bahasa Indonesia",
                                  hobi: "Membaca",
                                  citaCita: "Insinyur",
                                  golonganDarah: "O",
                                  tinggiBadan: 165,
                                  beratBadan: 55,
                                  fotoUrl: jk === "Laki-laki" 
                                    ? "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200"
                                    : "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200",
                                  kelasSaatIni: rombel,
                                  statusSiswa: "Aktif",
                                  alamat: {
                                    jalan: "Jl. Diponegoro No. 1",
                                    rtRw: "01/01",
                                    desaKelurahan: "Tembelang",
                                    kecamatan: "Tembelang",
                                    kabupatenKota: "Jombang",
                                    provinsi: "Jawa Timur",
                                    kodePos: "61482",
                                    koordinat: "",
                                    statusTinggal: "Bersama Orang Tua",
                                    jarakSekolah: "1-3 km"
                                  },
                                  orangTua: {
                                    ayah: { nama: ayahNama, nik: "", tempatLahir: "", tanggalLahir: "", pendidikan: "SLTA", pekerjaan: "Pedagang", penghasilan: "Rp 2.000.000", noHp: "" },
                                    ibu: { nama: ibuNama, nik: "", tempatLahir: "", tanggalLahir: "", pendidikan: "SLTA", pekerjaan: "IRT", penghasilan: "Tidak Berpenghasilan", noHp: "" }
                                  },
                                  riwayatPendidikan: {
                                    asalSekolah: "Madrasah Tsanawiyah",
                                    npsnAsal: "",
                                    noIjazah: "",
                                    noSkhun: "",
                                    tahunLulus: "2025",
                                    tanggalMasuk: "2025-07-15",
                                    jalurPenerimaan: "Reguler",
                                    kelasAwal: rombel,
                                    jurusanPeminatan: "Umum",
                                    tahunPelajaranMasuk: "2025/2026"
                                  },
                                  kurikulumType: kurikulum,
                                  dokumen: [],
                                  prestasi: [],
                                  organisasi: { osis: false, pramuka: true, pmr: false, paskibra: false, ippnu: false, lainnya: "" },
                                  mutasi: { jenis: "Tidak Ada", noSurat: "", tanggal: "", alasan: "" }
                                });
                              }
                            }
                            
                            if (parsed.length > 0) {
                              setExcelPreviewStudents(parsed);
                            } else {
                              alert("Membaca berkas CSV berhasil, namun kolom tidak memuat santri baru secara valid.");
                            }
                          } catch (e) {
                            alert("Berkas CSV gagal diurai.");
                          }
                        };
                        reader.readAsText(file);
                      }}
                      className="absolute inset-0 opacity-0 cursor-pointer" 
                    />
                    <UploadCloud className="w-10 h-10 text-emerald-800/40 group-hover:text-emerald-800 mb-2.5 transition-colors" />
                    <span className="block text-xs font-bold text-gray-700">Pilih / Drag berkas CSV Ekspor EMIS di sini</span>
                    <span className="block text-[10px] text-gray-500 mt-1">Dukungan penuh untuk format dokumen .csv atau .txt dari EMIS 4.0</span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setExcelPreviewStudents(simulatedExcelStudents);
                      }}
                      className="mt-3.5 px-3 py-1 bg-amber-100 hover:bg-amber-200 text-amber-950 text-[10px] font-bold rounded-lg transition-colors border border-amber-305/10 relative z-10 select-none"
                    >
                      ⚡ Muat File Eksel EMIS Banu Hasyim (Simulasi Cepat)
                    </button>
                  </div>

                  {/* Excel file preview list */}
                  {excelPreviewStudents.length > 0 && (
                    <div className="space-y-3.5 pt-2 animate-fade-in">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-emerald-950 flex items-center gap-1">
                          <Check className="w-4 h-4 text-emerald-700" /> Preview File Excel EMIS (Ditemukan {excelPreviewStudents.length} Santri Baru)
                        </span>
                        <button
                          onClick={() => executeBulkImportSync(excelPreviewStudents, 'excel')}
                          className="px-3.5 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-xl transition-all shadow-sm flex items-center gap-1"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>Impor Santri dari Berkas Baru</span>
                        </button>
                      </div>

                      <div className="border border-gray-150 rounded-2xl overflow-hidden shadow-sm">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-gray-50 text-gray-500 font-bold border-b border-gray-150">
                            <tr>
                              <th className="p-3">Nama Santri</th>
                              <th className="p-3">NIS / NISN</th>
                              <th className="p-3">Jenis Kelamin</th>
                              <th className="p-3">Rombel Kelas</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-100 text-gray-700 bg-white">
                            {excelPreviewStudents.map((std) => (
                              <tr key={std.id} className="hover:bg-gray-50 transition-colors">
                                <td className="p-3">
                                  <div className="font-semibold text-gray-900">{std.namaLengkap}</div>
                                  <div className="text-[10px] text-gray-500">NIK: {std.nik}</div>
                                </td>
                                <td className="p-3 font-mono text-gray-600">
                                  <div>NIS: {std.nis}</div>
                                  <div>NISN: {std.nisn}</div>
                                </td>
                                <td className="p-3">{std.jenisKelamin}</td>
                                <td className="p-3">
                                  <span className="px-2 py-0.5 bg-emerald-50 text-emerald-800 rounded font-bold text-[10px]">{std.kelasSaatIni}</span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                </div>
              )}

            </div>

            <div className="p-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center text-xs">
              <span className="text-gray-500 font-mono text-[10px]">MA BANU HASYIM DIGITAL BOOK • EMIS 4.0 INTEGRATION NODE v1.4</span>
              <button
                onClick={() => setShowEmisModal(false)}
                className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold rounded-xl transition-colors"
              >
                Selesai
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
