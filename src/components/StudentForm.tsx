/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { Siswa, User, UserRole, DataKelas } from "../types";
import { ArrowLeft, Save, AlertCircle, Sparkles } from "lucide-react";

interface StudentFormProps {
  studentToEdit?: Siswa;
  classesList?: DataKelas[];
  onSave: (student: Siswa) => void;
  onCancel: () => void;
}

export default function StudentForm({
  studentToEdit,
  classesList = [],
  onSave,
  onCancel
}: StudentFormProps) {
  const [step, setStep] = useState(1);
  const [errorMsg, setErrorMsg] = useState("");

  // Step 1: Pribadi
  const [namaLengkap, setNamaLengkap] = useState("");
  const [namaPanggilan, setNamaPanggilan] = useState("");
  const [nis, setNis] = useState("");
  const [nisn, setNisn] = useState("");
  const [nik, setNik] = useState("");
  const [jenisKelamin, setJenisKelamin] = useState<"Laki-laki" | "Perempuan">("Laki-laki");
  const [tempatLahir, setTempatLahir] = useState("");
  const [tanggalLahir, setTanggalLahir] = useState("");
  const [agama, setAgama] = useState("Islam");
  const [kewarganegaraan, setKewarganegaraan] = useState("WNI");
  const [anakKe, setAnakKe] = useState(1);
  const [jumlahSaudara, setJumlahSaudara] = useState(2);
  const [bahasa, setBahasa] = useState("Bahasa Indonesia");
  const [hobi, setHobi] = useState("Membaca");
  const [citaCita, setCitaCita] = useState("Guru BK / Ulama");
  const [goldar, setGoldar] = useState("O");
  const [tinggi, setTinggi] = useState(165);
  const [berat, setBerat] = useState(55);
  const [kelasSaatIni, setKelasSaatIni] = useState("XI-MIPA");
  const [statusSiswa, setStatusSiswa] = useState<"Aktif" | "Mutasi" | "Alumni">("Aktif");

  // Step 2: Alamat
  const [jalan, setJalan] = useState("");
  const [rtRw, setRtRw] = useState("01/01");
  const [desa, setDesa] = useState("");
  const [kecamatan, setKecamatan] = useState("");
  const [kabupaten, setKabupaten] = useState("Jombang");
  const [provinsi, setProvinsi] = useState("Jawa Timur");
  const [kodePos, setKodePos] = useState("");
  const [statusTinggal, setStatusTinggal] = useState("Bersama Orang Tua");
  const [jarakSekolah, setJarakSekolah] = useState("1-3 km");

  // Step 3: Orang Tua
  const [ayahNama, setAyahNama] = useState("");
  const [ayahNik, setAyahNik] = useState("");
  const [ayahTTL, setAyahTTL] = useState("");
  const [ayahPendidikan, setAyahPendidikan] = useState("S1");
  const [ayahPekerjaan, setAyahPekerjaan] = useState("Guru / Guru Swasta");
  const [ayahPenghasilan, setAyahPenghasilan] = useState("Rp 2.000.000 - Rp 4.000.000");
  const [ayahNoHp, setAyahNoHp] = useState("");

  const [ibuNama, setIbuNama] = useState("");
  const [ibuNik, setIbuNik] = useState("");
  const [ibuTTL, setIbuTTL] = useState("");
  const [ibuPendidikan, setIbuPendidikan] = useState("SLTA");
  const [ibuPekerjaan, setIbuPekerjaan] = useState("Ibu Rumah Tangga");
  const [ibuPenghasilan, setIbuPenghasilan] = useState("Tidak Berpenghasilan");
  const [ibuNoHp, setIbuNoHp] = useState("");

  // Step 4: Riwayat & Kurikulum
  const [asalSekolah, setAsalSekolah] = useState("");
  const [npsnAsal, setNpsnAsal] = useState("");
  const [noIjazah, setNoIjazah] = useState("");
  const [tahunLulus, setTahunLulus] = useState("2025");
  const [kurikulumType, setKurikulumType] = useState<"K13" | "Merdeka">("Merdeka");

  // Load existing student values if edit mode
  useEffect(() => {
    if (studentToEdit) {
      setNamaLengkap(studentToEdit.namaLengkap);
      setNamaPanggilan(studentToEdit.namaPanggilan);
      setNis(studentToEdit.nis);
      setNisn(studentToEdit.nisn);
      setNik(studentToEdit.nik);
      setJenisKelamin(studentToEdit.jenisKelamin);
      setTempatLahir(studentToEdit.tempatLahir);
      setTanggalLahir(studentToEdit.tanggalLahir);
      setAgama(studentToEdit.agama);
      setKewarganegaraan(studentToEdit.kewaganegaraan);
      setAnakKe(studentToEdit.anakKe);
      setJumlahSaudara(studentToEdit.jumlahSaudara);
      setBahasa(studentToEdit.bahasaSehariHari);
      setHobi(studentToEdit.hobi);
      setCitaCita(studentToEdit.citaCita);
      setGoldar(studentToEdit.golonganDarah);
      setTinggi(studentToEdit.tinggiBadan || 165);
      setBerat(studentToEdit.beratBadan || 55);
      setKelasSaatIni(studentToEdit.kelasSaatIni);
      setStatusSiswa(studentToEdit.statusSiswa as any);

      setJalan(studentToEdit.alamat.jalan);
      setRtRw(studentToEdit.alamat.rtRw);
      setDesa(studentToEdit.alamat.desaKelurahan);
      setKecamatan(studentToEdit.alamat.kecamatan);
      setKabupaten(studentToEdit.alamat.kabupatenKota);
      setProvinsi(studentToEdit.alamat.provinsi);
      setKodePos(studentToEdit.alamat.kodePos);
      setStatusTinggal(studentToEdit.alamat.statusTinggal);
      setJarakSekolah(studentToEdit.alamat.jarakSekolah);

      setAyahNama(studentToEdit.orangTua.ayah.nama);
      setAyahNik(studentToEdit.orangTua.ayah.nik);
      setAyahTTL(studentToEdit.orangTua.ayah.tempatLahir + ", " + studentToEdit.orangTua.ayah.tanggalLahir);
      setAyahPendidikan(studentToEdit.orangTua.ayah.pendidikan);
      setAyahPekerjaan(studentToEdit.orangTua.ayah.pekerjaan);
      setAyahPenghasilan(studentToEdit.orangTua.ayah.penghasilan);
      setAyahNoHp(studentToEdit.orangTua.ayah.noHp);

      setIbuNama(studentToEdit.orangTua.ibu.nama);
      setIbuNik(studentToEdit.orangTua.ibu.nik);
      setIbuTTL(studentToEdit.orangTua.ibu.tempatLahir + ", " + studentToEdit.orangTua.ibu.tanggalLahir);
      setIbuPendidikan(studentToEdit.orangTua.ibu.pendidikan);
      setIbuPekerjaan(studentToEdit.orangTua.ibu.pekerjaan);
      setIbuPenghasilan(studentToEdit.orangTua.ibu.penghasilan);
      setIbuNoHp(studentToEdit.orangTua.ibu.noHp);

      setAsalSekolah(studentToEdit.riwayatPendidikan.asalSekolah);
      setNpsnAsal(studentToEdit.riwayatPendidikan.npsnAsal);
      setNoIjazah(studentToEdit.riwayatPendidikan.noIjazah);
      setTahunLulus(studentToEdit.riwayatPendidikan.tahunLulus);
      setKurikulumType(studentToEdit.kurikulumType);
    }
  }, [studentToEdit]);

  const validateStep = () => {
    setErrorMsg("");
    if (step === 1) {
      if (!namaLengkap || !nis || !nisn || !nik) {
        setErrorMsg("Nama Lengkap, NIS, NISN, dan NIK adalah bidang wajib.");
        return false;
      }
    } else if (step === 2) {
      if (!jalan || !desa || !kecamatan) {
        setErrorMsg("Silakan lengkapi data alamat utama siswa.");
        return false;
      }
    } else if (step === 3) {
      if (!ayahNama || !ibuNama) {
        setErrorMsg("Nama ayah dan ibu kandung harus diisi.");
        return false;
      }
    }
    return true;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep(step + 1);
    }
  };

  const handlePrev = () => {
    setStep(step - 1);
  };

  const handleSave = () => {
    if (!validateStep()) return;

    // Split TTL for ayah & ibu safely
    const aParts = ayahTTL.split(",");
    const aPlace = aParts[0]?.trim() || "Jombang";
    const aDate = aParts[1]?.trim() || "1975-01-01";

    const iParts = ibuTTL.split(",");
    const iPlace = iParts[0]?.trim() || "Jombang";
    const iDate = iParts[1]?.trim() || "1978-01-01";

    // Prefilled grades to ease operator work
    const defaultMerdeka = {
      nilaiIntrakurikuler: {
        "Al-Qur'an Hadits": 85,
        "Aqidah Akhlak": 87,
        "Fiqih": 84,
        "Sejarah Kebudayaan Islam": 85,
        "Pendidikan Pancasila": 82,
        "Bahasa Indonesia": 86,
        "Bahasa Arab": 80,
        "Bahasa Inggris": 78,
        "Matematika": 83,
        "Fisika": 80,
        "Kimia": 82,
        "Biologi": 84
      },
      capaianPembelajaran: {
        "Al-Qur'an Hadits": "Menuntaskan pembelajaran dengan ketepatan pembacaan makharijul huruf.",
        "Aqidah Akhlak": "Telah melatih pengamalan adab bergaul yang santun sehari-hari."
      },
      nilaiP5: [
        {
          projek: "Kearifan Lokal: Membuat Miniatur Masjid Menara Banu Hasyim",
          nilai: "Sesuai Harapan" as any,
          deskripsi: "Siswa berkontribusi aktif merakit rancangan bangunan arsitektur Islami."
        }
      ],
      ekstrakurikuler: [
        { nama: "Pramuka", nilai: "A", keterangan: "Sangat aktif menguasai sandi-sandi morse." }
      ],
      kehadiran: { sakit: 0, izin: 1, tanpaKeterangan: 0 },
      catatanWaliKelas: "Terus tingkatkan nilai hapalan Al-Qur'an dan rajin shalat jamaah.",
      kenaikanKelas: "Naik Kelas"
    };

    const defaultK13 = {
      spiritualKi1: "Baik (B)",
      sosialKi2: "Baik (B)",
      pengetahuanKi3: {
        "Al-Qur'an Hadits": 84,
        "Aqidah Akhlak": 85,
        "Fiqih": 83,
        "Sejarah Kebudayaan Islam": 82,
        "Bahasa Indonesia": 84,
        "Bahasa Arab": 80,
        "Sosiologi": 82,
        "Ekonomi": 80
      },
      keterampilanKi4: {
        "Al-Qur'an Hadits": 85,
        "Fiqih": 84
      },
      ekstrakurikuler: [
        { nama: "Kaligrafi", nilai: "B", keterangan: "Cukup tekun mengasah khot naskhi." }
      ],
      kehadiran: { sakit: 0, izin: 0, tanpaKeterangan: 0 },
      catatanWaliKelas: "Rajin dan santun kepada seluruh asatidzah di lingkungan pesantren.",
      kenaikanKelas: "Naik Kelas"
    };

    const newStudent: Siswa = {
      id: studentToEdit?.id || "std_" + Date.now(),
      nis,
      nisn,
      namaLengkap,
      namaPanggilan,
      jenisKelamin,
      tempatLahir,
      tanggalLahir,
      nik,
      agama,
      kewaganegaraan: kewarganegaraan,
      anakKe,
      jumlahSaudara,
      bahasaSehariHari: bahasa,
      hobi,
      citaCita,
      golonganDarah: goldar,
      tinggiBadan: tinggi,
      beratBadan: berat,
      fotoUrl: studentToEdit?.fotoUrl || "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=150",
      kelasSaatIni,
      statusSiswa: statusSiswa as any,
      alamat: {
        jalan,
        rtRw,
        desaKelurahan: desa,
        kecamatan,
        kabupatenKota: kabupaten,
        provinsi,
        kodePos,
        koordinat: studentToEdit?.alamat.koordinat || "-7.5255, 112.2455",
        statusTinggal,
        jarakSekolah
      },
      orangTua: {
        ayah: {
          nama: ayahNama,
          nik: ayahNik,
          tempatLahir: aPlace,
          tanggalLahir: aDate,
          pendidikan: ayahPendidikan,
          pekerjaan: ayahPekerjaan,
          penghasilan: ayahPenghasilan,
          noHp: ayahNoHp
        },
        ibu: {
          nama: ibuNama,
          nik: ibuNik,
          tempatLahir: iPlace,
          tanggalLahir: iDate,
          pendidikan: ibuPendidikan,
          pekerjaan: ibuPekerjaan,
          penghasilan: ibuPenghasilan,
          noHp: ibuNoHp
        }
      },
      wali: studentToEdit?.wali,
      dokumen: studentToEdit?.dokumen || [],
      riwayatPendidikan: {
        asalSekolah,
        npsnAsal,
        noIjazah,
        noSkhun: studentToEdit?.riwayatPendidikan.noSkhun || "",
        tahunLulus,
        tanggalMasuk: studentToEdit?.riwayatPendidikan.tanggalMasuk || new Date().toISOString().split('T')[0],
        jalurPenerimaan: studentToEdit?.riwayatPendidikan.jalurPenerimaan || "Reguler",
        kelasAwal: studentToEdit?.riwayatPendidikan.kelasAwal || kelasSaatIni,
        jurusanPeminatan: studentToEdit?.riwayatPendidikan.jurusanPeminatan || "MIPA",
        tahunPelajaranMasuk: studentToEdit?.riwayatPendidikan.tahunPelajaranMasuk || "2025/2026"
      },
      kurikulumType,
      akademikMerdeka: studentToEdit?.akademikMerdeka || (kurikulumType === "Merdeka" ? defaultMerdeka : undefined),
      akademikK13: studentToEdit?.akademikK13 || (kurikulumType === "K13" ? defaultK13 : undefined),
      prestasi: studentToEdit?.prestasi || [],
      organisasi: studentToEdit?.organisasi || {
        osis: false,
        pramuka: true,
        pmr: false,
        paskibra: false,
        ippnu: false,
        lainnya: ""
      },
      mutasi: studentToEdit?.mutasi || {
        jenis: "Tidak Ada",
        noSurat: "",
        tanggal: "",
        alasan: ""
      }
    };

    onSave(newStudent);
  };

  return (
    <div id="student-form-component" className="bg-white rounded-3xl border border-emerald-800/10 shadow-sm overflow-hidden animate-fade-in">
      {/* Banner bar */}
      <div className="bg-emerald-900 p-5 text-white flex justify-between items-center">
        <div>
          <h2 className="text-lg font-serif font-bold text-white tracking-wide">
            {studentToEdit ? `Form Edit Buku Induk: ${studentToEdit.namaLengkap}` : "Form Registrasi Data Induk Siswa Baru"}
          </h2>
          <p className="text-[10px] text-emerald-300 font-mono tracking-widest uppercase">
            MA BANU HASYIM • TAB PERJALANAN {step} DARI 4
          </p>
        </div>
        <button
          onClick={onCancel}
          className="flex items-center gap-1 text-[11px] font-bold text-amber-300 hover:text-amber-400 bg-white/10 px-3 py-1.5 rounded-lg"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Batal
        </button>
      </div>

      {/* Steps visual track indicator */}
      <div className="bg-gray-50 border-b border-gray-100 p-3.5 flex justify-around text-[10px] font-bold uppercase tracking-wider text-gray-400">
        {[
          { num: 1, label: "Pribadi Siswa" },
          { num: 2, label: "Domisili & Kontak" },
          { num: 3, label: "Orang Tua Kandung" },
          { num: 4, label: "Asal Sekolah & Kurikulum" }
        ].map((s_indicator) => {
          const isActive = step === s_indicator.num;
          const isDone = step > s_indicator.num;

          return (
            <div 
              key={s_indicator.num} 
              className={`flex items-center gap-1.5 ${isActive ? "text-emerald-800" : isDone ? "text-emerald-600" : "text-gray-450"}`}
            >
              <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] ${isActive ? "bg-emerald-800 text-white" : isDone ? "bg-emerald-100 text-emerald-700" : "bg-gray-200"}`}>
                {s_indicator.num}
              </span>
              <span className="hidden sm:inline">{s_indicator.label}</span>
            </div>
          );
        })}
      </div>

      {errorMsg && (
        <div className="m-5 p-3.5 bg-red-50 text-red-700 text-xs rounded-xl flex items-center gap-2 border border-red-200">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{errorMsg}</span>
        </div>
      )}

      {/* Card Form container */}
      <div className="p-6">
        
        {/* Step 1: Pribadi */}
        {step === 1 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-600 mb-1">Nama Lengkap Siswa *</label>
              <input
                type="text"
                value={namaLengkap}
                onChange={(e) => setNamaLengkap(e.target.value)}
                placeholder="Masukkan nama lengkap sesuai akte..."
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:ring-1 focus:ring-emerald-700 focus:outline-none focus:bg-white"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Nama Panggilan *</label>
              <input
                type="text"
                value={namaPanggilan}
                onChange={(e) => setNamaPanggilan(e.target.value)}
                placeholder="Nama panggilan..."
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs focus:outline-none focus:bg-white"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Nomor Induk Siswa (NIS) *</label>
              <input
                type="text"
                value={nis}
                onChange={(e) => setNis(e.target.value)}
                placeholder="e.g. 12351..."
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-mono font-semibold"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">NISN (10 Digit) *</label>
              <input
                type="text"
                value={nisn}
                maxLength={10}
                onChange={(e) => setNisn(e.target.value)}
                placeholder="Cari NISN..."
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-mono font-semibold"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">NIK (16 Digit) *</label>
              <input
                type="text"
                value={nik}
                maxLength={16}
                onChange={(e) => setNik(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-mono"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Jenis Rombel Kelas</label>
              <select
                value={kelasSaatIni}
                onChange={(e) => setKelasSaatIni(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold"
              >
                {classesList && classesList.length > 0 ? (
                  classesList.map((cls) => (
                    <option key={cls.id} value={cls.namaKelas}>{cls.namaKelas}</option>
                  ))
                ) : (
                  <>
                    <option value="X-A">X-A</option>
                    <option value="X-B">X-B</option>
                    <option value="XI-MIPA">XI-MIPA</option>
                    <option value="XI-IPS">XI-IPS</option>
                    <option value="XII-MIPA">XII-MIPA</option>
                    <option value="XII-IPS">XII-IPS</option>
                  </>
                )}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Jenis Kelamin</label>
              <select
                value={jenisKelamin}
                onChange={(e: any) => setJenisKelamin(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs"
              >
                <option value="Laki-laki">Laki-laki (Putra)</option>
                <option value="Perempuan">Perempuan (Putri)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Agama</label>
              <input
                type="text"
                value={agama}
                onChange={(e) => setAgama(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Tempat Lahir</label>
              <input
                type="text"
                value={tempatLahir}
                onChange={(e) => setTempatLahir(e.target.value)}
                placeholder="e.g. Jombang"
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Tanggal Lahir</label>
              <input
                type="date"
                value={tanggalLahir}
                onChange={(e) => setTanggalLahir(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-semibold"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Golongan Darah</label>
              <select
                value={goldar}
                onChange={(e) => setGoldar(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs"
              >
                <option value="O">O</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="AB">AB</option>
                <option value="Belum Diperiksa">Belum Diperiksa</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Anak Ke-</label>
              <input
                type="number"
                value={anakKe}
                onChange={(e) => setAnakKe(parseInt(e.target.value) || 1)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Jumlah Saudara Kandung</label>
              <input
                type="number"
                value={jumlahSaudara}
                onChange={(e) => setJumlahSaudara(parseInt(e.target.value) || 0)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Status Keaktifan Buku Induk</label>
              <select
                value={statusSiswa}
                onChange={(e: any) => setStatusSiswa(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-bold text-emerald-800"
              >
                <option value="Aktif">Aktif</option>
                <option value="Mutasi">Mutasi Pindah</option>
                <option value="Alumni">Alumni Lulus</option>
              </select>
            </div>
          </div>
        )}

        {/* Step 2: Alamat */}
        {step === 2 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-gray-600 mb-1">Alamat Domisili Utama *</label>
              <input
                type="text"
                value={jalan}
                onChange={(e) => setJalan(e.target.value)}
                placeholder="Nama jalan, nomor rumah, dukuh..."
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">RT / RW *</label>
              <input
                type="text"
                value={rtRw}
                onChange={(e) => setRtRw(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-mono"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Desa / Kelurahan *</label>
              <input
                type="text"
                value={desa}
                onChange={(e) => setDesa(e.target.value)}
                placeholder="Kelurahan..."
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Kecamatan *</label>
              <input
                type="text"
                value={kecamatan}
                onChange={(e) => setKecamatan(e.target.value)}
                placeholder="Kecamatan..."
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Kabupaten / Kota *</label>
              <input
                type="text"
                value={kabupaten}
                onChange={(e) => setKabupaten(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Provinsi</label>
              <input
                type="text"
                value={provinsi}
                onChange={(e) => setProvinsi(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Kode Pos</label>
              <input
                type="text"
                value={kodePos}
                onChange={(e) => setKodePos(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-mono"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">Status Domisili Tinggal</label>
              <select
                value={statusTinggal}
                onChange={(e) => setStatusTinggal(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs"
              >
                <option value="Bersama Orang Tua">Bersama Orang Tua</option>
                <option value="Kos">Rumah Kos Sewa</option>
                <option value="Pondok Pesantren">Asrama Pondok Pesantren</option>
                <option value="Wali">Ikut Wali</option>
              </select>
            </div>
          </div>
        )}

        {/* Step 3: Orang Tua */}
        {step === 3 && (
          <div className="space-y-6">
            
            {/* Ayah */}
            <div className="p-4 bg-emerald-50/20 border border-emerald-600/10 rounded-2xl">
              <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-widest mb-3">✦ Biodata Ayah Kandung</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Nama Ayah *</label>
                  <input
                    type="text"
                    value={ayahNama}
                    onChange={(e) => setAyahNama(e.target.value)}
                    placeholder="Nama lengkap ayah kandung..."
                    className="w-full p-2 bg-white border border-gray-200 rounded text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">NIK Ayah</label>
                  <input
                    type="text"
                    value={ayahNik}
                    onChange={(e) => setAyahNik(e.target.value)}
                    className="w-full p-2 bg-white border border-gray-200 rounded text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Tempat, Tgl Lahir (Tempat, YYYY-MM-DD)</label>
                  <input
                    type="text"
                    value={ayahTTL}
                    onChange={(e) => setAyahTTL(e.target.value)}
                    placeholder="Jombang, 1974-05-12"
                    className="w-full p-2 bg-white border border-gray-200 rounded text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Pendidikan</label>
                  <select
                    value={ayahPendidikan}
                    onChange={(e) => setAyahPendidikan(e.target.value)}
                    className="w-full p-2 bg-white border border-gray-200 rounded text-xs"
                  >
                    <option value="SD">SD</option>
                    <option value="SLTP">SLTP / MTs</option>
                    <option value="SLTA">SLTA / MA</option>
                    <option value="S1">S1 Sarjana</option>
                    <option value="S2">S2 Master</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Pekerjaan</label>
                  <input
                    type="text"
                    value={ayahPekerjaan}
                    onChange={(e) => setAyahPekerjaan(e.target.value)}
                    className="w-full p-2 bg-white border border-gray-200 rounded text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Penghasilan</label>
                  <input
                    type="text"
                    value={ayahPenghasilan}
                    onChange={(e) => setAyahPenghasilan(e.target.value)}
                    className="w-full p-2 bg-white border border-gray-200 rounded text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Nomor HP</label>
                  <input
                    type="text"
                    value={ayahNoHp}
                    onChange={(e) => setAyahNoHp(e.target.value)}
                    className="w-full p-2 bg-white border border-gray-200 rounded text-xs font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Ibu */}
            <div className="p-4 bg-emerald-50/20 border border-emerald-600/10 rounded-2xl">
              <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-widest mb-3">✦ Biodata Ibu Kandung</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Nama Ibu *</label>
                  <input
                    type="text"
                    value={ibuNama}
                    onChange={(e) => setIbuNama(e.target.value)}
                    placeholder="Nama lengkap ibu kandung..."
                    className="w-full p-2 bg-white border border-gray-200 rounded text-xs"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">NIK Ibu</label>
                  <input
                    type="text"
                    value={ibuNik}
                    onChange={(e) => setIbuNik(e.target.value)}
                    className="w-full p-2 bg-white border border-gray-200 rounded text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Tempat, Tgl Lahir (Tempat, YYYY-MM-DD)</label>
                  <input
                    type="text"
                    value={ibuTTL}
                    onChange={(e) => setIbuTTL(e.target.value)}
                    placeholder="Kediri, 1978-01-20"
                    className="w-full p-2 bg-white border border-gray-200 rounded text-xs"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Pendidikan</label>
                  <select
                    value={ibuPendidikan}
                    onChange={(e) => setIbuPendidikan(e.target.value)}
                    className="w-full p-2 bg-white border border-gray-200 rounded text-xs"
                  >
                    <option value="SD">SD</option>
                    <option value="SLTP">SLTP / MTs</option>
                    <option value="SLTA">SLTA / MA</option>
                    <option value="S1">S1 Sarjana</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Pekerjaan</label>
                  <input
                    type="text"
                    value={ibuPekerjaan}
                    onChange={(e) => setIbuPekerjaan(e.target.value)}
                    className="w-full p-2 bg-white border border-gray-200 rounded text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Penghasilan</label>
                  <input
                    type="text"
                    value={ibuPenghasilan}
                    onChange={(e) => setIbuPenghasilan(e.target.value)}
                    className="w-full p-2 bg-white border border-gray-200 rounded text-xs"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Nomor HP</label>
                  <input
                    type="text"
                    value={ibuNoHp}
                    onChange={(e) => setIbuNoHp(e.target.value)}
                    className="w-full p-2 bg-white border border-gray-200 rounded text-xs font-mono"
                  />
                </div>
              </div>
            </div>

          </div>
        )}

        {/* Step 4: Riwayat & Kurikulum */}
        {step === 4 && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-gray-600 mb-1">Asal Sekolah (SMP/MTs) *</label>
                <input
                  type="text"
                  value={asalSekolah}
                  onChange={(e) => setAsalSekolah(e.target.value)}
                  placeholder="e.g. MTs Banu Hasyim..."
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs"
                  required
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">NPSN Sekolah Asal</label>
                <input
                  type="text"
                  value={npsnAsal}
                  onChange={(e) => setNpsnAsal(e.target.value)}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-mono"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Nomor Seri Ijazah Asal</label>
                <input
                  type="text"
                  value={noIjazah}
                  onChange={(e) => setNoIjazah(e.target.value)}
                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-xl text-xs font-mono"
                />
              </div>
            </div>

            {/* Curriculum Selection Card */}
            <div className="p-5 bg-purple-50/50 border border-purple-200 rounded-2xl">
              <h4 className="text-xs font-bold text-purple-900 uppercase tracking-widest mb-2 flex items-center gap-1">
                <Sparkles className="w-4 h-4 text-purple-700" /> Tipe Kurikulum Belajar Siswa
              </h4>
              <p className="text-xs text-purple-850 leading-relaxed mb-4">
                Sistem Buku Induk Digital Banu Hasyim mendukung pendataan Kurikulum 2013 (KI-1 s.d KI-4) & Kurikulum Merdeka (Asesmen P5). Pilih tipe di bawah.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => setKurikulumType("Merdeka")}
                  className={`p-4 rounded-xl text-center border transition-all ${
                    kurikulumType === "Merdeka"
                      ? "bg-white border-purple-700 shadow text-purple-900 font-bold"
                      : "bg-transparent border-gray-200 text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <span className="block text-sm">Kurikulum Merdeka</span>
                  <span className="text-[10px] font-normal block text-gray-400 mt-1">Menggunakan CP, nilai Intrakurikuler & Asesmen Projek Profil P5</span>
                </button>

                <button
                  type="button"
                  onClick={() => setKurikulumType("K13")}
                  className={`p-4 rounded-xl text-center border transition-all ${
                    kurikulumType === "K13"
                      ? "bg-white border-purple-700 shadow text-purple-900 font-bold"
                      : "bg-transparent border-gray-200 text-gray-500 hover:text-gray-700"
                  }`}
                >
                  <span className="block text-sm">Kurikulum 2013 (K13)</span>
                  <span className="text-[10px] font-normal block text-gray-400 mt-1">Menggunakan Kompetensi Inti KI-1 s.d KI-4 khas madrasah</span>
                </button>
              </div>
            </div>

            {/* Operator speed info log */}
            <div className="p-3 bg-amber-50 text-amber-900 text-xs rounded-xl border border-amber-200">
              💡 <strong>Tips Operator:</strong> Menyimpan berkas ini akan langsung membuat Buku Induk digital lengkap dengan inisialisasi raport passing grade standard agar Anda tidak perlu menginput ratusan nilai secara manual dari awal. Nilai dapat Anda revisi sewaktu-waktu.
            </div>
          </div>
        )}

        {/* Buttons navigation */}
        <div className="mt-8 pt-5 border-t border-gray-100 flex justify-between items-center">
          {step > 1 ? (
            <button
              type="button"
              onClick={handlePrev}
              className="px-5 py-2.5 bg-gray-100 hover:bg-gray-250 text-gray-700 font-semibold text-xs rounded-xl active:scale-98 transition-all"
            >
              Kembali
            </button>
          ) : (
            <div></div>
          )}

          {step < 4 ? (
            <button
              type="button"
              onClick={handleNext}
              className="px-5 py-2.5 bg-emerald-800 hover:bg-emerald-950 text-white font-bold text-xs rounded-xl active:scale-98 transition-all shadow-sm"
            >
              Lanjutkan
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSave}
              className="px-6 py-2.5 bg-emerald-800 hover:bg-emerald-950 text-yellow-300 font-bold text-xs rounded-xl active:scale-101 transition-all shadow-md flex items-center gap-1.5"
            >
              <Save className="w-4 h-4 text-yellow-300" />
              <span>Simpan & Legalisir</span>
            </button>
          )}
        </div>

      </div>

    </div>
  );
}
