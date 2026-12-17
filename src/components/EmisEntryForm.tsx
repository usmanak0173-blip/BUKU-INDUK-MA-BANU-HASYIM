/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { Siswa, User, UserRole, DataKelas } from "../types";
import { 
  FileSpreadsheet, 
  UploadCloud, 
  RefreshCw, 
  Plus, 
  Check, 
  AlertCircle, 
  Download, 
  Sparkles, 
  Info, 
  Save, 
  Database,
  ArrowRight,
  ClipboardCheck,
  CheckCircle2,
  Trash2
} from "lucide-react";

interface EmisEntryFormProps {
  siswaList: Siswa[];
  classesList: DataKelas[];
  currentUser: User;
  onBulkImport: (newStudents: Siswa[]) => void;
  onAddLog: (action: string, desc: string) => void;
}

export default function EmisEntryForm({
  siswaList,
  classesList,
  currentUser,
  onBulkImport,
  onAddLog
}: EmisEntryFormProps) {
  const [activeTab, setActiveTab] = useState<"manual" | "upload" | "sync">("manual");
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Simulated EMIS Database Staging for Manual Template Entry
  const [manualForm, setManualForm] = useState({
    nisn: "",
    nis: "",
    namaLengkap: "",
    jenisKelamin: "Laki-laki" as "Laki-laki" | "Perempuan",
    tempatLahir: "",
    tanggalLahir: "",
    nik: "",
    namaAyah: "",
    namaIbu: "",
    kelasRombel: "X-A",
    kurikulum: "Merdeka" as "K13" | "Merdeka"
  });

  // Bulk staging rows
  const [stagingList, setStagingList] = useState<Siswa[]>([]);
  const [apiLogs, setApiLogs] = useState<string[]>([]);
  const [isApiLoading, setIsApiLoading] = useState(false);

  // Validation States for manual entry
  const [validations, setValidations] = useState({
    nisn: true,
    nik: true,
    nis: true,
    nama: true
  });

  // Change handlers
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setManualForm(prev => ({ ...prev, [name]: value }));

    // Real-time simple validation matching Kemenag standards
    if (name === "nisn") {
      setValidations(prev => ({ ...prev, nisn: value.length === 10 && /^\d+$/.test(value) }));
    } else if (name === "nik") {
      setValidations(prev => ({ ...prev, nik: value.length === 16 && /^\d+$/.test(value) }));
    } else if (name === "nis") {
      setValidations(prev => ({ ...prev, nis: value.length >= 4 && /^\d+$/.test(value) }));
    } else if (name === "namaLengkap") {
      setValidations(prev => ({ ...prev, nama: value.trim().length > 3 }));
    }
  };

  // Pre-fill demo values to let users try the feature quickly!
  const loadDemoManualData = () => {
    // Generate randomized correct numeric fields
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    setManualForm({
      nisn: `009123${randomSuffix}`,
      nis: `249${Math.floor(10 + Math.random() * 89)}`,
      namaLengkap: [
        "M. Faiz Al-Kahfi",
        "Zahra Amelia Putri",
        "Ibnu Sina Ar-Razi",
        "Raudhatul Jannah",
        "Luqman Hakim Jombang"
      ][Math.floor(Math.random() * 5)],
      jenisKelamin: Math.random() > 0.5 ? "Laki-laki" : "Perempuan",
      tempatLahir: "Jombang",
      tanggalLahir: "2009-04-18",
      nik: `351701180409${randomSuffix}`,
      namaAyah: "HM. Busyro Al-Karim",
      namaIbu: "Hj. Mutmainnah",
      kelasRombel: classesList[0]?.namaKelas || "X-A",
      kurikulum: "Merdeka"
    });
    setValidations({
      nisn: true,
      nik: true,
      nis: true,
      nama: true
    });
    setSuccessMessage("Kuesioner template EMIS 4.0 berhasil diisi data contoh otomatis!");
    setTimeout(() => setSuccessMessage(""), 3500);
  };

  // Convert Form state into valid App-level Siswa format
  const convertFormToSiswa = (form: typeof manualForm): Siswa => {
    return {
      id: `emis_manual_${Date.now()}`,
      nis: form.nis,
      nisn: form.nisn,
      namaLengkap: form.namaLengkap,
      namaPanggilan: form.namaLengkap.split(" ")[0] || form.namaLengkap,
      jenisKelamin: form.jenisKelamin,
      tempatLahir: form.tempatLahir || "Jombang",
      tanggalLahir: form.tanggalLahir || "2009-01-01",
      nik: form.nik,
      agama: "Islam",
      kewaganegaraan: "WNI",
      anakKe: 1,
      jumlahSaudara: 2,
      bahasaSehariHari: "Bahasa Indonesia",
      hobi: "Membaca",
      citaCita: "Guru / Ustadz",
      golonganDarah: "B",
      tinggiBadan: 165,
      beratBadan: 54,
      fotoUrl: form.jenisKelamin === "Laki-laki"
        ? "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200"
        : "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200",
      kelasSaatIni: form.kelasRombel,
      statusSiswa: "Aktif",
      alamat: {
        jalan: "Jl. Pesantren No. 1",
        rtRw: "01/01",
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
        ayah: {
          nama: form.namaAyah || "Nama Ayah",
          nik: "",
          tempatLahir: "",
          tanggalLahir: "",
          pendidikan: "SLTA",
          pekerjaan: "Wiraswasta",
          penghasilan: "Rp 2.000.000",
          noHp: ""
        },
        ibu: {
          nama: form.namaIbu || "Nama Ibu",
          nik: "",
          tempatLahir: "",
          tanggalLahir: "",
          pendidikan: "SLTA",
          pekerjaan: "IRT",
          penghasilan: "Tidak Berpenghasilan",
          noHp: ""
        }
      },
      riwayatPendidikan: {
        asalSekolah: "Madrasah Tsanawiyah Setingkat",
        npsnAsal: "",
        noIjazah: "",
        noSkhun: "",
        tahunLulus: "2025",
        tanggalMasuk: "2025-07-15",
        jalurPenerimaan: "Reguler",
        kelasAwal: form.kelasRombel,
        jurusanPeminatan: "Umum",
        tahunPelajaranMasuk: "2025/2026"
      },
      kurikulumType: form.kurikulum,
      dokumen: [],
      prestasi: [],
      organisasi: { osis: false, pramuka: true, pmr: false, paskibra: false, ippnu: false, lainnya: "" },
      mutasi: { jenis: "Tidak Ada", noSurat: "", tanggal: "", alasan: "" }
    };
  };

  // Add individual student to staging list
  const addManualToStaging = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Final validations
    const isNisnValid = manualForm.nisn.length === 10 && /^\d+$/.test(manualForm.nisn);
    const isNikValid = manualForm.nik.length === 16 && /^\d+$/.test(manualForm.nik);
    const isNisValid = manualForm.nis.length >= 4 && /^\d+$/.test(manualForm.nis);
    const isNamaValid = manualForm.namaLengkap.trim().length > 3;

    setValidations({
      nisn: isNisnValid,
      nik: isNikValid,
      nis: isNisValid,
      nama: isNamaValid
    });

    if (!isNisnValid || !isNikValid || !isNisValid || !isNamaValid) {
      setErrorMessage("Mohon koreksi kolom yang ditandai merah agar sesuai standardisasi EMIS 4.0 Kemenag RI.");
      return;
    }

    // Check duplicates in system
    const isDuplicate = siswaList.some(s => s.nis === manualForm.nis || s.nisn === manualForm.nisn);
    const isAlreadyInStaging = stagingList.some(s => s.nis === manualForm.nis || s.nisn === manualForm.nisn);

    if (isDuplicate) {
      setErrorMessage(`Siswa dengan NIS ${manualForm.nis} atau NISN ${manualForm.nisn} sudah terdaftar di Buku Induk Digital!`);
      return;
    }

    if (isAlreadyInStaging) {
      setErrorMessage(`Siswa dengan NIS ${manualForm.nis} atau NISN ${manualForm.nisn} sudah ada di tabel staging sementara!`);
      return;
    }

    const newStudentObj = convertFormToSiswa(manualForm);
    setStagingList(prev => [newStudentObj, ...prev]);
    setErrorMessage("");
    setSuccessMessage(`Berhasil menstaging 1 siswa: ${manualForm.namaLengkap}. Siap disimpan!`);
    
    // Clear manual form (except class & kurikulum for easier next entry)
    setManualForm(prev => ({
      ...prev,
      nisn: "",
      nis: "",
      namaLengkap: "",
      nik: "",
      namaAyah: "",
      namaIbu: "",
      tanggalLahir: ""
    }));

    setTimeout(() => setSuccessMessage(""), 3500);
  };

  // Trigger Excel format CSV downlaod
  const downloadEmisTemplate = () => {
    const headers = "No,NISN,NIS,Nama_Lengkap,Jenis_Kelamin,Tempat_Lahir,Tanggal_Lahir,NIK,Nama_Ayah,Nama_Ibu,Kelas_Rombel,Kurikulum\n";
    const exampleRow = "1,0091239981,24988,Zahra Nabihah,Perempuan,Jombang,2009-08-15,3517011508090004,Achmad Shodiq,Aisyah Aminah,X-A,Merdeka\n";
    
    const blob = new Blob([headers + exampleRow], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `Template_Entri_EMIS_BanuHasyim.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    onAddLog("Download Template EMIS", "Operator mengunduh file spreadsheet template EMIS 4.0 format CSV.");
  };

  // Simulate Load Excel File EMIS Banu Hasyim
  const loadDemoExcelData = () => {
    const demoRows: Siswa[] = [
      {
        id: "emis_xls_temp_1",
        nis: "24991",
        nisn: "0091238801",
        namaLengkap: "Muhammad Hilmy Zidan",
        namaPanggilan: "Hilmy",
        jenisKelamin: "Laki-laki",
        tempatLahir: "Madiun",
        tanggalLahir: "2009-05-14",
        nik: "3517011405090003",
        agama: "Islam",
        kewaganegaraan: "WNI",
        anakKe: 2,
        jumlahSaudara: 1,
        bahasaSehariHari: "Bahasa Indonesia",
        hobi: "Kaligrafi",
        citaCita: "Arsitek",
        golonganDarah: "A",
        tinggiBadan: 162,
        beratBadan: 51,
        fotoUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200",
        kelasSaatIni: "X-A",
        statusSiswa: "Aktif",
        alamat: {
          jalan: "Jl. Merdeka No. 9", rtRw: "02/02", desaKelurahan: "Tembelang", kecamatan: "Tembelang", kabupatenKota: "Jombang", provinsi: "Jawa Timur", kodePos: "61482", koordinat: "", statusTinggal: "Pondok", jarakSekolah: "< 1 km"
        },
        orangTua: {
          ayah: { nama: "Achmad Yusuf", nik: "", tempatLahir: "", tanggalLahir: "", pendidikan: "S1", pekerjaan: "Guru", penghasilan: "Rp 3.000.000", noHp: "" },
          ibu: { nama: "Siti Masitoh", nik: "", tempatLahir: "", tanggalLahir: "", pendidikan: "SLTA", pekerjaan: "IRT", penghasilan: "Tidak Berpenghasilan", noHp: "" }
        },
        riwayatPendidikan: {
          asalSekolah: "SMPN 2 Jombang", npsnAsal: "", noIjazah: "DN-05/001", noSkhun: "", tahunLulus: "2025", tanggalMasuk: "2025-07-15", jalurPenerimaan: "Reguler", kelasAwal: "X-A", jurusanPeminatan: "Umum", tahunPelajaranMasuk: "2025/2026"
        },
        kurikulumType: "Merdeka",
        dokumen: [],
        prestasi: [],
        organisasi: { osis: false, pramuka: true, pmr: false, paskibra: false, ippnu: false, lainnya: "" },
        mutasi: { jenis: "Tidak Ada", noSurat: "", tanggal: "", alasan: "" }
      },
      {
        id: "emis_xls_temp_2",
        nis: "24992",
        nisn: "0091238802",
        namaLengkap: "Farah Nur Azizah",
        namaPanggilan: "Farah",
        jenisKelamin: "Perempuan",
        tempatLahir: "Surabaya",
        tanggalLahir: "2009-12-01",
        nik: "3517014112090001",
        agama: "Islam",
        kewaganegaraan: "WNI",
        anakKe: 1,
        jumlahSaudara: 2,
        bahasaSehariHari: "Bahasa Indonesia",
        hobi: "Membaca",
        citaCita: "Apoteker",
        golonganDarah: "O",
        tinggiBadan: 154,
        beratBadan: 44,
        fotoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200",
        kelasSaatIni: "X-A",
        statusSiswa: "Aktif",
        alamat: {
          jalan: "Nadhlatul Ulama No. 34", rtRw: "01/04", desaKelurahan: "Sari Mulya", kecamatan: "Tembelang", kabupatenKota: "Jombang", provinsi: "Jawa Timur", kodePos: "61482", koordinat: "", statusTinggal: "Bersama Orang Tua", jarakSekolah: "2 km"
        },
        orangTua: {
          ayah: { nama: "Syamsuddin", nik: "", tempatLahir: "", tanggalLahir: "", pendidikan: "SLTA", pekerjaan: "Swasta", penghasilan: "Rp 2.500.000", noHp: "" },
          ibu: { nama: "Hj. Cholilah", nik: "", tempatLahir: "", tanggalLahir: "", pendidikan: "SLTA", pekerjaan: "Guru TPQ", penghasilan: "Rp 1.000.000", noHp: "" }
        },
        riwayatPendidikan: {
          asalSekolah: "MTs Banu Hasyim", npsnAsal: "20584215", noIjazah: "DN-05/002", noSkhun: "", tahunLulus: "2025", tanggalMasuk: "2025-07-15", jalurPenerimaan: "Reguler", kelasAwal: "X-A", jurusanPeminatan: "Umum", tahunPelajaranMasuk: "2025/2026"
        },
        kurikulumType: "Merdeka",
        dokumen: [],
        prestasi: [],
        organisasi: { osis: true, pramuka: false, pmr: false, paskibra: false, ippnu: true, lainnya: "" },
        mutasi: { jenis: "Tidak Ada", noSurat: "", tanggal: "", alasan: "" }
      }
    ];

    // Filter duplicate to prevent staging collision
    const validRows = demoRows.filter(nr => 
      !siswaList.some(s => s.nis === nr.nis || s.nisn === nr.nisn) &&
      !stagingList.some(s => s.nis === nr.nis || s.nisn === nr.nisn)
    );

    if (validRows.length === 0) {
      setErrorMessage("Semua data santri dari berkas Excel simulasi ini ternyata sudah masuk ke Buku Induk!");
      return;
    }

    setStagingList(prev => [...validRows, ...prev]);
    setSuccessMessage(`Berhasil menstaging ${validRows.length} santri baru dari berkas XLS EMIS 4.0!`);
    setTimeout(() => setSuccessMessage(""), 3500);
  };

  // Drag and drop CSV Parser Handler
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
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
            const nisn = parts[1]?.trim();
            const nis = parts[2]?.trim();
            const nama = parts[3]?.trim();
            const jk = (parts[4]?.trim() as "Laki-laki" | "Perempuan") || "Laki-laki";
            const tempatLahir = parts[5]?.trim() || "Jombang";
            const tanggalLahir = parts[6]?.trim() || "2009-01-01";
            const nik = parts[7]?.trim();
            const ayahNama = parts[8]?.trim() || "Nama Ayah";
            const ibuNama = parts[9]?.trim() || "Nama Ibu";
            const rombel = parts[10]?.trim() || "X-A";
            const kurikulum = (parts[11]?.trim() as "K13" | "Merdeka") || "Merdeka";
            
            if (nis && nisn && nama) {
              parsed.push({
                id: `uploaded_emis_${Date.now()}_${i}`,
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
                golonganDarah: "B",
                tinggiBadan: 164,
                beratBadan: 54,
                fotoUrl: jk === "Laki-laki" 
                  ? "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200"
                  : "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200",
                kelasSaatIni: rombel,
                statusSiswa: "Aktif",
                alamat: {
                  jalan: "Jl. Pesantren Gg. 3", rtRw: "02/01", desaKelurahan: "Tembelang", kecamatan: "Tembelang", kabupatenKota: "Jombang", provinsi: "Jawa Timur", kodePos: "61482", koordinat: "", statusTinggal: "Bersama Orang Tua", jarakSekolah: "1-3 km"
                },
                orangTua: {
                  ayah: { nama: ayahNama, nik: "", tempatLahir: "", tanggalLahir: "", pendidikan: "SLTA", pekerjaan: "Wiraswasta", penghasilan: "Rp 2.000.000", noHp: "" },
                  ibu: { nama: ibuNama, nik: "", tempatLahir: "", tanggalLahir: "", pendidikan: "SLTA", pekerjaan: "IRT", penghasilan: "Tidak Berpenghasilan", noHp: "" }
                },
                riwayatPendidikan: {
                  asalSekolah: "MTs Setingkat", npsnAsal: "", noIjazah: "", noSkhun: "", tahunLulus: "2025", tanggalMasuk: "2025-07-15", jalurPenerimaan: "Reguler", kelasAwal: rombel, jurusanPeminatan: "Umum", tahunPelajaranMasuk: "2025/2026"
                },
                kurikulumType: kurikulum,
                dokumen: [],
                prestasi: [],
                organisasi: { osis: false, pramuka: true, pmr: false, paskibra: false, ippnu: false, lainnya: "" },
                mutasi: { jenis: "Tidak Ada", noSurat: "", tanggal: "", alasan: "" }
              });
            }
          }
        }
        
        if (parsed.length > 0) {
          // Filter duplicates to prevent duplication in staging
          const nonDuplicated = parsed.filter(np => 
            !siswaList.some(s => s.nis === np.nis || s.nisn === np.nisn) &&
            !stagingList.some(s => s.nis === np.nis || s.nisn === np.nisn)
          );
          
          if (nonDuplicated.length > 0) {
            setStagingList(prev => [...nonDuplicated, ...prev]);
            setSuccessMessage(`Berhasil menstaging ${nonDuplicated.length} santri baru dari berkas CSV EMIS!`);
          } else {
            setErrorMessage("Semua santri di dalam file CSV EMIS yang diunggah sudah terdaftar di database Buku Induk.");
          }
        } else {
          setErrorMessage("Isi berkas CSV EMIS tidak valid atau format kolom tidak sesuai.");
        }
      } catch (e) {
        setErrorMessage("Gagal mengurai file CSV. Pastikan pembatas kolom berupa koma.");
      }
    };
    reader.readAsText(file);
  };

  // Real-time API Service pulls simulation
  const fetchKemenagWebServiceEmis = () => {
    setIsApiLoading(true);
    setApiLogs([]);
    
    const messages = [
      "Mengontak REST WebService Gateway EMIS Pendis Kemenag...",
      "Otorisasi digital handshake berhasil [MA BANU HASYIM NODE PORT CR-9]",
      "Mengunduh manifest data profil rombel madrasah...",
      "Tarik otomatis biodata siswa baru lulusan MTs TA 2025/2026...",
      "Berhasil menarik 2 dossier data terenkripsi EMIS 4.0."
    ];
    
    messages.forEach((msg, idx) => {
      setTimeout(() => {
        setApiLogs(prev => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
        
        if (idx === messages.length - 1) {
          const apiSimResult: Siswa[] = [
            {
              id: "emis_api_pulled_1",
              nis: "24995",
              nisn: "0091217731",
              namaLengkap: "Muhammad Faizul Muttaqien",
              namaPanggilan: "Faizul",
              jenisKelamin: "Laki-laki",
              tempatLahir: "Jombang",
              tanggalLahir: "2009-02-12",
              nik: "3517011202090001",
              agama: "Islam",
              kewaganegaraan: "WNI",
              anakKe: 3,
              jumlahSaudara: 3,
              bahasaSehariHari: "Bahasa Jawa & Indonesia",
              hobi: "Rebana",
              citaCita: "Kyai/Ustadz",
              golonganDarah: "AB",
              tinggiBadan: 168,
              beratBadan: 53,
              fotoUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=200",
              kelasSaatIni: "X-B",
              statusSiswa: "Aktif",
              alamat: {
                jalan: "Jl. Kyai Mojo No. 12", rtRw: "01/01", desaKelurahan: "Ploso", kecamatan: "Ploso", kabupatenKota: "Jombang", provinsi: "Jawa Timur", kodePos: "61482", koordinat: "", statusTinggal: "Pondok", jarakSekolah: "2 km"
              },
              orangTua: {
                ayah: { nama: "KH. Anwar Shodiq", nik: "", tempatLahir: "", tanggalLahir: "", pendidikan: "S1", pekerjaan: "Guru Madin", penghasilan: "Rp 1.000.000", noHp: "" },
                ibu: { nama: "Nyai Hj. Hasanah", nik: "", tempatLahir: "", tanggalLahir: "", pendidikan: "SLTA", pekerjaan: "Guru TPQ", penghasilan: "Rp 500.000", noHp: "" }
              },
              riwayatPendidikan: {
                asalSekolah: "MTs Darul Ulum", npsnAsal: "20584200", noIjazah: "DN-05/8821", noSkhun: "", tahunLulus: "2025", tanggalMasuk: "2025-07-15", jalurPenerimaan: "Reguler", kelasAwal: "X-B", jurusanPeminatan: "Umum", tahunPelajaranMasuk: "2025/2026"
              },
              kurikulumType: "Merdeka",
              dokumen: [],
              prestasi: [],
              organisasi: { osis: false, pramuka: true, pmr: false, paskibra: false, ippnu: false, lainnya: "" },
              mutasi: { jenis: "Tidak Ada", noSurat: "", tanggal: "", alasan: "" }
            },
            {
              id: "emis_api_pulled_2",
              nis: "24996",
              nisn: "0091217732",
              namaLengkap: "Dwi Astutik",
              namaPanggilan: "Dwi",
              jenisKelamin: "Perempuan",
              tempatLahir: "Mojokerto",
              tanggalLahir: "2009-07-06",
              nik: "3517014607090002",
              agama: "Islam",
              kewaganegaraan: "WNI",
              anakKe: 1,
              jumlahSaudara: 1,
              bahasaSehariHari: "Bahasa Indonesia",
              hobi: "Menggambar",
              citaCita: "Dokter Gigi",
              golonganDarah: "O",
              tinggiBadan: 157,
              beratBadan: 46,
              fotoUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200",
              kelasSaatIni: "X-B",
              statusSiswa: "Aktif",
              alamat: {
                jalan: "Jl. Raya Brantas Gg. 1", rtRw: "04/05", desaKelurahan: "Kepuh", kecamatan: "Tembelang", kabupatenKota: "Jombang", provinsi: "Jawa Timur", kodePos: "61482", koordinat: "", statusTinggal: "Pondok", jarakSekolah: "1 km"
              },
              orangTua: {
                ayah: { nama: "Suparman", nik: "", tempatLahir: "", tanggalLahir: "", pendidikan: "SLTA", pekerjaan: "Swasta", penghasilan: "Rp 2.000.000", noHp: "" },
                ibu: { nama: "Umi Kulsum", nik: "", tempatLahir: "", tanggalLahir: "", pendidikan: "SLTA", pekerjaan: "IRT", penghasilan: "Tidak Berpenghasilan", noHp: "" }
              },
              riwayatPendidikan: {
                asalSekolah: "SMP Khadijah", npsnAsal: "20584711", noIjazah: "DN-05/8822", noSkhun: "", tahunLulus: "2025", tanggalMasuk: "2025-07-15", jalurPenerimaan: "Reguler", kelasAwal: "X-B", jurusanPeminatan: "Umum", tahunPelajaranMasuk: "2025/2026"
              },
              kurikulumType: "Merdeka",
              dokumen: [],
              prestasi: [],
              organisasi: { osis: true, pramuka: false, pmr: false, paskibra: false, ippnu: true, lainnya: "" },
              mutasi: { jenis: "Tidak Ada", noSurat: "", tanggal: "", alasan: "" }
            }
          ];

          // Filter duplicates before staging
          const nonDuplicated = apiSimResult.filter(ap => 
            !siswaList.some(s => s.nis === ap.nis || s.nisn === ap.nisn) &&
            !stagingList.some(s => s.nis === ap.nis || s.nisn === ap.nisn)
          );

          if (nonDuplicated.length > 0) {
            setStagingList(prev => [...nonDuplicated, ...prev]);
            setSuccessMessage(`Berhasil menarik ${nonDuplicated.length} biodata santri baru dari cloud portal EMIS!`);
          } else {
            setErrorMessage("Santri yang ditarik dari web service Kemenag semua sudah terdaftar.");
          }
          setIsApiLoading(false);
          setTimeout(() => setSuccessMessage(""), 3500);
        }
      }, (idx + 1) * 600);
    });
  };

  // Commit everything in the staging table to global database
  const commitStagingToDatabase = () => {
    if (stagingList.length === 0) return;

    onBulkImport(stagingList);
    onAddLog(
      "Sinkronisasi Bulk EMIS",
      `Berhasil mengintegrasikan ${stagingList.length} data biodata EMIS Kemenag baru ke dalam Buku Induk Digital secara serentak.`
    );

    setSuccessMessage(`Alhamdulillah, seluruh ${stagingList.length} data Santri EMIS berhasil masuk ke dalam Buku Induk Digital Madrasah!`);
    setStagingList([]);
    setTimeout(() => setSuccessMessage(""), 5000);
  };

  const removeStagedItem = (id: string, name: string) => {
    setStagingList(prev => prev.filter(s => s.id !== id));
    setSuccessMessage(`Data santri ${name} dihapus dari staging.`);
    setTimeout(() => setSuccessMessage(""), 3000);
  };

  return (
    <div className="p-6 bg-white rounded-3xl border border-gray-100 shadow-sm space-y-6">
      
      {/* Module Title */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-gray-100 pb-5">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-[#fffbeb] text-amber-900 border border-amber-305/40 text-[9px] font-bold tracking-widest px-2 py-0.5 rounded uppercase flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-600" /> Kemenag EMIS 4.0 Standardized
            </span>
            <span className="text-gray-400 text-xs font-mono">Status Node: Online</span>
          </div>
          <h2 className="text-xl font-serif font-bold text-gray-900 tracking-wide">
            Registrasi & Entri Buku Induk via EMIS 4.0
          </h2>
          <p className="text-xs text-gray-500 mt-1">
            Pilih metode entri yang paling mudah untuk meregistrasi santri baru langsung dari pangkalan data EMIS Kemenag RI.
          </p>
        </div>

        <button 
          onClick={downloadEmisTemplate}
          className="flex items-center gap-1 px-3.5 py-2 bg-emerald-50 hover:bg-emerald-100/80 text-emerald-800 text-xs font-bold rounded-xl active:scale-98 transition-all border border-emerald-305/10 shadow-sm"
        >
          <Download className="w-3.5 h-3.5" />
          <span>Download Template EMIS (CSV)</span>
        </button>
      </div>

      {/* Info Boxes */}
      {successMessage && (
        <div className="p-3.5 bg-emerald-50 border border-emerald-200 text-emerald-900 rounded-2xl flex items-center gap-3 text-xs font-semibold animate-pulse">
          <div className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-850 flex items-center justify-center text-xs font-bold">✓</div>
          <div>{successMessage}</div>
        </div>
      )}

      {errorMessage && (
        <div className="p-3.5 bg-rose-50 border border-rose-200 text-rose-900 rounded-2xl flex items-center gap-3 text-xs font-semibold animate-shake">
          <div className="w-6 h-6 rounded-full bg-rose-100 text-rose-800 flex items-center justify-center text-xs font-bold font-mono">!</div>
          <div>{errorMessage}</div>
        </div>
      )}

      {/* Main Mode Navigation Tabs Selector */}
      <div className="flex flex-wrap border-b border-gray-150 text-xs font-bold text-gray-400 gap-1">
        <button
          onClick={() => { setActiveTab("manual"); setErrorMessage(""); }}
          className={`pb-3 px-4 flex items-center gap-2 border-b-2 transition-all ${
            activeTab === "manual" ? "border-emerald-800 text-emerald-900" : "border-transparent hover:text-gray-600"
          }`}
        >
          <Plus className="w-3.5 h-3.5" />
          Entri Form Sesuai Kolom EMIS
        </button>
        
        <button
          onClick={() => { setActiveTab("upload"); setErrorMessage(""); }}
          className={`pb-3 px-4 flex items-center gap-2 border-b-2 transition-all ${
            activeTab === "upload" ? "border-emerald-800 text-emerald-950" : "border-transparent hover:text-gray-600"
          }`}
        >
          <FileSpreadsheet className="w-3.5 h-3.5" />
          Unggah File Dokumen EMIS
        </button>

        <button
          onClick={() => { setActiveTab("sync"); setErrorMessage(""); }}
          className={`pb-3 px-4 flex items-center gap-2 border-b-2 transition-all ${
            activeTab === "sync" ? "border-emerald-800 text-emerald-950" : "border-transparent hover:text-gray-600"
          }`}
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isApiLoading ? "animate-spin" : ""}`} />
          Sinkronisasi Web Service API
        </button>
      </div>

      {/* Mode Render Router */}
      {activeTab === "manual" && (
        <form onSubmit={addManualToStaging} className="space-y-6">
          <div className="bg-gray-50/50 p-4 rounded-2xl border border-gray-100 flex items-center justify-between text-xs text-gray-650">
            <span className="flex items-center gap-1.5">
              <Info className="w-4 h-4 text-emerald-700 underline" />
              <span>Gunakan formulir cepat ini untuk mengisi kolom santri berdasarkan baris data EMIS.</span>
            </span>
            <button
              type="button"
              onClick={loadDemoManualData}
              className="px-3 py-1.5 bg-amber-150 hover:bg-amber-200 text-amber-950 font-bold rounded-lg border border-amber-305/10 text-[10px] transition-colors"
            >
              ⚡ Contoh Pengisian Cepat
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Student Name */}
            <div className="md:col-span-2">
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                Nama Lengkap (Sesuai Akta/Ijazah) <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="namaLengkap"
                required
                value={manualForm.namaLengkap}
                onChange={handleInputChange}
                placeholder="cth. Muhammad Faizul Muttaqien"
                className={`w-full p-2.5 bg-gray-50 border rounded-xl text-xs font-semibold ${
                  validations.nama ? "border-gray-200" : "border-rose-400 bg-rose-50/20"
                }`}
              />
              {!validations.nama && <span className="text-[10px] text-rose-500 font-bold block mt-1">Nama wajib diisi minimal 3 huruf</span>}
            </div>

            {/* Gender */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Jenis Kelamin</label>
              <select
                name="jenisKelamin"
                value={manualForm.jenisKelamin}
                onChange={handleInputChange}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold"
              >
                <option value="Laki-laki">Laki-laki (L)</option>
                <option value="Perempuan">Perempuan (P)</option>
              </select>
            </div>

            {/* NISN */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                NISN (10 Digit) <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="nisn"
                required
                maxLength={10}
                value={manualForm.nisn}
                onChange={handleInputChange}
                placeholder="cth. 0091234567"
                className={`w-full p-2.5 bg-gray-50 border rounded-xl text-xs font-mono font-bold ${
                  validations.nisn ? "border-gray-200 font-bold text-emerald-850" : "border-rose-450 bg-rose-50/20 text-rose-650"
                }`}
              />
              {!validations.nisn && <span className="text-[10px] text-rose-500 font-bold block mt-1">Wajib 10 digit numerik</span>}
            </div>

            {/* NIS */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                NIS Madrasah <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="nis"
                required
                maxLength={8}
                value={manualForm.nis}
                placeholder="cth. 24982"
                onChange={handleInputChange}
                className={`w-full p-2.5 bg-gray-50 border rounded-xl text-xs font-mono font-bold ${
                  validations.nis ? "border-gray-200 font-bold text-emerald-850" : "border-rose-450 bg-rose-50/20 text-rose-650"
                }`}
              />
              {!validations.nis && <span className="text-[10px] text-rose-500 font-bold block mt-1">Wajib numerik minimal 4 digit</span>}
            </div>

            {/* NIK */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">
                NIK Kependudukan (16 Digit) <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                name="nik"
                required
                maxLength={16}
                value={manualForm.nik}
                onChange={handleInputChange}
                placeholder="3517011804090001"
                className={`w-full p-2.5 bg-gray-50 border rounded-xl text-xs font-mono font-bold ${
                  validations.nik ? "border-gray-200 font-bold text-emerald-850" : "border-rose-450 bg-rose-50/20 text-rose-650"
                }`}
              />
              {!validations.nik && <span className="text-[10px] text-rose-500 font-bold block mt-1">Wajib 16 digit numerik sesuai KK</span>}
            </div>

            {/* Birth Info */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Tempat Lahir</label>
              <input
                type="text"
                name="tempatLahir"
                value={manualForm.tempatLahir}
                placeholder="Jombang"
                onChange={handleInputChange}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold"
              />
            </div>

            {/* Birth Date */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Tanggal Lahir</label>
              <input
                type="date"
                name="tanggalLahir"
                value={manualForm.tanggalLahir}
                onChange={handleInputChange}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold"
              />
            </div>

            {/* Class */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Rombel Kelas Tujuan</label>
              <select
                name="kelasRombel"
                value={manualForm.kelasRombel}
                onChange={handleInputChange}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold"
              >
                {classesList.map(cls => (
                  <option key={cls.id} value={cls.namaKelas}>{cls.namaKelas}</option>
                ))}
              </select>
            </div>

            {/* parents */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Nama Ayah Kandung</label>
              <input
                type="text"
                name="namaAyah"
                value={manualForm.namaAyah}
                placeholder="Nama Ayah"
                onChange={handleInputChange}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Nama Ibu Kandung</label>
              <input
                type="text"
                name="namaIbu"
                value={manualForm.namaIbu}
                placeholder="Nama Ibu"
                onChange={handleInputChange}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold"
              />
            </div>

            {/* Curriculum */}
            <div>
              <label className="block text-[10px] font-bold text-gray-500 uppercase mb-1">Kurikulum Pembelajaran</label>
              <select
                name="kurikulum"
                value={manualForm.kurikulum}
                onChange={handleInputChange}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold"
              >
                <option value="Merdeka">Kurikulum Merdeka</option>
                <option value="K13">Kurikulum 2013 (K13)</option>
              </select>
            </div>

          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-bold rounded-xl active:scale-98 transition-all shadow-sm flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              <span>Simpan & Tambahkan ke Tabel Staging</span>
            </button>
          </div>
        </form>
      )}

      {activeTab === "upload" && (
        <div className="space-y-6">
          {/* Drag drop zone helper */}
          <div className="border-2 border-dashed border-gray-200 hover:border-emerald-700/55 bg-gray-50/50 p-7 rounded-2xl flex flex-col items-center justify-center text-center transition-all cursor-pointer relative group">
            <input 
              type="file" 
              accept=".csv"
              onChange={handleFileUpload}
              className="absolute inset-0 opacity-0 cursor-pointer" 
            />
            <UploadCloud className="w-10 h-10 text-emerald-800/40 group-hover:text-emerald-800 mb-2.5 transition-colors animate-bounce" />
            <span className="block text-xs font-bold text-gray-700">Letakkan Berkas CSV Hasil Ekspor EMIS 4.0</span>
            <span className="block text-[10px] text-gray-500 mt-1">Dukungan standard database format (.csv) kompilasi siswa Kemenag Pendis</span>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                loadDemoExcelData();
              }}
              className="mt-4 px-4 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-950 text-[10px] font-bold rounded-lg transition-colors border border-amber-305/15 relative z-10 select-none"
            >
              ⚡ Muat File Excel EMIS Banu Hasyim (Simulasi Santri Baru)
            </button>
          </div>

          {/* Quick FAQ info panel */}
          <div className="p-4 bg-emerald-50/40 rounded-2xl border border-emerald-100/60 text-xs text-emerald-950 space-y-1.5">
            <h4 className="font-bold flex items-center gap-1.5 text-emerald-900">
              <ClipboardCheck className="w-4 h-4" /> Aturan Pengisian Baris Excel / CSV Template EMIS:
            </h4>
            <ul className="list-disc pl-5 space-y-1 text-gray-650 leading-relaxed text-[11px]">
              <li>Gunakan tombol <span className="font-bold">"Download Template EMIS (CSV)"</span> di sudut kanan atas untuk mendapatkan standard template madrasah.</li>
              <li>Kolom wajib diisi dengan format baku: <span className="font-semibold text-emerald-900">NISN</span> wajib 10 digit angka, <span className="font-semibold text-emerald-900 font-serif">NIK</span> wajib 16 digit.</li>
              <li>Sistem Buku Induk Digital otomatis mencegah masuknya santri duplikat yang memiliki kesamaan NIS/NISN demi reliabilitas dossier.</li>
            </ul>
          </div>
        </div>
      )}

      {activeTab === "sync" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-amber-50/50 border border-amber-200 rounded-2xl gap-3">
            <div className="space-y-0.5">
              <h4 className="text-xs font-bold text-amber-950 flex items-center gap-1">
                <Database className="w-4 h-4 text-emerald-800" /> Kemenag EMIS 4.0 Cloud API Endpoint
              </h4>
              <p className="text-[11px] text-gray-600 leading-tight">Hubungkan database santri Ma Banu Hasyim secara live menggunakan token API Madrasah.</p>
            </div>
            
            <button
              onClick={fetchKemenagWebServiceEmis}
              disabled={isApiLoading}
              className="px-4 py-2 bg-emerald-800 hover:bg-emerald-900' text-white hover:bg-emerald-900 disabled:bg-gray-450 text-xs font-bold rounded-xl select-none transition-all shadow-sm flex items-center gap-1.5 shrink-0"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isApiLoading ? "animate-spin" : ""}`} />
              <span>{isApiLoading ? "Sedang Mengunduh..." : "Tarik Data Live"}</span>
            </button>
          </div>

          {/* Logs */}
          {(isApiLoading || apiLogs.length > 0) && (
            <div className="space-y-1.5 pt-1 animate-fade-in">
              <span className="block text-[10px] font-bold text-gray-500 uppercase tracking-widest">Live Integration Node Portal Logs</span>
              <div className="bg-slate-950 p-4 rounded-xl font-mono text-[10px] text-emerald-400 min-h-24 max-h-48 overflow-y-auto space-y-1 shadow-inner border border-slate-900 leading-relaxed select-text">
                {apiLogs.map((log, i) => (
                  <div key={i}>{log}</div>
                ))}
                {isApiLoading && <div className="animate-pulse inline-block text-white">▋ Mengunduh baris kelulusan tingkat bawah...</div>}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Staging Area - Where all temporary parsed/entered students show up before saving */}
      {stagingList.length > 0 && (
        <div className="pt-4 border-t border-gray-150 space-y-4 animate-fade-in">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h3 className="text-sm font-serif font-bold text-gray-950 tracking-wide flex items-center gap-2">
                <ClipboardCheck className="w-4.5 h-4.5 text-emerald-700" /> 
                Santri Baru di Area Verifikasi Staging ({stagingList.length} Santri)
              </h3>
              <p className="text-[11px] text-gray-505">
                Periksa kesesuaian data sementara di bawah ini. Tekan simpan secara permanen untuk memindahkan data santri ke Buku Induk Digital.
              </p>
            </div>

            <button
              onClick={commitStagingToDatabase}
              className="px-4.5 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white hover:text-white hover:shadow-md text-xs font-bold rounded-xl active:scale-98 transition-all inline-flex items-center gap-1.5"
            >
              <Save className="w-4 h-4 shadow-sm" />
              <span>Sahkan Seluruh Santri ({stagingList.length}) ke Buku Induk</span>
            </button>
          </div>

          <div className="border border-gray-150 rounded-2xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs min-w-[700px]">
                <thead className="bg-[#fcfcf9] text-gray-500 font-bold border-b border-gray-150 text-[10px] uppercase tracking-wider">
                  <tr>
                    <th className="p-3">Nama Santri (EMIS Standard)</th>
                    <th className="p-3">NIS & NISN</th>
                    <th className="p-3">NIK Kependudukan</th>
                    <th className="p-3">Jenis Kelamin</th>
                    <th className="p-3">Kelas Rombel</th>
                    <th className="p-3 text-center">Tindakan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-gray-700 bg-white leading-relaxed">
                  {stagingList.map((st) => (
                    <tr key={st.id} className="hover:bg-gray-50/50 transition-colors">
                      
                      {/* Name */}
                      <td className="p-3">
                        <div className="font-bold text-gray-900">{st.namaLengkap}</div>
                        <div className="text-[10px] text-gray-500 space-y-0.5">
                          <span>Ayah: {st.orangTua.ayah.nama}</span> • <span>Ibu: {st.orangTua.ibu.nama}</span>
                        </div>
                      </td>

                      {/* NIS & NISN */}
                      <td className="p-3 font-mono text-[11px] text-gray-650">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[9px] font-bold text-gray-500 bg-gray-100 px-1 rounded">NIS</span>
                          <span>{st.nis}</span>
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-[9px] font-bold text-emerald-850 bg-emerald-50 px-1 rounded">NISN</span>
                          <span className="font-bold text-emerald-900">{st.nisn}</span>
                        </div>
                      </td>

                      {/* NIK */}
                      <td className="p-3 font-mono text-[11px] text-gray-600">
                        {st.nik}
                      </td>

                      {/* Gender */}
                      <td className="p-3 text-xs">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          st.jenisKelamin === "Laki-laki" 
                            ? "bg-blue-50 text-blue-700 border border-blue-105/10" 
                            : "bg-pink-50 text-pink-700 border border-pink-105/10"
                        }`}>
                          {st.jenisKelamin === "Laki-laki" ? "Laki-laki (L)" : "Perempuan (P)"}
                        </span>
                      </td>

                      {/* Class */}
                      <td className="p-3">
                        <span className="px-2 py-0.5 bg-emerald-50 text-emerald-800 rounded font-bold text-[10px] border border-emerald-305/10">{st.kelasSaatIni}</span>
                      </td>

                      {/* Action */}
                      <td className="p-3 text-center">
                        <button
                          onClick={() => removeStagedItem(st.id, st.namaLengkap)}
                          title="Hapus baris santri dari staging"
                          className="p-1 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
