/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum UserRole {
  OPERATOR = "Operator",
  WALI_KELAS = "Wali Kelas",
  KEPALA_MADRASAH = "Kepala Madrasah",
  SISWA = "Siswa"
}

export interface User {
  id: string;
  username: string;
  name: string;
  role: UserRole;
  classCode?: string; // e.g. "X-A", "XI-IPA-1", etc.
  studentNis?: string; // if role is Siswa, link to student profile
  avatarUrl?: string;
}

export interface MadrasahProfile {
  nama: string;
  nsm: string;
  npsn: string;
  alamat: string;
  kecamatan: string;
  kabupaten: string;
  provinsi: string;
  telp: string;
  email: string;
  website: string;
  logoUrl: string;
}

export interface Alamat {
  jalan: string;
  rtRw: string;
  desaKelurahan: string;
  kecamatan: string;
  kabupatenKota: string;
  provinsi: string;
  kodePos: string;
  koordinat: string;
  statusTinggal: string; // e.g. Bersama Orang Tua, Kos, Pondok
  jarakSekolah: string; // e.g. < 1 km, 1-3 km, > 5 km
}

export interface DokumenUpload {
  id: string;
  nama: string; // e.g., "Akta Kelahiran", "Kartu Keluarga", "KTP Orang Tua", etc.
  fileType: "PDF" | "JPG" | "PNG";
  uploadedAt: string;
  fileSize: string;
  url: string; // simulated url
}

export interface OrangTuaDetil {
  nama: string;
  nik: string;
  tempatLahir: string;
  tanggalLahir: string;
  pendidikan: string;
  pekerjaan: string;
  penghasilan: string;
  noHp: string;
}

export interface WaliDetil {
  nama: string;
  hubungan: string;
  alamat: string;
  noHp: string;
}

export interface RiwayatPendidikan {
  asalSekolah: string;
  npsnAsal: string;
  noIjazah: string;
  noSkhun: string;
  tahunLulus: string;
  tanggalMasuk: string;
  jalurPenerimaan: string; // e.g. Prestasi, Reguler, Afirmasi
  kelasAwal: string;
  jurusanPeminatan: "MIPA" | "IPS" | "Keagamaan" | "Umum";
  tahunPelajaranMasuk: string; // e.g. "2024/2025"
}

export interface AkademikK13 {
  spiritualKi1: string; // Predikat & Deskripsi, e.g., "A (Sangat Baik)"
  sosialKi2: string; // e.g., "A (Sangat Baik)"
  pengetahuanKi3: { [subjectToCode: string]: number }; // Score (0-100)
  keterampilanKi4: { [subjectToCode: string]: number };
  ekstrakurikuler: { nama: string; nilai: string; keterangan: string }[];
  catatanWaliKelas: string;
  kehadiran: { sakit: number; izin: number; tanpaKeterangan: number };
  kenaikanKelas: string; // e.g., "Naik ke kelas XI"
}

export interface AkademikMerdeka {
  nilaiIntrakurikuler: { [subjectToCode: string]: number }; // Score
  capaianPembelajaran: { [subjectToCode: string]: string }; // CP Description
  nilaiP5: { projek: string; nilai: "Mulai Berkembang" | "Sedang Berkembang" | "Sesuai Harapan" | "Sangat Berkembang"; deskripsi: string }[];
  ekstrakurikuler: { nama: string; nilai: string; keterangan: string }[];
  kehadiran: { sakit: number; izin: number; tanpaKeterangan: number };
  catatanWaliKelas: string;
  kenaikanKelas: string;
}

export interface PrestasiSiswa {
  id: string;
  jenis: "Akademik" | "Non Akademik";
  kategori?: "Olahraga" | "Seni" | "Keagamaan" | "Organisasi" | "Sains";
  namaLomba: string;
  tingkat: "Kecamatan" | "Kabupaten" | "Provinsi" | "Nasional" | "Internasional";
  tahun: string;
  juara: string; // e.g., "Juara 1", "Harapan 2"
}

export interface OrganisasiSiswa {
  osis: boolean;
  pramuka: boolean;
  pmr: boolean;
  paskibra: boolean;
  ippnu: boolean; // IPNU/IPPNU
  lainnya: string;
}

export interface MutasiSiswa {
  jenis: "Pindah Masuk" | "Pindah Keluar" | "Keluar Sekolah" | "Meninggal" | "Tidak Ada";
  noSurat: string;
  tanggal: string;
  alasan: string;
}

export interface AlumniSiswa {
  isAlumni: boolean;
  tahunLulus: string;
  noIjazah: string;
  noSeriIjazah: string;
  tanggalKelulusan: string;
  nilaiAkhir: number;
  perguruanTinggiTujuan: string;
  statusAlumni: "Kuliah" | "Bekerja" | "Wirausaha" | "Mencari Kerja" | "Lainnya";
}

export interface Siswa {
  id: string;
  // A. Data Pribadi
  nis: string;
  nisn: string;
  namaLengkap: string;
  namaPanggilan: string;
  jenisKelamin: "Laki-laki" | "Perempuan";
  tempatLahir: string;
  tanggalLahir: string;
  nik: string;
  agama: string;
  kewaganegaraan: string;
  anakKe: number;
  jumlahSaudara: number;
  bahasaSehariHari: string;
  hobi: string;
  citaCita: string;
  golonganDarah: string;
  tinggiBadan: number; // cm
  beratBadan: number; // kg
  fotoUrl: string;
  
  // Rombel Saat Ini
  kelasSaatIni: string; // e.g. "X-A", "XI-MIPA", "XII-IPS"
  statusSiswa: "Aktif" | "Mutasi" | "Alumni" | "Keluar";

  // Sub-strukturnya
  alamat: Alamat;
  orangTua: {
    ayah: OrangTuaDetil;
    ibu: OrangTuaDetil;
  };
  wali?: WaliDetil;
  dokumen: DokumenUpload[];
  riwayatPendidikan: RiwayatPendidikan;
  kurikulumType: "K13" | "Merdeka";
  akademikK13?: AkademikK13;
  akademikMerdeka?: AkademikMerdeka;
  prestasi: PrestasiSiswa[];
  organisasi: OrganisasiSiswa;
  mutasi: MutasiSiswa;
  alumni?: AlumniSiswa;
  semesterAcademics?: {
    [semesterId: string]: SemesterAcademicRecord;
  };
}

export interface SemesterAcademicRecord {
  nilaiIntrakurikuler: {
    [subjectName: string]: {
      harian: number;
      ujian: number;
      akhir: number;
      predikat: "A" | "B" | "C" | "D";
    };
  };
  kehadiran: {
    sakit: number;
    izin: number;
    tanpaKeterangan: number;
  };
  catatanWaliKelas: string;
  syncedAt?: string;
  isSynced: boolean;
}

export interface AktivitasLog {
  id: string;
  timestamp: string;
  user: string;
  role: string;
  aktivitas: string;
  detail: string;
}

export interface DataKelas {
  id: string;
  namaKelas: string; // e.g., "X-A", "XI-MIPA", "XII-IPS"
  waliKelasId: string; // Links to user ID or is a custom Wali Kelas name
  waliKelasNama: string; // Name of homeroom teacher
  tahunPelajaran: string; // e.g., "2025/2026"
  kurikulum: "Merdeka" | "K13";
  keterangan?: string;
  jumlahSiswa?: number; // Calculated dynamically
}

