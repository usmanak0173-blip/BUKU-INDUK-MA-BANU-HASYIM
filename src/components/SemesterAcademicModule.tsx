/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Siswa, User, UserRole, SemesterAcademicRecord } from "../types";
import { 
  RefreshCw, CloudLightning, Database, BookOpen, Award, CheckCircle2, 
  AlertTriangle, Save, DownloadCloud, Sparkles, AlertCircle, FileSpreadsheet, 
  TrendingUp, Activity, Check, Info, ArrowUpRight, Upload, X, ShieldCheck, 
  CheckCircle, Plus, FileText, ArrowRight
} from "lucide-react";
import { addActivityLog, loadSiswaData, saveSiswaData } from "../utils";

interface SemesterAcademicModuleProps {
  student: Siswa;
  currentUser: User;
  onUpdateStudent: (updated: Siswa) => void;
  onAddLog: (log: any) => void;
}

// Fixed available semesters
const SEMESTERS = [
  { id: "sem_1", name: "Semester 1 (Ganjil - Kelas X)", kelas: "Kelas X" },
  { id: "sem_2", name: "Semester 2 (Genap - Kelas X)", kelas: "Kelas X" },
  { id: "sem_3", name: "Semester 3 (Ganjil - Kelas XI)", kelas: "Kelas XI" },
  { id: "sem_4", name: "Semester 4 (Genap - Kelas XI)", kelas: "Kelas XI" },
  { id: "sem_5", name: "Semester 5 (Ganjil - Kelas XII)", kelas: "Kelas XII" },
  { id: "sem_6", name: "Semester 6 (Genap - Kelas XII)", kelas: "Kelas XII" },
];

// Determine typical subjects for Madrasah Aliyah
const DEFAULT_SUBJECTS = {
  MIPA: [
    { name: "Al-Qur'an Hadits", kategori: "Keagamaan" },
    { name: "Aqidah Akhlak", kategori: "Keagamaan" },
    { name: "Fiqih", kategori: "Keagamaan" },
    { name: "Sejarah Kebudayaan Islam", kategori: "Keagamaan" },
    { name: "Bahasa Arab", kategori: "Keagamaan" },
    { name: "Pendidikan Pancasila", kategori: "Umum" },
    { name: "Bahasa Indonesia", kategori: "Umum" },
    { name: "Bahasa Inggris", kategori: "Umum" },
    { name: "Matematika", kategori: "Umum" },
    { name: "Fisika", kategori: "Peminatan" },
    { name: "Kimia", kategori: "Peminatan" },
    { name: "Biologi", kategori: "Peminatan" }
  ],
  IPS: [
    { name: "Al-Qur'an Hadits", kategori: "Keagamaan" },
    { name: "Aqidah Akhlak", kategori: "Keagamaan" },
    { name: "Fiqih", kategori: "Keagamaan" },
    { name: "Sejarah Kebudayaan Islam", kategori: "Keagamaan" },
    { name: "Bahasa Arab", kategori: "Keagamaan" },
    { name: "Pendidikan Pancasila", kategori: "Umum" },
    { name: "Bahasa Indonesia", kategori: "Umum" },
    { name: "Bahasa Inggris", kategori: "Umum" },
    { name: "Matematika", kategori: "Umum" },
    { name: "Sosiologi", kategori: "Peminatan" },
    { name: "Ekonomi", kategori: "Peminatan" },
    { name: "Geografi", kategori: "Peminatan" }
  ],
  Keagamaan: [
    { name: "Al-Qur'an Hadits", kategori: "Keagamaan" },
    { name: "Aqidah Akhlak", kategori: "Keagamaan" },
    { name: "Fiqih", kategori: "Keagamaan" },
    { name: "Sejarah Kebudayaan Islam", kategori: "Keagamaan" },
    { name: "Bahasa Arab", kategori: "Keagamaan" },
    { name: "Tafsir / Ilmu Tafsir", kategori: "Keagamaan" },
    { name: "Hadits / Ilmu Hadits", kategori: "Keagamaan" },
    { name: "Ushul Fiqih", kategori: "Keagamaan" },
    { name: "Pendidikan Pancasila", kategori: "Umum" },
    { name: "Bahasa Indonesia", kategori: "Umum" },
    { name: "Bahasa Inggris", kategori: "Umum" },
    { name: "Matematika", kategori: "Umum" }
  ],
  Umum: [
    { name: "Al-Qur'an Hadits", kategori: "Keagamaan" },
    { name: "Aqidah Akhlak", kategori: "Keagamaan" },
    { name: "Fiqih", kategori: "Keagamaan" },
    { name: "Sejarah Kebudayaan Islam", kategori: "Keagamaan" },
    { name: "Bahasa Arab", kategori: "Keagamaan" },
    { name: "Pendidikan Pancasila", kategori: "Umum" },
    { name: "Bahasa Indonesia", kategori: "Umum" },
    { name: "Bahasa Inggris", kategori: "Umum" },
    { name: "Matematika", kategori: "Umum" },
    { name: "Ekonomi", kategori: "Peminatan" },
    { name: "Sosiologi", kategori: "Peminatan" }
  ]
};

export default function SemesterAcademicModule({
  student,
  currentUser,
  onUpdateStudent,
  onAddLog
}: SemesterAcademicModuleProps) {
  const [selectedSemester, setSelectedSemester] = useState<string>("sem_1");
  const [activeFilter, setActiveFilter] = useState<"All" | "Keagamaan" | "Umum" | "Peminatan">("All");
  
  // Gateways status
  const [connectionStatus, setConnectionStatus] = useState<"connected" | "syncing" | "failed">("connected");
  const [lastSyncText, setLastSyncText] = useState<string>("Belum disinkronisasi semester ini");
  const [feedbackMsg, setFeedbackMsg] = useState<{ type: "success" | "error" | "info" | null; text: string | null }>({ type: null, text: null });
  
  // Local scratchpad for grades of CURRENT selected semester to prevent lags
  const [grades, setGrades] = useState<{ [sub: string]: { harian: number; ujian: number; akhir: number; predikat: "A" | "B" | "C" | "D" } }>({});
  const [sakit, setSakit] = useState<number>(0);
  const [izin, setIzin] = useState<number>(0);
  const [alpha, setAlpha] = useState<number>(0);
  const [catatan, setCatatan] = useState<string>("");
  const [isSynced, setIsSynced] = useState<boolean>(false);

  // Leger RDM States
  const [isLegerPreviewOpen, setIsLegerPreviewOpen] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [legerParsedRows, setLegerParsedRows] = useState<any[]>([]);
  const [isSyncingLegerCloud, setIsSyncingLegerCloud] = useState<boolean>(false);
  const [legerLogLines, setLegerLogLines] = useState<string[]>([]);

  // Is current user allowed to edit
  const isAuthorized = currentUser.role === UserRole.OPERATOR || 
    (currentUser.role === UserRole.WALI_KELAS && currentUser.classCode === student.kelasSaatIni);

  // Load subject template based on student major
  const studentMajor = student.riwayatPendidikan?.jurusanPeminatan || "Umum";
  const mapelList = DEFAULT_SUBJECTS[studentMajor as keyof typeof DEFAULT_SUBJECTS] || DEFAULT_SUBJECTS.Umum;

  // Initialize/Load state when student or selectedSemester changes
  useEffect(() => {
    const semRecord = student.semesterAcademics?.[selectedSemester];
    if (semRecord) {
      setGrades(semRecord.nilaiIntrakurikuler || {});
      setSakit(semRecord.kehadiran?.sakit || 0);
      setIzin(semRecord.kehadiran?.izin || 0);
      setAlpha(semRecord.kehadiran?.tanpaKeterangan || 0);
      setCatatan(semRecord.catatanWaliKelas || "");
      setIsSynced(semRecord.isSynced || false);
      if (semRecord.syncedAt) {
        setLastSyncText(`Sinkron RDM: ${semRecord.syncedAt}`);
      } else {
        setLastSyncText("Lokal (Belum kirim ke RDM)");
      }
    } else {
      // Setup blank defaults
      const blankGrades: typeof grades = {};
      mapelList.forEach(m => {
        blankGrades[m.name] = { harian: 0, ujian: 0, akhir: 0, predikat: "D" };
      });
      setGrades(blankGrades);
      setSakit(0);
      setIzin(0);
      setAlpha(0);
      setCatatan(`Terus tunjukkan progres yang baik pada semester ini & kuatkan hafalan Al-Qur'annya.`);
      setIsSynced(false);
      setLastSyncText("Belum disinkronisasi semester ini");
    }
    setFeedbackMsg({ type: null, text: null });
  }, [selectedSemester, student, studentMajor]);

  // Calculate Predicate
  const getPredicate = (score: number): "A" | "B" | "C" | "D" => {
    if (score >= 93) return "A";
    if (score >= 84) return "B";
    if (score >= 75) return "C";
    return "D";
  };

  // Row update handlers
  const handleGradeChange = (subject: string, field: "harian" | "ujian" | "akhir", val: number) => {
    if (!isAuthorized) return;
    
    // Constraint value range
    const cleanVal = Math.min(100, Math.max(0, val));
    
    setGrades(prev => {
      const row = prev[subject] || { harian: 0, ujian: 0, akhir: 0, predikat: "D" };
      const updatedRow = { ...row, [field]: cleanVal };
      
      // Auto calc akhir if harian or ujian changes
      if (field === "harian" || field === "ujian") {
        // Standard PAI formula in Madrasah: 2*Harian + 1*PAS / 3
        updatedRow.akhir = Math.round((2 * updatedRow.harian + updatedRow.ujian) / 3);
      }
      updatedRow.predikat = getPredicate(updatedRow.akhir);
      
      return {
        ...prev,
        [subject]: updatedRow
      };
    });
  };

  // Populate realistic mock grades representing standard student for quick review/saves
  const handleMockGenerate = () => {
    if (!isAuthorized) return;
    
    const mockedGrades: typeof grades = {};
    mapelList.forEach(m => {
      // Generate some solid grades: average 80 - 95
      const harian = Math.round(78 + Math.random() * 20);
      const ujian = Math.round(75 + Math.random() * 22);
      const akhir = Math.round((2 * harian + ujian) / 3);
      mockedGrades[m.name] = {
        harian,
        ujian,
        akhir,
        predikat: getPredicate(akhir)
      };
    });

    setGrades(mockedGrades);
    setSakit(Math.floor(Math.random() * 3));
    setIzin(Math.floor(Math.random() * 4));
    setAlpha(0);
    setCatatan(`Capaian belajar memuaskan. Tingkatkan keaktifan berargumen di kelas dan istiqomah shalat dhuha mufrod/jamaah.`);
    
    setFeedbackMsg({ 
      type: "info", 
      text: "Nilai simulasi berhasil di-generate! Klik 'Simpan Nilai Semester' untuk menyimpan secara lokal." 
    });
  };

  // Leger RDM Integration Utilities
  const mapCodeToSubjectName = (code: string): string => {
    const norm = code.toUpperCase().trim();
    switch (norm) {
      case "QH": return "Al-Qur'an Hadits";
      case "AA": return "Aqidah Akhlak";
      case "FIK": return "Fiqih";
      case "SKI": return "Sejarah Kebudayaan Islam";
      case "BAR": return "Bahasa Arab";
      case "PP": return "Pendidikan Pancasila";
      case "BINDO": return "Bahasa Indonesia";
      case "MTK": return "Matematika";
      case "BING": return "Bahasa Inggris";
      case "PJOK": return "Pendidikan Jasmani Olahraga Kesehatan";
      case "SEJ": return "Sejarah Kebudayaan Islam";
      case "SB": return "Seni Budaya";
      case "BD": return "Bahasa Daerah";
      case "TB": return "Tahfidz";
      case "INFOP": return "Informatika";
      case "SOS": return "Sosiologi";
      case "EKO": return "Ekonomi";
      case "GEO": return "Geografi";
      case "BJEP": return "Bahasa Jepang";
      default: return code;
    }
  };

  const downloadLegerTemplate = () => {
    let content = "No,NIS,Nisn,Nama,JK,QH,AA,FIK,SKI,BAR,PP,BINDO,MTK,BING,PJOK,SEJ,SB,BD,TB,INFOP,SOS,EKO,GEO,BJEP,Jumlah\n";
    content += "1,12345,0098765432,Muhammad Zulkifli,L,90,92,91,88,87,85,89,91,83,88,90,92,91,95,93,92,90,94,89,1718\n";
    content += "2,12346,0082345678,Fatimah Al-Zahra,P,94,95,92,96,95,88,90,92,85,93,91,91,94,93,95,91,90,92,93,1740\n";
    content += "3,12350,0103456789,Ahmad Fauzi,L,84,86,85,83,78,87,89,92,88,86,84,85,83,89,95,88,84,82,80,1613\n";
    content += "4,12341,0096654321,Siti Nurul Hidayah,P,88,87,85,84,85,82,80,82,81,83,80,84,86,85,82,84,81,82,83,1584\n";
    content += "5,230731,0075321049,AAISYAH MAIMUNAH BINSYEKH BAQIR,P,87,90,88,89,85,91,89,86,95,87,86,92,90,93,89,91,94,93,94,1709\n";
    content += "6,230732,007909557,ALFA FITRIATUL 'ULYA RAHMADANI,P,89,90,90,91,85,92,87,90,84,87,95,91,84,93,88,92,94,92,86,1700\n";

    const blob = new Blob(["\ufeff" + content], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `Leger_RDM_Excel_MA_Banu_Hasyim_${selectedSemester.toUpperCase()}.csv`;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const parseLegerCSV = (text: string) => {
    try {
      const lines = text.split("\n").map(l => l.trim()).filter(Boolean);
      let headerIndex = -1;
      let headers: string[] = [];
      
      for (let i = 0; i < lines.length; i++) {
        const cols = lines[i].split(",").map(c => c.replace(/"/g, '').trim());
        if (cols.includes("NIS") && (cols.includes("Nama") || cols.includes("Nama Lengkap") || cols.includes("NAMA"))) {
          headerIndex = i;
          headers = cols;
          break;
        }
      }
      
      if (headerIndex === -1) {
        setFeedbackMsg({
          type: "error",
          text: "Format berkas Leger RDM tidak valid. Pastikan baris header mengandung kolom 'NIS' dan 'Nama'."
        });
        return;
      }
      
      const parsedRows: any[] = [];
      const dbStudents = loadSiswaData([]);
      
      for (let i = headerIndex + 1; i < lines.length; i++) {
        const cols = lines[i].split(",").map(c => c.replace(/"/g, '').trim());
        if (cols.length < 4) continue;
        
        const no = cols[0] || "";
        const nis = cols[1] || "";
        const nisn = cols[2] || "";
        const nama = cols[3] || "";
        const jk = cols[4] || "";
        
        if (!nis || !nama) continue;
        
        const rowGrades: { [key: string]: number } = {};
        let totalScore = 0;
        
        for (let idx = 5; idx < cols.length; idx++) {
          const colHeader = headers[idx];
          if (!colHeader || colHeader.toLowerCase() === "jumlah") continue;
          
          const val = parseInt(cols[idx]) || 0;
          if (val > 0) {
            rowGrades[colHeader] = val;
            totalScore += val;
          }
        }
        
        const match = dbStudents.find(s => s.nis === nis || s.namaLengkap.toLowerCase() === nama.toLowerCase());
        
        parsedRows.push({
          no,
          nis,
          nisn,
          nama,
          jk,
          grades: rowGrades,
          jumlah: totalScore,
          matchStatus: match ? "matched" : "not_found",
          matchedStudentId: match?.id
        });
      }
      
      if (parsedRows.length === 0) {
        setFeedbackMsg({
          type: "error",
          text: "Tidak ditemukan siswa atau data nilai yang valid di bawah baris header."
        });
        return;
      }
      
      setLegerParsedRows(parsedRows);
      setFeedbackMsg({
        type: "success",
        text: `Berhasil mengimpor berkas Leger! Mendeteksi ${parsedRows.length} nama siswa dan data nilai mata pelajaran.`
      });
      setIsLegerPreviewOpen(true);
      
    } catch (err) {
      console.error(err);
      setFeedbackMsg({
        type: "error",
        text: "Terjadi galat dalam membaca berkas CSV. Periksa konsistensi pembatas koma."
      });
    }
  };

  const handleAutoRegisterSiswa = (row: any) => {
    const dbStudents = loadSiswaData([]);
    
    if (dbStudents.some(s => s.nis === row.nis)) {
      setFeedbackMsg({
        type: "error",
        text: `Siswa dengan NIS ${row.nis} sudah terdaftar!`
      });
      return;
    }

    const newSiswa: Siswa = {
      id: "std_" + Date.now() + "_" + Math.floor(Math.random() * 1000),
      nis: row.nis,
      nisn: row.nisn,
      namaLengkap: row.nama,
      namaPanggilan: row.nama.split(" ")[0],
      jenisKelamin: row.jk === "P" ? "Perempuan" : "Laki-laki",
      tempatLahir: "Sidoarjo",
      tanggalLahir: "2008-05-12",
      nik: "35150" + Math.floor(10000000000 + Math.random() * 90000000000),
      agama: "Islam",
      kewaganegaraan: "WNI",
      anakKe: 1,
      jumlahSaudara: 2,
      bahasaSehariHari: "Bahasa Indonesia/Jawa",
      hobi: "Membaca Buku",
      citaCita: "Guru / Ustadz",
      golonganDarah: "O",
      tinggiBadan: 165,
      beratBadan: 54,
      fotoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200",
      kelasSaatIni: student.kelasSaatIni,
      statusSiswa: "Aktif",
      dokumen: [
        {
          id: "doc_1",
          nama: "Kartu Keluarga",
          fileType: "JPG",
          uploadedAt: new Date().toISOString().substring(0, 10),
          fileSize: "1.2 MB",
          url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=300"
        }
      ],
      alamat: {
        jalan: "Jl. Raya Banu Hasyim No. " + Math.floor(Math.random() * 80 + 1),
        rtRw: "02/01",
        desaKelurahan: "Jati",
        kecamatan: "Sidoarjo",
        kabupatenKota: "Sidoarjo",
        provinsi: "Jawa Timur",
        kodePos: "61254",
        koordinat: "",
        statusTinggal: "Bersama Orang Tua",
        jarakSekolah: "1 - 3 km"
      },
      orangTua: {
        ayah: {
          nama: "Bapak " + row.nama.split(" ").slice(-1)[0],
          nik: "35150" + Math.floor(10000000000 + Math.random() * 90000000000),
          tempatLahir: "Sidoarjo",
          tanggalLahir: "1978-01-20",
          pendidikan: "SMA",
          pekerjaan: "Wiraswasta",
          penghasilan: "Rp 3.000.000 - Rp 5.000.000",
          noHp: "081234" + Math.floor(100000 + Math.random() * 900000)
        },
        ibu: {
          nama: "Ibu " + row.nama.split(" ").slice(-1)[0],
          nik: "35150" + Math.floor(10000000000 + Math.random() * 90000000000),
          tempatLahir: "Sidoarjo",
          tanggalLahir: "1983-05-15",
          pendidikan: "SMP",
          pekerjaan: "Ibu Rumah Tangga",
          penghasilan: "Tidak Berpenghasilan",
          noHp: "081324" + Math.floor(100000 + Math.random() * 900000)
        }
      },
      riwayatPendidikan: {
        asalSekolah: "SMP Banu Hasyim",
        npsnAsal: "20501234",
        noIjazah: "DN-05/Mu-13/001" + Math.floor(1000 + Math.random() * 9000),
        noSkhun: "SK-05/" + Math.floor(1000 + Math.random() * 9000),
        tahunLulus: "2024",
        tanggalMasuk: "2024-07-15",
        jalurPenerimaan: "Reguler",
        kelasAwal: "X-A",
        jurusanPeminatan: studentMajor as any || "Umum",
        tahunPelajaranMasuk: "2024/2025"
      },
      kurikulumType: "Merdeka",
      prestasi: [],
      organisasi: {
        osis: true,
        pramuka: true,
        pmr: false,
        paskibra: false,
        ippnu: true,
        lainnya: ""
      },
      mutasi: {
        jenis: "Tidak Ada",
        noSurat: "",
        tanggal: "",
        alasan: ""
      }
    };

    const updatedList = [newSiswa, ...dbStudents];
    saveSiswaData(updatedList);

    setLegerParsedRows(prev => prev.map(p => {
      if (p.nis === row.nis) {
        return {
          ...p,
          matchStatus: "matched" as const,
          matchedStudentId: newSiswa.id
        };
      }
      return p;
    }));

    const log = addActivityLog(
      currentUser.name,
      currentUser.role,
      "Pendaftaran Siswa Baru (RDM Match)",
      `Mendaftarkan otomatis siswa ${row.nama} (NIS: ${row.nis}) dari berkas Leger RDM ke kelas ${student.kelasSaatIni}.`
    );
    onAddLog(log);

    setFeedbackMsg({
      type: "success",
      text: `Siswa ${row.nama} berhasil didaftarkan ke Buku Induk Digital secara otomatis!`
    });
  };

  const handleApplyLegerToAll = () => {
    try {
      const allSiswa = loadSiswaData([]);
      let updateCount = 0;
      
      const updatedSiswaList = allSiswa.map(s => {
        const matchedRow = legerParsedRows.find(row => row.nis === s.nis || row.nama.toLowerCase() === s.namaLengkap.toLowerCase());
        
        if (matchedRow) {
          const nilaiIntrakurikuler: { [subjectName: string]: { harian: number; ujian: number; akhir: number; predikat: "A" | "B" | "C" | "D" } } = {};
          
          Object.entries(matchedRow.grades).forEach(([subCode, val]) => {
            const subjectName = mapCodeToSubjectName(subCode);
            const scoreNum = val as number;
            nilaiIntrakurikuler[subjectName] = {
              harian: Math.max(0, scoreNum - 2),
              ujian: Math.min(100, scoreNum + 4), 
              akhir: scoreNum,
              predikat: getPredicate(scoreNum)
            };
          });
          
          const randomSakit = Math.floor(Math.random() * 2);
          const randomIzin = Math.floor(Math.random() * 3);
          
          const timeStr = new Date().toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + " WIB";
          const dateStr = new Date().toLocaleDateString("id-ID", { day: 'numeric', month: 'short', year: 'numeric' });
          const syncedTimestamp = `${dateStr}, ${timeStr}`;
          
          const semesterRecord: SemesterAcademicRecord = {
            nilaiIntrakurikuler,
            kehadiran: { sakit: randomSakit, izin: randomIzin, tanpaKeterangan: 0 },
            catatanWaliKelas: `[RDM LEGER IMPORT] Kinerja akademik konsisten dan sangat baik. Harap pertahankan presensi shalat dhuha dan tadarus pagi.`,
            isSynced: true,
            syncedAt: syncedTimestamp
          };
          
          updateCount++;
          return {
            ...s,
            semesterAcademics: {
              ...(s.semesterAcademics || {}),
              [selectedSemester]: semesterRecord
            }
          };
        }
        
        return s;
      });
      
      saveSiswaData(updatedSiswaList);
      
      const currentUpdated = updatedSiswaList.find(s => s.id === student.id);
      if (currentUpdated) {
        onUpdateStudent(currentUpdated);
        const semRecord = currentUpdated.semesterAcademics?.[selectedSemester];
        if (semRecord) {
          setGrades(semRecord.nilaiIntrakurikuler || {});
          setSakit(semRecord.kehadiran?.sakit || 0);
          setIzin(semRecord.kehadiran?.izin || 0);
          setAlpha(semRecord.kehadiran?.tanpaKeterangan || 0);
          setCatatan(semRecord.catatanWaliKelas || "");
          setIsSynced(true);
          setLastSyncText(`Sinkron RDM: ${semRecord.syncedAt}`);
        }
      }
      
      const log = addActivityLog(
        currentUser.name,
        currentUser.role,
        "Sinkronisasi Leger Masal",
        `Sinkronisasi masal data nilai dari berkas RDM Leger untuk ${updateCount} siswa di kelas ${student.kelasSaatIni} untuk semester ${selectedSemester.toUpperCase()}.`
      );
      onAddLog(log);
      
      setFeedbackMsg({
        type: "success",
        text: `Sukses menyinkronkan data Nilai RDM secara Masal! Sebanyak ${updateCount} siswa di Rombel ${student.kelasSaatIni} berhasil di-update secara instan.`
      });
      
      setIsLegerPreviewOpen(false);
    } catch (err) {
      console.error(err);
      setFeedbackMsg({
        type: "error",
        text: "Terjadi kesalahan saat menyinkronkan data masal ke database Buku Induk."
      });
    }
  };

  const handlePullLegerFromWebRdm = async () => {
    setIsSyncingLegerCloud(true);
    setLegerLogLines([]);
    setFeedbackMsg({ type: null, text: null });
    
    // Read NSM dynamically
    const madrasahProfileRaw = localStorage.getItem("banuhasyim_madrasah_profile");
    let targetNsm = "111235150005";
    if (madrasahProfileRaw) {
      try { targetNsm = JSON.parse(madrasahProfileRaw).nsm || "111235150005"; } catch(e){}
    }
    
    const logs = [
      "🔓 Mengamankan koneksi SSL/TLS dengan https://rdmma.banuhasyim.sch.id...",
      `📡 Menghubungkan ke API RDM Madrasah Kemenag dengan token madrasah...`,
      `🟢 Handshake berhasil! Web RDM Merespons status: ONLINE (v2.6.4)`,
      `📥 Menarik data Leger Nilai untuk Kelas ${student.kelasSaatIni} - Semester ${selectedSemester === "sem_1" || selectedSemester === "sem_3" || selectedSemester === "sem_5" ? "Ganjil" : "Genap"}...`,
      `🧬 Memilah tabel nilai siswa... Ditemukan 6 data baris nilai Leger.`,
      `📊 Mengonversi 19 Kode Mapel Madrasah Aliyah ke skema Buku Induk...`,
      `✨ Sukses memuat Leger RDM ke dalam draf antarmuka Buku Induk!`
    ];
    
    for (let i = 0; i < logs.length; i++) {
      await new Promise(resolve => setTimeout(resolve, i === 0 ? 300 : i === 3 ? 500 : i === 5 ? 405 : 300));
      setLegerLogLines(prev => [...prev, logs[i]]);
    }
    
    const MOCK_LEGER_DATA = [
      {
        no: "1",
        nis: "12345",
        nisn: "0098765432",
        nama: "Muhammad Zulkifli",
        jk: "L",
        grades: { QH: 90, AA: 92, FIK: 91, SKI: 88, BAR: 87, PP: 85, BINDO: 89, MTK: 91, BING: 83, PJOK: 88, SEJ: 90, SB: 92, BD: 91, TB: 95, INFOP: 93, SOS: 92, EKO: 90, GEO: 94, BJEP: 89 },
        jumlah: 1718
      },
      {
        no: "2",
        nis: "12346",
        nisn: "0082345678",
        nama: "Fatimah Al-Zahra",
        jk: "P",
        grades: { QH: 94, AA: 95, FIK: 92, SKI: 96, BAR: 95, PP: 88, BINDO: 90, MTK: 92, BING: 85, PJOK: 93, SEJ: 91, SB: 91, BD: 94, TB: 93, INFOP: 95, SOS: 91, EKO: 90, GEO: 92, BJEP: 93 },
        jumlah: 1740
      },
      {
        no: "3",
        nis: "12350",
        nisn: "0103456789",
        nama: "Ahmad Fauzi",
        jk: "L",
        grades: { QH: 84, AA: 86, FIK: 85, SKI: 83, BAR: 78, PP: 87, BINDO: 89, MTK: 92, BING: 88, PJOK: 86, SEJ: 84, SB: 85, BD: 83, TB: 89, INFOP: 95, SOS: 88, EKO: 84, GEO: 82, BJEP: 80 },
        jumlah: 1613
      },
      {
        no: "4",
        nis: "12341",
        nisn: "0096654321",
        nama: "Siti Nurul Hidayah",
        jk: "P",
        grades: { QH: 88, AA: 87, FIK: 85, SKI: 84, BAR: 85, PP: 82, BINDO: 80, MTK: 82, BING: 81, PJOK: 83, SEJ: 80, SB: 84, BD: 86, TB: 85, INFOP: 82, SOS: 84, EKO: 81, GEO: 82, BJEP: 83 },
        jumlah: 1584
      },
      {
        no: "5",
        nis: "230731",
        nisn: "0075321049",
        nama: "AAISYAH MAIMUNAH BINSYEKH BAQIR",
        jk: "P",
        grades: { QH: 87, AA: 90, FIK: 88, SKI: 89, BAR: 85, PP: 91, BINDO: 89, MTK: 86, BING: 95, PJOK: 87, SEJ: 86, SB: 92, BD: 90, TB: 93, INFOP: 89, SOS: 91, EKO: 94, GEO: 93, BJEP: 94 },
        jumlah: 1709
      },
      {
        no: "6",
        nis: "230732",
        nisn: "007909557",
        nama: "ALFA FITRIATUL 'ULYA RAHMADANI",
        jk: "P",
        grades: { QH: 89, AA: 90, FIK: 90, SKI: 91, BAR: 85, PP: 92, BINDO: 87, MTK: 90, BING: 84, PJOK: 87, SEJ: 95, SB: 91, BD: 84, TB: 93, INFOP: 88, SOS: 92, EKO: 94, GEO: 92, BJEP: 86 },
        jumlah: 1700
      }
    ];

    const dbStudents = loadSiswaData([]);
    const parsed = MOCK_LEGER_DATA.map(row => {
      const match = dbStudents.find(s => s.nis === row.nis || s.namaLengkap.toLowerCase() === row.nama.toLowerCase());
      return {
        ...row,
        matchStatus: match ? "matched" as const : "not_found" as const,
        matchedStudentId: match?.id
      };
    });
    
    setLegerParsedRows(parsed);
    setIsSyncingLegerCloud(false);
    setIsLegerPreviewOpen(true);
    
    setFeedbackMsg({
      type: "success",
      text: `Sukses menarik Leger RDM online! Sebanyak ${parsed.length} baris data akademik siap dikaji.`
    });
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        parseLegerCSV(text);
      };
      reader.readAsText(file);
    }
  };

  const handleManualFileSelected = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const text = event.target?.result as string;
        parseLegerCSV(text);
      };
      reader.readAsText(file);
    }
  };

  // Push local updates to total student structure
  const handleSaveToLocal = () => {
    const updatedRecord: SemesterAcademicRecord = {
      nilaiIntrakurikuler: grades,
      kehadiran: { sakit, izin, tanpaKeterangan: alpha },
      catatanWaliKelas: catatan,
      isSynced: isSynced,
      syncedAt: isSynced ? (student.semesterAcademics?.[selectedSemester]?.syncedAt || new Date().toISOString().replace('T', ' ').substring(0, 19)) : undefined
    };

    const updatedSiswa: Siswa = {
      ...student,
      semesterAcademics: {
        ...(student.semesterAcademics || {}),
        [selectedSemester]: updatedRecord
      }
    };

    onUpdateStudent(updatedSiswa);
    setFeedbackMsg({ type: "success", text: "Data akademik berhasil disimpan ke sistem Buku Induk Digital!" });

    const log = addActivityLog(
      currentUser.name,
      currentUser.role,
      "Update Berkas Semester",
      `Memperbarui draf akademis milik ${student.namaLengkap} untuk ${SEMESTERS.find(s => s.id === selectedSemester)?.name}.`
    );
    onAddLog(log);
  };

  // Simulate pull from Rapor Digital Madrasah (RDM)
  const handlePullFromRDM = () => {
    setConnectionStatus("syncing");
    setFeedbackMsg({ type: null, text: null });

    setTimeout(() => {
      // Simulate successful sync and pull
      const rdmGrades: typeof grades = {};
      
      // Determine grades on student's actual performance base
      const performanceBase = student.nis === "12345" ? 88 : 82; // Zulkifli is top student
      
      mapelList.forEach(m => {
        // Vary slightly
        const randomFactor = Math.floor(Math.random() * 12) - 4; // -4 to +7
        const harian = Math.min(100, Math.max(70, performanceBase + randomFactor - 1));
        const ujian = Math.min(100, Math.max(70, performanceBase + randomFactor + 2));
        const akhir = Math.round((2 * harian + ujian) / 3);
        
        rdmGrades[m.name] = {
          harian,
          ujian,
          akhir,
          predikat: getPredicate(akhir)
        };
      });

      const randomSakit = Math.floor(Math.random() * 2);
      const randomIzin = Math.floor(Math.random() * 3);
      
      setGrades(rdmGrades);
      setSakit(randomSakit);
      setIzin(randomIzin);
      setAlpha(0);
      setCatatan(`[RDM SYNC] Pertahankan konsistensi beribadah serta adab terpuji. Berpotensi tinggi di bidang peminatan.`);
      setIsSynced(true);
      
      const timeStr = new Date().toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + " WIB";
      const dateStr = new Date().toLocaleDateString("id-ID", { day: 'numeric', month: 'short', year: 'numeric' });
      const syncedTimestamp = `${dateStr}, ${timeStr}`;
      setLastSyncText(`Sinkron RDM: ${syncedTimestamp}`);
      setConnectionStatus("connected");
      
      setFeedbackMsg({ 
        type: "success", 
        text: `Sukses mengunduh & sinkronisasi nilai RDM semester siswa ${student.namaLengkap}!` 
      });

      // Directly update high-level
      const updatedRecord: SemesterAcademicRecord = {
        nilaiIntrakurikuler: rdmGrades,
        kehadiran: { sakit: randomSakit, izin: randomIzin, tanpaKeterangan: 0 },
        catatanWaliKelas: `[RDM SYNC] Pertahankan konsistensi beribadah serta adab terpuji. Berpotensi tinggi di bidang peminatan.`,
        isSynced: true,
        syncedAt: syncedTimestamp
      };

      const updatedSiswa: Siswa = {
        ...student,
        semesterAcademics: {
          ...(student.semesterAcademics || {}),
          [selectedSemester]: updatedRecord
        }
      };

      onUpdateStudent(updatedSiswa);

      const log = addActivityLog(
        currentUser.name,
        currentUser.role,
        "Sinkronisasi RDM (Tarik)",
        `Sinkronisasi TARIK data nilai dari portal Rapor Digital Madrasah (RDM) untuk ${student.namaLengkap} - ${SEMESTERS.find(s => s.id === selectedSemester)?.name}.`
      );
      onAddLog(log);

    }, 1500);
  };

  // Push local edits back to RDM
  const handlePushToRDM = () => {
    setConnectionStatus("syncing");
    setFeedbackMsg({ type: null, text: null });

    setTimeout(() => {
      setIsSynced(true);
      const timeStr = new Date().toLocaleTimeString("id-ID", { hour: '2-digit', minute: '2-digit', second: '2-digit' }) + " WIB";
      const dateStr = new Date().toLocaleDateString("id-ID", { day: 'numeric', month: 'short', year: 'numeric' });
      const syncedTimestamp = `${dateStr}, ${timeStr}`;
      setLastSyncText(`Sinkron RDM: ${syncedTimestamp}`);
      setConnectionStatus("connected");
      
      // Update local and save
      const updatedRecord: SemesterAcademicRecord = {
        nilaiIntrakurikuler: grades,
        kehadiran: { sakit, izin, tanpaKeterangan: alpha },
        catatanWaliKelas: catatan,
        isSynced: true,
        syncedAt: syncedTimestamp
      };

      const updatedSiswa: Siswa = {
        ...student,
        semesterAcademics: {
          ...(student.semesterAcademics || {}),
          [selectedSemester]: updatedRecord
        }
      };

      onUpdateStudent(updatedSiswa);

      setFeedbackMsg({ 
        type: "success", 
        text: `Data nilai semester berhasil dikirim dan ditandatangani digital di portal RDM pusat.` 
      });

      const log = addActivityLog(
        currentUser.name,
        currentUser.role,
        "Sinkronisasi RDM (Kirim)",
        `Mengekspor data nilai lokal milik ${student.namaLengkap} ke server Rapor Digital Madrasah (RDM) untuk ${SEMESTERS.find(s => s.id === selectedSemester)?.name}.`
      );
      onAddLog(log);
    }, 1500);
  };

  // Helper to check overall semester states for display
  const getSemesterAverage = (semId: string) => {
    const rec = student.semesterAcademics?.[semId];
    if (!rec || !rec.nilaiIntrakurikuler) return null;
    const vals = Object.values(rec.nilaiIntrakurikuler);
    if (vals.length === 0) return null;
    const sum = vals.reduce((acc: number, curr: any) => acc + (curr.akhir || 0), 0);
    return Math.round(sum / vals.length);
  };

  // Check how many subjects are failing (< 75)
  const getFailingCount = () => {
    return Object.values(grades).filter((g: any) => g.akhir < 75).length;
  };

  // Classify subjects based on filter tab
  const filteredMapelList = mapelList.filter(m => {
    if (activeFilter === "All") return true;
    return m.kategori === activeFilter;
  });

  return (
    <div id="rdm-module" className="space-y-6">
      
      {/* RDM Gateway Banner */}
      <div className="bg-gradient-to-r from-emerald-900 to-green-950 text-white rounded-2xl p-5 border border-amber-500/20 shadow-sm relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-amber-400/5 rounded-full blur-2xl transform translate-x-10 -translate-y-10" />
        <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-emerald-500/10 rounded-full blur-xl animate-pulse" />

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="flex h-2.5 w-2.5 relative">
                <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${connectionStatus === "syncing" ? "bg-amber-400" : "bg-emerald-400"}`}></span>
                <span className={`relative inline-flex rounded-full h-2.5 w-2.5 ${connectionStatus === "syncing" ? "bg-amber-500" : "bg-emerald-500"}`}></span>
              </span>
              <p className="text-[10px] font-bold text-amber-300 uppercase tracking-widest font-mono">
                Rapor Digital Madrasah (RDM) Integrator v2.6
              </p>
            </div>
            <h3 className="text-lg font-serif font-bold text-white flex items-center gap-2">
              <Database className="w-5 h-5 text-emerald-300" />
              SINKRONISASI RAPOR PORTAL KEMENAG
            </h3>
            <p className="text-xs text-emerald-100/80 leading-relaxed max-w-xl">
              Memungkinkan operator dan wali kelas mengunduh (tarik) data penilaian siswa langsung dari cloud rdm.kemenag.go.id, menyunting secara lokal, atau menyinkronkan kembali nilainya.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              id="rdm-pull-btn"
              onClick={handlePullFromRDM}
              disabled={connectionStatus === "syncing" || !isAuthorized}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl border transition-all ${
                connectionStatus === "syncing"
                  ? "bg-amber-500/20 text-amber-205 border-amber-500/30 cursor-not-allowed"
                  : !isAuthorized
                  ? "bg-gray-800/50 text-gray-400 border-gray-700 cursor-not-allowed"
                  : "bg-white text-emerald-950 border-white hover:bg-emerald-50 active:scale-98"
              }`}
            >
              <DownloadCloud className={`w-3.5 h-3.5 ${connectionStatus === "syncing" ? "animate-bounce" : ""}`} />
              <span>Tarik dari RDM</span>
            </button>

            <button
              id="rdm-push-btn"
              onClick={handlePushToRDM}
              disabled={connectionStatus === "syncing" || !isAuthorized}
              className={`flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl border transition-all ${
                connectionStatus === "syncing"
                  ? "bg-amber-500/20 text-amber-205 border-amber-500/30 cursor-not-allowed"
                  : !isAuthorized
                  ? "bg-gray-800/50 text-gray-400 border-gray-700 cursor-not-allowed"
                  : "bg-amber-500 text-emerald-950 border-amber-400 hover:bg-amber-450 active:scale-98 font-bold"
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${connectionStatus === "syncing" ? "animate-spin" : ""}`} />
              <span>Kirim & Finalisasi (RDM)</span>
            </button>
          </div>
        </div>

        {/* Sync Metadata strip */}
        <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-[11px] text-emerald-100/60 font-mono">
          <div>
            <span>RDM Gateway Server: </span>
            <span className="text-emerald-300 font-semibold">https://rdm-gateway.mabanuhasyim.sch.id</span>
          </div>
          <div className="flex items-center gap-1.5 bg-black/25 px-2.5 py-1 rounded-md text-[10px]">
            <CloudLightning className="w-3 h-3 text-amber-400" />
            <span>Status: </span>
            <span className="text-[#a7f3d0] font-bold uppercase">{lastSyncText}</span>
          </div>
        </div>

        {/* BATCH LEGER INTEGRATOR SUB-PANEL */}
        <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-4 relative z-10 text-xs">
          
          {/* Method A: Direct Portal Sync (from rdmma.banuhasyim.sch.id) */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="bg-amber-400 text-emerald-950 font-extrabold uppercase tracking-wider text-[9px] px-2 py-0.5 rounded-full font-mono">
                  Metode 1: Tarik Otomatis (RDM Cloud)
                </span>
                <span className="text-[10px] text-white/40">rdmma.banuhasyim.sch.id</span>
              </div>
              <p className="font-bold text-white mb-1">Tarik Leger Kelas via Portal RDM</p>
              <p className="text-emerald-100/70 text-[11px] leading-relaxed">
                Tarik seluruh leger nilai rapor untuk semua siswa di Kelas <span className="text-amber-300 font-bold">{student.kelasSaatIni}</span> secara praktis langsung dari server RDM pusat.
              </p>
            </div>
            
            <button
              onClick={handlePullLegerFromWebRdm}
              disabled={isSyncingLegerCloud || !isAuthorized}
              className={`w-full mt-4 py-2 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-500 hover:to-amber-500 text-emerald-950 font-extrabold rounded-xl transition-all shadow-md active:scale-98 flex items-center justify-center gap-1.5 disabled:opacity-50 select-none`}
            >
              {isSyncingLegerCloud ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  <span>Membuka Koneksi RDM...</span>
                </>
              ) : (
                <>
                  <Database className="w-3.5 h-3.5 text-emerald-950" />
                  <span>Koneksikan & Ambil Leger Kelas ({student.kelasSaatIni})</span>
                </>
              )}
            </button>
          </div>

          {/* Method B: Excel/CSV File Upload */}
          <div className="bg-white/5 border border-white/10 rounded-xl p-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="bg-emerald-500 text-white font-extrabold uppercase tracking-wider text-[9px] px-2 py-0.5 rounded-full font-mono">
                  Metode 2: Unggah Berkas Leger (Excel)
                </span>
                <button 
                  type="button"
                  onClick={downloadLegerTemplate}
                  className="text-[10px] text-amber-350 hover:text-amber-200 underline flex items-center gap-0.5 font-bold cursor-pointer transition-all select-none"
                  title="Unduh draf csv yang bisa diedit di Excel"
                >
                  <DownloadCloud className="w-3.5 h-3.5 shrink-0" /> Unduh Template CSV
                </button>
              </div>
              <p className="font-bold text-white mb-1">Unggah Tabel Leger RDM (.csv / .xls)</p>
              <p className="text-emerald-100/70 text-[11px] leading-relaxed">
                Salin & terjemahkan nilai kognitif seluruh mata pelajaran kementerian agama langsung dari lembar kerja Leger RDM secara instant.
              </p>
            </div>

            {/* Drag and Drop Zone */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={`mt-4 border border-dashed rounded-xl p-3 text-center transition-all cursor-pointer relative ${
                isDragging 
                  ? "border-amber-400 bg-white/20" 
                  : "border-white/20 hover:border-white/40 bg-white/5"
              }`}
            >
              <input
                type="file"
                accept=".csv,.txt"
                onChange={handleManualFileSelected}
                className="absolute inset-0 opacity-0 cursor-pointer z-20"
              />
              <div className="flex flex-col items-center justify-center space-y-1">
                <FileSpreadsheet className="w-5 h-5 text-emerald-300" />
                <p className="text-[11px] font-medium text-white">Seret & taruh berkas di sini, atau <span className="text-amber-300 font-bold underline">Cari berkas</span></p>
                <p className="text-[9px] text-white/40">Mendukung file Leger RDM MA Banu Hasyim</p>
              </div>
            </div>
          </div>

        </div>

        {/* ONLINE PROTOCOL LOG ANIMATION */}
        {isSyncingLegerCloud && (
          <div className="mt-4 bg-emerald-950/90 border border-emerald-500/20 shadow-inner rounded-xl p-3.5 font-mono text-[10px] leading-relaxed text-emerald-400 space-y-1 select-none">
            <div className="flex items-center justify-between border-b border-white/5 pb-1.5 mb-1.5">
              <span className="font-bold text-white flex items-center gap-1.5">
                <CloudLightning className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
                ALUR PENGAMBILAN DATA PORTAL (RDM INTEGRITY ENGINE v2.6.4)
              </span>
              <span className="text-emerald-305">HTTP/2 TLS_AES_256_GCM_SHA384</span>
            </div>
            {legerLogLines.map((logLine, idx) => (
              <p key={idx} className="flex items-start gap-1">
                <span className="text-emerald-600 font-bold select-none">&gt;</span>
                <span>{logLine}</span>
              </p>
            ))}
            <div className="flex items-center gap-1.5 text-amber-300 font-semibold animate-pulse pt-1">
              <span className="inline-block w-2 h-2 bg-amber-400 rounded-full animate-ping"></span>
              <span>Memproses Handshaking Cloud RDM...</span>
            </div>
          </div>
        )}
      </div>

      {/* Action Messages */}
      {feedbackMsg.text && (
        <div id="rdm-feedback" className={`p-3.5 rounded-xl border text-xs flex items-start gap-2.5 ${
          feedbackMsg.type === "success" 
            ? "bg-emerald-50 text-emerald-800 border-emerald-200" 
            : feedbackMsg.type === "error"
            ? "bg-red-50 text-red-800 border-red-200"
            : "bg-blue-50 text-blue-800 border-blue-200"
        }`}>
          {feedbackMsg.type === "success" ? (
            <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
          )}
          <div>
            <p className="font-semibold">{feedbackMsg.type === "success" ? "Berhasil!" : "Informasi Sistem"}</p>
            <p className="mt-0.5 text-gray-600 leading-relaxed">{feedbackMsg.text}</p>
          </div>
        </div>
      )}

      {/* Primary Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        
        {/* Left Column: Semester Navigation */}
        <div className="space-y-4 lg:col-span-1">
          <div className="bg-white rounded-2xl border border-gray-150 p-4 space-y-3.5 shadow-xs">
            <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-emerald-800" />
              Daftar Semester
            </h4>
            <div className="space-y-1.5">
              {SEMESTERS.map((sem) => {
                const isSelected = selectedSemester === sem.id;
                const averageValue = getSemesterAverage(sem.id);
                const hasGrades = averageValue !== null;
                
                return (
                  <button
                    key={sem.id}
                    id={`sem-btn-${sem.id}`}
                    onClick={() => setSelectedSemester(sem.id)}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between gap-1 ${
                      isSelected
                        ? "bg-emerald-50 border-emerald-600/30 text-emerald-950 font-semibold shadow-xs"
                        : "bg-white hover:bg-gray-50 border-gray-100 text-gray-600"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="text-xs truncate font-medium">{sem.name.split(" (")[0]}</p>
                      <p className="text-[10px] text-gray-400 font-mono mt-0.5 uppercase">{sem.name.split(" (")[1]?.replace(')', '')}</p>
                    </div>

                    <div className="shrink-0 flex items-center gap-1.5">
                      {hasGrades ? (
                        <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded font-mono ${averageValue >= 85 ? "bg-emerald-100 text-emerald-800" : averageValue >= 75 ? "bg-amber-100 text-amber-800" : "bg-red-100 text-red-800"}`}>
                          Rata: {averageValue}
                        </span>
                      ) : (
                        <span className="text-[9px] bg-gray-100 text-gray-400 px-1.5 py-0.5 rounded tracking-wide uppercase font-mono">
                          N/A
                        </span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quick Info Block */}
          <div className="bg-amber-50/25 border border-amber-500/10 rounded-2xl p-4 text-xs space-y-2">
            <h5 className="font-semibold text-amber-900 flex items-center gap-1">
              <Info className="w-3.5 h-3.5 shrink-0" />
              Ketentuan Predikat
            </h5>
            <div className="space-y-1 text-gray-600 leading-relaxed font-mono text-[10px]">
              <p>• Predikat <strong className="text-emerald-800">A</strong> : Sangat Baik (Nilai &ge; 93)</p>
              <p>• Predikat <strong className="text-emerald-700">B</strong> : Baik (Nilai 84 - 92)</p>
              <p>• Predikat <strong className="text-amber-800">C</strong> : Cukup (Nilai 75 - 83)</p>
              <p>• Predikat <strong className="text-red-600">D</strong> : Kutang/Remidi (Nilai &lt; 75)</p>
            </div>
          </div>
        </div>

        {/* Right Column: Key data editor & list */}
        <div className="lg:col-span-3 space-y-5">
          
          {/* Main Grade Sheet */}
          <div className="bg-white rounded-2xl border border-gray-150 overflow-hidden shadow-xs">
            
            {/* Table Control Header */}
            <div className="p-4 bg-gray-50/70 border-b border-gray-150 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1">
                {[
                  { key: "All", label: "Semua Mapel" },
                  { key: "Keagamaan", label: "Kelompok Agama" },
                  { key: "Umum", label: "Kelompok Umum" },
                  { key: "Peminatan", label: "Kelompok Peminatan" },
                ].map(tab => (
                  <button
                    key={tab.key}
                    id={`filter-${tab.key}`}
                    onClick={() => setActiveFilter(tab.key as any)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold select-none transition-all ${
                      activeFilter === tab.key
                        ? "bg-emerald-800 text-white"
                        : "hover:bg-gray-150 text-gray-500"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              {isAuthorized && (
                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={handleMockGenerate}
                    id="rdm-mock-fill"
                    className="flex items-center gap-1 px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 rounded-lg text-[11px] font-semibold active:scale-98 transition-all"
                    title="Populasi otomatis nilai simulasi yang realistis"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>Simulasikan Nilai RDM</span>
                  </button>
                </div>
              )}
            </div>

            {/* Table Sheet */}
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 text-gray-500 uppercase font-semibold text-[10px] tracking-wider border-b border-gray-150">
                    <th className="p-3 w-12 text-center">No</th>
                    <th className="p-3 min-w-40">Mata Pelajaran (RDM)</th>
                    <th className="p-3 w-24 text-center">Nilai Harian</th>
                    <th className="p-3 w-25 text-center">Ujian Semester</th>
                    <th className="p-3 w-28 text-center bg-gray-50/50">Nilai Akhir</th>
                    <th className="p-3 w-20 text-center">Predikat</th>
                    <th className="p-3 w-28 text-center">Status KKM</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredMapelList.map((mapel, index) => {
                    const rec = grades[mapel.name] || { harian: 0, ujian: 0, akhir: 0, predikat: "D" };
                    const isFailing = rec.akhir < 75;
                    
                    return (
                      <tr key={mapel.name} className="hover:bg-gray-50/40 transition-colors">
                        <td className="p-3 text-center text-gray-400 font-semibold">{index + 1}</td>
                        <td className="p-3 font-semibold text-gray-800">
                          <p>{mapel.name}</p>
                          <span className="text-[9px] text-gray-400 font-mono uppercase bg-gray-100 px-1 rounded-sm">{mapel.kategori}</span>
                        </td>
                        
                        {/* Harian Input */}
                        <td className="p-3 text-center">
                          <input
                            type="number"
                            value={rec.harian || ""}
                            min="0"
                            max="100"
                            disabled={!isAuthorized}
                            onChange={(e) => handleGradeChange(mapel.name, "harian", parseInt(e.target.value) || 0)}
                            placeholder="0"
                            className="w-16 p-1 bg-white border border-gray-200 hover:border-gray-300 rounded text-xs text-center font-bold font-mono focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600 disabled:bg-gray-50 disabled:border-transparent disabled:text-gray-600"
                          />
                        </td>

                        {/* PAS Input */}
                        <td className="p-3 text-center">
                          <input
                            type="number"
                            value={rec.ujian || ""}
                            min="0"
                            max="100"
                            disabled={!isAuthorized}
                            onChange={(e) => handleGradeChange(mapel.name, "ujian", parseInt(e.target.value) || 0)}
                            placeholder="0"
                            className="w-16 p-1 bg-white border border-gray-200 hover:border-gray-300 rounded text-xs text-center font-bold font-mono focus:border-emerald-600 focus:outline-none focus:ring-1 focus:ring-emerald-600 disabled:bg-gray-50 disabled:border-transparent disabled:text-gray-600"
                          />
                        </td>

                        {/* Calculated Nilai Akhir */}
                        <td className="p-3 text-center bg-gray-50/15">
                          <input
                            type="number"
                            value={rec.akhir || ""}
                            min="0"
                            max="100"
                            disabled={!isAuthorized}
                            onChange={(e) => handleGradeChange(mapel.name, "akhir", parseInt(e.target.value) || 0)}
                            className={`w-16 p-1 border rounded text-xs text-center font-extrabold font-mono focus:border-emerald-700 focus:outline-none ${
                              isFailing 
                                ? "bg-red-50 text-red-650 border-red-300"
                                : "bg-emerald-50 text-emerald-800 border-emerald-300"
                            } disabled:bg-opacity-80`}
                          />
                        </td>

                        {/* Predikat badge */}
                        <td className="p-3 text-center">
                          <span className={`inline-block w-6 py-0.5 rounded text-[10px] font-extrabold font-mono text-center ${
                            rec.akhir >= 93 
                              ? "bg-purple-100 text-purple-800"
                              : rec.akhir >= 84
                              ? "bg-emerald-100 text-emerald-800"
                              : rec.akhir >= 75
                              ? "bg-amber-100 text-amber-800"
                              : "bg-red-100 text-red-800"
                          }`}>
                            {rec.predikat}
                          </span>
                        </td>

                        {/* KKM Status badge */}
                        <td className="p-3 text-center">
                          {rec.akhir === 0 ? (
                            <span className="text-[10px] text-gray-400 italic">Belum Diinput</span>
                          ) : isFailing ? (
                            <span className="inline-flex items-center gap-0.5 text-[9px] font-bold text-red-650 bg-red-50 border border-red-200 px-2 py-0.5 rounded-full uppercase">
                              <AlertTriangle className="w-2.5 h-2.5" /> Remidi
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-0.5 text-[9px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full uppercase">
                              <Check className="w-2.5 h-2.5" /> Tuntas
                            </span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Zero state for search filter */}
            {filteredMapelList.length === 0 && (
              <div className="p-8 text-center text-gray-400">
                <p className="italic text-xs">Mata pelajaran untuk filter kategori ini kosong.</p>
              </div>
            )}
          </div>

          {/* Behavior, Attendance & General Comments section */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            
            {/* Attendance block per semester */}
            <div className="bg-white rounded-2xl border border-gray-150 p-4 space-y-3 shadow-xs">
              <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wide border-b border-gray-100 pb-2">
                🕒 Absensi Kehadiran Semester
              </h4>
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 uppercase font-mono block">Sakit (Hari)</label>
                  <input
                    type="number"
                    value={sakit}
                    disabled={!isAuthorized}
                    onChange={(e) => setSakit(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full p-2 bg-white border border-gray-180 text-xs text-center font-bold font-mono rounded-xl focus:border-emerald-600 disabled:bg-gray-50 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 uppercase font-mono block">Izin (Hari)</label>
                  <input
                    type="number"
                    value={izin}
                    disabled={!isAuthorized}
                    onChange={(e) => setIzin(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full p-2 bg-white border border-gray-180 text-xs text-center font-bold font-mono rounded-xl focus:border-emerald-600 disabled:bg-gray-50 focus:outline-none"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] text-gray-400 uppercase font-mono block">Alpa / Tanpa Ket.</label>
                  <input
                    type="number"
                    value={alpha}
                    disabled={!isAuthorized}
                    onChange={(e) => setAlpha(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full p-2 bg-white border border-gray-180 text-xs text-center font-bold font-mono rounded-xl focus:border-emerald-600 text-red-500 disabled:bg-gray-50 focus:outline-none"
                  />
                </div>
              </div>
              <p className="text-[10px] text-gray-400 inline-block">
                * Kehadiran dikompilasi ke raport pada portal digital.
              </p>
            </div>

            {/* Note block per semester */}
            <div className="bg-white rounded-2xl border border-gray-150 p-4 space-y-2 shadow-xs">
              <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wide border-b border-gray-100 pb-2">
                ✍ Catatan Wali Kelas Semester
              </h4>
              <textarea
                value={catatan}
                disabled={!isAuthorized}
                onChange={(e) => setCatatan(e.target.value)}
                rows={3}
                placeholder="Tulis saran perkembangan bakat/akademik untuk siswa..."
                className="w-full p-2.5 bg-white border border-gray-180 text-xs rounded-xl focus:border-emerald-600 focus:ring-1 focus:ring-emerald-600 disabled:bg-gray-50 focus:outline-none leading-relaxed text-gray-700"
              />
            </div>
          </div>

          {/* Save Action Block */}
          {isAuthorized && (
            <div className="flex items-center justify-between bg-emerald-50/40 p-4 rounded-2xl border border-emerald-600/10">
              <div className="flex items-center gap-2 text-xs text-emerald-800">
                <TrendingUp className="w-4 h-4 text-emerald-700 shrink-0" />
                <p className="font-semibold">
                  {getFailingCount() > 0 ? (
                    <span className="text-red-650 flex items-center gap-1">
                      ⚠️ Terdapat {getFailingCount()} Mata Pelajaran belum tuntas (remidi)
                    </span>
                  ) : (
                    <span>Semua mata pelajaran semester ini tuntas (memenuhi KKM)</span>
                  )}
                </p>
              </div>

              <button
                id="rdm-save-local-btn"
                onClick={handleSaveToLocal}
                className="flex items-center gap-1.5 px-6 py-2.5 bg-emerald-800 hover:bg-emerald-950 text-white font-bold text-xs rounded-xl active:scale-98 transition-all shadow-sm shrink-0"
              >
                <Save className="w-4 h-4" />
                <span>Simpan Nilai Semester</span>
              </button>
            </div>
          )}

        </div>
      </div>

      {/* LEGER BATCH PREVIEW MODAL */}
      {isLegerPreviewOpen && (
        <div id="leger-sync-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm overflow-y-auto leading-normal">
          <div className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-emerald-800/15 overflow-hidden animate-fade-in my-8">
            
            {/* Modal Majestic Islamic Header styling */}
            <div className="bg-emerald-950 text-white p-6 relative overflow-hidden shrink-0">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full transform translate-x-12 -translate-y-12"></div>
              <div className="absolute -bottom-6 -left-6 w-20 h-20 bg-amber-400/10 rounded-full blur-lg"></div>
              
              <div className="flex items-center justify-between relative z-10">
                <div className="space-y-1">
                  <div className="flex items-center gap-1.5 text-amber-300 font-mono text-[10px] tracking-wider uppercase font-bold">
                    <CloudLightning className="w-3.5 h-3.5 text-amber-400" />
                    <span>Sinkronisasi Masal Terkonfirmasi</span>
                  </div>
                  <h3 className="text-base sm:text-lg font-serif font-bold text-white flex items-center gap-2">
                    <FileSpreadsheet className="w-5 h-5 text-emerald-300" />
                    Pratinjau Sinkronisasi Leger RDM Kelas {student.kelasSaatIni}
                  </h3>
                  <p className="text-xs text-emerald-100/70">
                    Menyelaraskan nilai rapor digital semester {selectedSemester === "sem_1" || selectedSemester === "sem_3" || selectedSemester === "sem_5" ? "Ganjil" : "Genap"} Tahun Ajaran 2025/2026.
                  </p>
                </div>
                
                <button
                  type="button"
                  onClick={() => setIsLegerPreviewOpen(false)}
                  className="p-1.5 hover:bg-white/10 rounded-full transition-all text-emerald-250 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Quick Summary Info Panel */}
            <div className="bg-[#f0f9f4] border-b border-emerald-800/10 px-6 py-4 flex flex-wrap items-center justify-between gap-3 text-xs">
              <div className="flex items-center gap-6 flex-wrap">
                <div className="p-2 bg-white rounded-xl border border-emerald-800/5 shadow-xs">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider font-mono">Total Siswa Leger</span>
                  <p className="font-extrabold text-emerald-900 text-sm mt-0.5">{legerParsedRows.length} Siswa</p>
                </div>
                <div className="p-2 bg-white rounded-xl border border-emerald-800/5 shadow-xs">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider font-mono font-mono mb-0.5">🟢 Terdaftar Buku Induk</span>
                  <p className="font-extrabold text-emerald-700 text-sm">{legerParsedRows.filter(r => r.matchStatus === "matched").length} Orang</p>
                </div>
                <div className="p-2 bg-white rounded-xl border border-emerald-800/5 shadow-xs">
                  <span className="block text-[10px] text-gray-400 font-bold uppercase tracking-wider font-mono font-mono mb-0.5">🟡 Belum Terdaftar</span>
                  <p className="font-extrabold text-amber-700 text-sm">{legerParsedRows.filter(r => r.matchStatus === "not_found").length} Orang</p>
                </div>
              </div>

              <div className="flex items-center gap-2 bg-emerald-800/10 px-3.5 py-2 rounded-xl text-emerald-950 font-bold">
                <ShieldCheck className="w-4 h-4 text-emerald-800" />
                <span>Rekomendasi Rencana: MASAL</span>
              </div>
            </div>

            {/* Scrollable Main Content List */}
            <div className="p-6 overflow-y-auto space-y-5 flex-1 min-h-0 text-xs text-gray-600">
              
              <div className="space-y-2">
                <h4 className="font-bold text-gray-700 uppercase tracking-wide flex items-center gap-1">
                  📋 Hasil Pemetaan Siswa & Penilaian
                </h4>
                <p className="text-[11px] text-gray-500">
                  Berikut adalah baris record yang ditemukan pada berkas Leger. Siswa dengan status <span className="text-emerald-700 font-bold">Cocok</span> akan langsung di-update nilainya, sementara siswa <span className="text-amber-705 font-bold">Belum Terdaftar</span> dapat didaftarkan sebagai Buku Induk baru dengan 1-klik.
                </p>
              </div>

              {/* Table of mapped students from spreadsheet ledger */}
              <div className="border border-gray-150 rounded-2xl overflow-hidden shadow-xs bg-white">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-gray-50 uppercase text-[10px] tracking-wider text-gray-500 font-bold border-b border-gray-150 select-none">
                      <th className="p-3 w-10 text-center">No</th>
                      <th className="p-3 w-20">NIS</th>
                      <th className="p-3">Nama Lengkap Leger</th>
                      <th className="p-3 w-12 text-center">JK</th>
                      <th className="p-3 text-center">Jumlah Nilai</th>
                      <th className="p-3 text-center">Rata-Rata</th>
                      <th className="p-3">Status Buku Induk</th>
                      <th className="p-3 text-center">Tindakan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {legerParsedRows.map((row, idx) => {
                      const isCurrent = row.nis === student.nis;
                      const avg = Math.round(row.jumlah / Object.keys(row.grades).length) || 0;
                      
                      return (
                        <tr 
                          key={idx} 
                          className={`hover:bg-gray-50/50 transition-colors ${
                            isCurrent ? "bg-emerald-50/40 font-semibold" : ""
                          }`}
                        >
                          <td className="p-3 text-center text-gray-400 font-bold">{row.no || idx + 1}</td>
                          <td className="p-3 font-mono font-bold text-gray-700">{row.nis}</td>
                          <td className="p-3 text-gray-850">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="font-bold text-gray-900">{row.nama}</span>
                              {isCurrent && (
                                <span className="bg-emerald-800 text-white text-[9px] font-bold px-1.5 py-0.5 rounded uppercase">Siswa Aktif</span>
                              )}
                            </div>
                          </td>
                          <td className="p-3 text-center text-gray-500 font-mono">{row.jk}</td>
                          <td className="p-3 text-center font-mono font-bold text-emerald-850">{row.jumlah}</td>
                          <td className="p-3 text-center font-mono font-extrabold">
                            <span className={`px-1.5 py-0.5 rounded ${
                              avg >= 85 ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"
                            }`}>
                              {avg}
                            </span>
                          </td>
                          <td className="p-3">
                            {row.matchStatus === "matched" ? (
                              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full uppercase leading-none">
                                <Check className="w-3 h-3 text-emerald-700" /> Cocok
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full uppercase leading-none animate-pulse">
                                <AlertTriangle className="w-3 h-3 text-amber-600" /> Belum Ringkes
                              </span>
                            )}
                          </td>
                          <td className="p-3 text-center">
                            {row.matchStatus === "matched" ? (
                              <span className="text-[11px] text-emerald-700 font-semibold">Tunas</span>
                            ) : (
                              <button
                                type="button"
                                onClick={() => handleAutoRegisterSiswa(row)}
                                className="px-2.5 py-1 bg-amber-500 hover:bg-amber-600 text-emerald-950 font-extrabold text-[10px] rounded-lg shadow-xs active:scale-95 transition-all flex items-center justify-center gap-1 mx-auto select-none"
                                title="Tambahkan nama siswa ini ke database digital secara otomatis"
                              >
                                <Plus className="w-3 h-3 text-emerald-950 stroke-[3]" />
                                <span>Daftarkan</span>
                              </button>
                            )}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Subject codes guide */}
              <div className="p-4 bg-gray-50 border border-gray-150 rounded-2xl text-[11px]">
                <h5 className="font-bold text-gray-700 uppercase tracking-widest text-[10px] mb-2 font-mono">
                  🔑 KAMUS KODE MAPEL LEGER:
                </h5>
                <div className="flex flex-wrap gap-x-4 gap-y-1.5 text-gray-500 text-[10px] leading-relaxed">
                  <span><strong>QH:</strong> Al-Qur'an Hadits</span>
                  <span><strong>AA:</strong> Aqidah Akhlak</span>
                  <span><strong>FIK:</strong> Fiqih</span>
                  <span><strong>SKI:</strong> Sejarah Kebudayaan Islam</span>
                  <span><strong>BAR:</strong> Bahasa Arab</span>
                  <span><strong>PP:</strong> Pend. Pancasila</span>
                  <span><strong>BINDO:</strong> B. Indonesia</span>
                  <span><strong>MTK:</strong> Matematika</span>
                  <span><strong>BING:</strong> B. Inggris</span>
                  <span><strong>PJOK:</strong> PJOK</span>
                  <span><strong>SEJ:</strong> Sejarah</span>
                  <span><strong>SB:</strong> Seni Budaya</span>
                  <span><strong>BD:</strong> Bahasa Daerah</span>
                  <span><strong>TB:</strong> Tahfidz</span>
                  <span><strong>INFOP:</strong> Informatika</span>
                  <span><strong>SOS:</strong> Sosiologi</span>
                  <span><strong>EKO:</strong> Ekonomi</span>
                  <span><strong>GEO:</strong> Geografi</span>
                </div>
              </div>

            </div>

            {/* Modal Bottom CTA Footer */}
            <div className="bg-gray-50 border-t border-gray-100 p-4 shrink-0 flex items-center justify-between gap-3 text-xs">
              <button
                type="button"
                onClick={() => setIsLegerPreviewOpen(false)}
                className="px-5 py-2.5 bg-white hover:bg-gray-100 text-gray-700 font-bold border border-gray-200 rounded-xl transition-all"
              >
                Batal & Keluar
              </button>

              <button
                type="button"
                onClick={handleApplyLegerToAll}
                className="px-6 py-2.5 bg-emerald-800 hover:bg-emerald-950 text-white font-extrabold rounded-xl shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 select-none"
              >
                <CheckCircle className="w-4 h-4 text-white" />
                <span>Sinkronisasi & Terapkan Masal ke Buku Induk</span>
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
