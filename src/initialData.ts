/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Siswa, User, UserRole, MadrasahProfile, AktivitasLog, DataKelas } from "./types";

export const initialMadrasahProfile: MadrasahProfile = {
  nama: "MA Banu Hasyim",
  nsm: "121235150042",
  npsn: "20584321",
  alamat: "Jl. Kyai Mojo No. 17, Jombang",
  kecamatan: "Tembelang",
  kabupaten: "Jombang",
  provinsi: "Jawa Timur",
  telp: "(0321) 887645",
  email: "mabanuhasyim@sch.id",
  website: "mabanuhasyim.sch.id",
  logoUrl: "https://images.unsplash.com/photo-1590076275577-ac34306f1b9c?auto=format&fit=crop&q=80&w=200"
};

export const initialUsers: User[] = [
  {
    id: "usr_admin",
    username: "operator_banuhasyim",
    name: "Ustadz H. Ahmad Ridho, S.Kom.",
    role: UserRole.OPERATOR,
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "usr_wali_xi",
    username: "wali_xi",
    name: "Ustadzah Siti Aminah, S.Pd.",
    role: UserRole.WALI_KELAS,
    classCode: "XI-MIPA",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "usr_kamad",
    username: "kepala_madrasah",
    name: "KH. Muhammad Hasyim, M.Pd.I",
    role: UserRole.KEPALA_MADRASAH,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150"
  },
  {
    id: "usr_siswa_zulkifli",
    username: "siswa_zulkifli",
    name: "Muhammad Zulkifli",
    role: UserRole.SISWA,
    studentNis: "12345",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150"
  }
];

export const initialAktivitasLogs: AktivitasLog[] = [
  {
    id: "log_1",
    timestamp: "2026-06-07T08:30:00Z",
    user: "Ustadz H. Ahmad Ridho, S.Kom.",
    role: "Operator",
    aktivitas: "Sinkronisasi EMIS",
    detail: "Melakukan sinkronisasi data 120 siswa kelas X, XI, dan XII ke EMIS Pusat Kemenag."
  },
  {
    id: "log_2",
    timestamp: "2026-06-07T09:15:00Z",
    user: "Ustadzah Siti Aminah, S.Pd.",
    role: "Wali Kelas",
    aktivitas: "Input Nilai Akademik",
    detail: "Memperbarui nilai intrakurikuler Al-Qur'an Hadits untuk Muhammad Zulkifli."
  },
  {
    id: "log_3",
    timestamp: "2026-06-06T14:20:00Z",
    user: "Ustadz H. Ahmad Ridho, S.Kom.",
    role: "Operator",
    aktivitas: "Upload Dokumen Siswa",
    detail: "Mengunggah KK dan KIP siswa baru atas nama Ahmad Fauzi."
  },
  {
    id: "log_4",
    timestamp: "2026-06-05T10:00:00Z",
    user: "KH. Muhammad Hasyim, M.Pd.I",
    role: "Kepala Madrasah",
    aktivitas: "Cetak Rekap Kelas",
    detail: "Mengevaluasi dan mencetak rekapitulasi kehadiran kelas XI-MIPA semester genap."
  },
  {
    id: "log_5",
    timestamp: "2026-06-04T16:00:00Z",
    user: "Muhammad Zulkifli",
    role: "Siswa",
    aktivitas: "Update Berkas Mandiri",
    detail: "Siswa mengunggah file scan BPJS dan Pas Foto terbaru secara mandiri."
  }
];

export const initialSiswaList: Siswa[] = [
  {
    id: "std_1",
    nis: "12345",
    nisn: "0098765432",
    namaLengkap: "Muhammad Zulkifli",
    namaPanggilan: "Zul",
    jenisKelamin: "Laki-laki",
    tempatLahir: "Jombang",
    tanggalLahir: "2009-04-12",
    nik: "3517011204090001",
    agama: "Islam",
    kewaganegaraan: "WNI",
    anakKe: 1,
    jumlahSaudara: 2,
    bahasaSehariHari: "Bahasa Indonesia & Jawa",
    hobi: "Membaca & Kaligrafi",
    citaCita: "Dosen Agama / Ulama",
    golonganDarah: "O",
    tinggiBadan: 168,
    beratBadan: 58,
    fotoUrl: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=150",
    kelasSaatIni: "XI-MIPA",
    statusSiswa: "Aktif",
    alamat: {
      jalan: "Jl. Wahid Hasyim Gg. III No. 12",
      rtRw: "02/04",
      desaKelurahan: "Sengon",
      kecamatan: "Jombang",
      kabupatenKota: "Jombang",
      provinsi: "Jawa Timur",
      kodePos: "61411",
      koordinat: "-7.5623, 112.2314",
      statusTinggal: "Bersama Orang Tua",
      jarakSekolah: "2 km"
    },
    orangTua: {
      ayah: {
        nama: "Drs. H. Lukman Hakim",
        nik: "3517011005720002",
        tempatLahir: "Jombang",
        tanggalLahir: "1972-05-10",
        pendidikan: "S1",
        pekerjaan: "PNS Madrasah/Guru",
        penghasilan: "Rp 4.000.000 - Rp 6.000.000",
        noHp: "081234567890"
      },
      ibu: {
        nama: "Hj. Khadijah, S.Ag.",
        nik: "3517011508750004",
        tempatLahir: "Kediri",
        tanggalLahir: "1975-08-15",
        pendidikan: "S1",
        pekerjaan: "Ibu Rumah Tangga",
        penghasilan: "Tidak Berpenghasilan",
        noHp: "081987654321"
      }
    },
    wali: undefined,
    dokumen: [
      {
        id: "doc_1_1",
        nama: "Kartu Keluarga",
        fileType: "PDF",
        uploadedAt: "2024-07-15",
        fileSize: "1.2 MB",
        url: "#"
      },
      {
        id: "doc_1_2",
        nama: "Akta Kelahiran",
        fileType: "JPG",
        uploadedAt: "2024-07-15",
        fileSize: "780 KB",
        url: "#"
      },
      {
        id: "doc_1_3",
        nama: "Pas Foto",
        fileType: "JPG",
        uploadedAt: "2026-06-04",
        fileSize: "320 KB",
        url: "#"
      }
    ],
    riwayatPendidikan: {
      asalSekolah: "MTs Negeri 1 Jombang",
      npsnAsal: "20584444",
      noIjazah: "DN-05/MTs/12/0351234",
      noSkhun: "MTs-012938128",
      tahunLulus: "2024",
      tanggalMasuk: "2024-07-15",
      jalurPenerimaan: "Reguler",
      kelasAwal: "X-A",
      jurusanPeminatan: "MIPA",
      tahunPelajaranMasuk: "2024/2025"
    },
    kurikulumType: "Merdeka",
    akademikMerdeka: {
      nilaiIntrakurikuler: {
        "Al-Qur'an Hadits": 92,
        "Aqidah Akhlak": 94,
        "Fiqih": 90,
        "Sejarah Kebudayaan Islam": 88,
        "Pendidikan Pancasila": 85,
        "Bahasa Indonesia": 86,
        "Bahasa Arab": 91,
        "Bahasa Inggris": 82,
        "Matematika": 87,
        "Fisika": 89,
        "Kimia": 86,
        "Biologi": 90
      },
      capaianPembelajaran: {
        "Al-Qur'an Hadits": "Sangat baik dalam memahami tajwid dan hafalan surah-surah pendek pilihan.",
        "Aqidah Akhlak": "Menunjukkan pemahaman mendalam tentang akhlakul karimah dan asmaul husna.",
        "Bahasa Arab": "Aktif berdialog lisan dan terampil menyusun insya' sederhana."
      },
      nilaiP5: [
        {
          projek: "Kearifan Lokal: Melestarikan Sholawat Al-Banjari di Era Modern",
          nilai: "Sangat Berkembang",
          deskripsi: "Siswa menunjukkan inisiatif tinggi dalam melatih kelompok banjari madrasah dan menjaga kelestarian tradisi lokal."
        },
        {
          projek: "Gaya Hidup Berkelanjutan: Madrasah Go-Green bebas Sampah Plastik",
          nilai: "Sesuai Harapan",
          deskripsi: "Menunjukkan kepedulian terhadap pemilahan sampah organik dan anorganik di lingkungan kelas."
        }
      ],
      ekstrakurikuler: [
        { nama: "Al-Banjari", nilai: "A", keterangan: "Sangat aktif sebagai pemukul rebana (terbang) dan vokalis utama." },
        { nama: "Pramuka", nilai: "B", keterangan: "Cukup aktif berpartisipasi dalam perkemahan Jumat-Sabtu." }
      ],
      kehadiran: { sakit: 1, izin: 2, tanpaKeterangan: 0 },
      catatanWaliKelas: "Pertahankan prestasi belajarmu, keaktifan beribadah berjamaah, dan bantu asrama dalam melatih adab adik kelas.",
      kenaikanKelas: "Naik ke kelas XII"
    },
    prestasi: [
      {
        id: "pres_1_1",
        jenis: "Non Akademik",
        kategori: "Keagamaan",
        namaLomba: "Musabaqah Tilawatil Qur'an (MTQ) Pelajar",
        tingkat: "Kabupaten",
        tahun: "2025",
        juara: "Juara 1"
      },
      {
        id: "pres_1_2",
        jenis: "Akademik",
        namaLomba: "Olimpiade Kimia Madrasah se-Jawa Timur",
        tingkat: "Provinsi",
        tahun: "2025",
        juara: "Harapan I"
      }
    ],
    organisasi: {
      osis: true,
      pramuka: true,
      pmr: false,
      paskibra: false,
      ippnu: true, // IPNU
      lainnya: "Remaja Islam Masjid Madrasah (RISMA)"
    },
    mutasi: {
      jenis: "Tidak Ada",
      noSurat: "",
      tanggal: "",
      alasan: ""
    }
  },
  {
    id: "std_2",
    nis: "12346",
    nisn: "0082345678",
    namaLengkap: "Fatimah Al-Zahra",
    namaPanggilan: "Fatimah",
    jenisKelamin: "Perempuan",
    tempatLahir: "Kediri",
    tanggalLahir: "2008-09-21",
    nik: "3506021210080003",
    agama: "Islam",
    kewaganegaraan: "WNI",
    anakKe: 2,
    jumlahSaudara: 3,
    bahasaSehariHari: "Bahasa Indonesia & Jawa halus",
    hobi: "Seni Lukis & Menulis Cerpen",
    citaCita: "Psikolog / Guru BK",
    golonganDarah: "A",
    tinggiBadan: 159,
    beratBadan: 48,
    fotoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
    kelasSaatIni: "XII-IPS",
    statusSiswa: "Aktif",
    alamat: {
      jalan: "Jl. KH. Hasyim Asy'ari Desa Tebuireng",
      rtRw: "04/02",
      desaKelurahan: "Cukir",
      kecamatan: "Diwek",
      kabupatenKota: "Jombang",
      provinsi: "Jawa Timur",
      kodePos: "61471",
      koordinat: "-7.6142, 112.2241",
      statusTinggal: "Pondok Pesantren",
      jarakSekolah: "4 km"
    },
    orangTua: {
      ayah: {
        nama: "KH. Ahmad Syamsuddin",
        nik: "3506021008680001",
        tempatLahir: "Kediri",
        tanggalLahir: "1968-08-10",
        pendidikan: "S1",
        pekerjaan: "Guru Swasta / Kyai",
        penghasilan: "Rp 3.000.000 - Rp 5.000.000",
        noHp: "081122334455"
      },
      ibu: {
        nama: "Nyai Hj. Ummu Kulsum",
        nik: "3506025501720005",
        tempatLahir: "Jombang",
        tanggalLahir: "1972-01-25",
        pendidikan: "SLTA",
        pekerjaan: "Wiraswasta Toko Kitab",
        penghasilan: "Rp 2.000.000 - Rp 4.000.000",
        noHp: "085522334411"
      }
    },
    wali: undefined,
    dokumen: [
      {
        id: "doc_2_1",
        nama: "Kartu Keluarga",
        fileType: "PDF",
        uploadedAt: "2023-07-15",
        fileSize: "1.5 MB",
        url: "#"
      },
      {
        id: "doc_2_2",
        nama: "Akta Kelahiran",
        fileType: "PDF",
        uploadedAt: "2023-07-15",
        fileSize: "910 KB",
        url: "#"
      }
    ],
    riwayatPendidikan: {
      asalSekolah: "SMP Khairiyah Hasyim",
      npsnAsal: "20584678",
      noIjazah: "DN-05/SMP/13/0876543",
      noSkhun: "SMP-198754215",
      tahunLulus: "2023",
      tanggalMasuk: "2023-07-15",
      jalurPenerimaan: "Prestasi",
      kelasAwal: "X-B",
      jurusanPeminatan: "IPS",
      tahunPelajaranMasuk: "2023/2024"
    },
    kurikulumType: "K13",
    akademikK13: {
      spiritualKi1: "Sangat Baik (A)",
      sosialKi2: "Sangat Baik (A)",
      pengetahuanKi3: {
        "Al-Qur'an Hadits": 94,
        "Aqidah Akhlak": 95,
        "Fiqih": 92,
        "Sejarah Kebudayaan Islam": 96,
        "Pendidikan Pancasila": 88,
        "Bahasa Indonesia": 90,
        "Bahasa Arab": 95,
        "Bahasa Inggris": 85,
        "Sosiologi": 92,
        "Ekonomi": 89,
        "Geografi": 91,
        "Sejarah Indonesia": 93
      },
      keterampilanKi4: {
        "Al-Qur'an Hadits": 95,
        "Sejarah Kebudayaan Islam": 94,
        "Bahasa Indonesia": 91,
        "Bahasa Arab": 96,
        "Sosiologi": 90
      },
      ekstrakurikuler: [
        { nama: "Kaligrafi", nilai: "A", keterangan: "Karya lukis khot naskhi sangat rapi dan berestetika tinggi." },
        { nama: "IPPNU", nilai: "A", keterangan: "Sangat berjiwa kepemimpinan sebagai Ketua Ranting IPPNU." }
      ],
      catatanWaliKelas: "Anak yang berbudi pekerti luhur, berprestasi secara moral dan akademik. Serta panutan kebersihan di asrama.",
      kehadiran: { sakit: 0, izin: 1, tanpaKeterangan: 0 },
      kenaikanKelas: "Lulus Madrasah Aliyah"
    },
    prestasi: [
      {
        id: "pres_2_1",
        jenis: "Non Akademik",
        kategori: "Seni",
        namaLomba: "Khot/Kaligrafi Hiasan Mushaf POSPEDA Jatim",
        tingkat: "Provinsi",
        tahun: "2024",
        juara: "Juara 2"
      }
    ],
    organisasi: {
      osis: false,
      pramuka: true,
      pmr: false,
      paskibra: false,
      ippnu: true, // IPPNU IPNU
      lainnya: "IPPNU Komisariat Madrasah"
    },
    mutasi: {
      jenis: "Tidak Ada",
      noSurat: "",
      tanggal: "",
      alasan: ""
    }
  },
  {
    id: "std_3",
    nis: "12350",
    nisn: "0103456789",
    namaLengkap: "Ahmad Fauzi",
    namaPanggilan: "Fauzi",
    jenisKelamin: "Laki-laki",
    tempatLahir: "Surabaya",
    tanggalLahir: "2010-02-05",
    nik: "3578040502100002",
    agama: "Islam",
    kewaganegaraan: "WNI",
    anakKe: 3,
    jumlahSaudara: 4,
    bahasaSehariHari: "Bahasa Indonesia",
    hobi: "Robotik & Sepakbola",
    citaCita: "Insinyur Komputer & IT",
    golonganDarah: "B",
    tinggiBadan: 161,
    beratBadan: 50,
    fotoUrl: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=150",
    kelasSaatIni: "X-A",
    statusSiswa: "Aktif",
    alamat: {
      jalan: "Perumahan Indah Mulia No. D-6",
      rtRw: "06/10",
      desaKelurahan: "Ploso",
      kecamatan: "Peterongan",
      kabupatenKota: "Jombang",
      provinsi: "Jawa Timur",
      kodePos: "61481",
      koordinat: "-7.5451, 112.2592",
      statusTinggal: "Bersama Orang Tua",
      jarakSekolah: "3 km"
    },
    orangTua: {
      ayah: {
        nama: "Ir. Heri Prasetyo",
        nik: "3578041009770001",
        tempatLahir: "Surabaya",
        tanggalLahir: "1977-09-10",
        pendidikan: "S1",
        pekerjaan: "Karyawan Swasta BUMN",
        penghasilan: "Rp 6.000.000 - Rp 10.000.000",
        noHp: "081333444555"
      },
      ibu: {
        nama: "Dewi Lestari, S.E.",
        nik: "3578045512790006",
        tempatLahir: "Mojokerto",
        tanggalLahir: "1979-12-15",
        pendidikan: "S1",
        pekerjaan: "Wiraswasta",
        penghasilan: "Rp 2.000.000 - Rp 4.000.000",
        noHp: "085664445555"
      }
    },
    wali: undefined,
    dokumen: [
      {
        id: "doc_3_1",
        nama: "Kartu Keluarga",
        fileType: "PDF",
        uploadedAt: "2025-07-10",
        fileSize: "1.1 MB",
        url: "#"
      },
      {
        id: "doc_3_2",
        nama: "KIP/PIP",
        fileType: "PDF",
        uploadedAt: "2025-07-12",
        fileSize: "650 KB",
        url: "#"
      }
    ],
    riwayatPendidikan: {
      asalSekolah: "SMP Negeri 1 Peterongan",
      npsnAsal: "20584123",
      noIjazah: "DN-05/SMP/15/0129381",
      noSkhun: "",
      tahunLulus: "2025",
      tanggalMasuk: "2025-07-12",
      jalurPenerimaan: "Reguler",
      kelasAwal: "X-A",
      jurusanPeminatan: "Umum",
      tahunPelajaranMasuk: "2025/2026"
    },
    kurikulumType: "Merdeka",
    akademikMerdeka: {
      nilaiIntrakurikuler: {
        "Al-Qur'an Hadits": 84,
        "Aqidah Akhlak": 86,
        "Fiqih": 85,
        "Sejarah Kebudayaan Islam": 83,
        "Pendidikan Pancasila": 87,
        "Bahasa Indonesia": 89,
        "Bahasa Arab": 78,
        "Bahasa Inggris": 88,
        "Matematika": 92,
        "Informatika": 95,
        "Fisika": 86,
        "Kimia": 84,
        "Biologi": 82
      },
      capaianPembelajaran: {
        "Informatika": "Sangat kompeten dalam algoritma pemrograman dan perancangan jaringan.",
        "Matematika": "Sangat cepat menyelesaikan persoalan fungsi linear dan statistika deskriptif."
      },
      nilaiP5: [
        {
          projek: "Kewirausahaan: Membuat Web Profil UMKM Jombang",
          nilai: "Sangat Berkembang",
          deskripsi: "Mampu menyusun struktur kode HTML & Tailwind yang responsive untuk website promosi UMKM sandal lokal."
        }
      ],
      ekstrakurikuler: [
        { nama: "Pramuka", nilai: "A", keterangan: "Aktif, disiplin tinggi, memiliki bekal survival yang mumpuni." },
        { nama: "Robotik", nilai: "A", keterangan: "Merancang robot line follower perwakilan madrasah." }
      ],
      kehadiran: { sakit: 2, izin: 0, tanpaKeterangan: 1 },
      catatanWaliKelas: "Tingkatkan ketekunan dalam belajar bahasa asing, potensi IT-mu sangat cerah untuk masa depan.",
      kenaikanKelas: "Naik ke kelas XI"
    },
    prestasi: [
      {
        id: "pres_3_1",
        jenis: "Akademik",
        namaLomba: "Lomba Karya Ilmiah Remaja (KIR) Robotik",
        tingkat: "Kabupaten",
        tahun: "2026",
        juara: "Juara 3"
      }
    ],
    organisasi: {
      osis: true,
      pramuka: true,
      pmr: false,
      paskibra: false,
      ippnu: false,
      lainnya: ""
    },
    mutasi: {
      jenis: "Tidak Ada",
      noSurat: "",
      tanggal: "",
      alasan: ""
    }
  },
  {
    id: "std_4",
    nis: "12341",
    nisn: "0096654321",
    namaLengkap: "Siti Nurul Hidayah",
    namaPanggilan: "Nurul",
    jenisKelamin: "Perempuan",
    tempatLahir: "Sidoarjo",
    tanggalLahir: "2009-08-04",
    nik: "3515031008090001",
    agama: "Islam",
    kewaganegaraan: "WNI",
    anakKe: 1,
    jumlahSaudara: 1,
    bahasaSehariHari: "Bahasa Indonesia",
    hobi: "Membaca komik & Pidato",
    citaCita: "Diplomat / Politisi",
    golonganDarah: "AB",
    tinggiBadan: 157,
    beratBadan: 46,
    fotoUrl: "https://images.unsplash.com/photo-1534751516642-a131ffd473fd?auto=format&fit=crop&q=80&w=150",
    kelasSaatIni: "XI-MIPA",
    statusSiswa: "Mutasi",
    alamat: {
      jalan: "Jl. Mojosongo No. 11B",
      rtRw: "03/01",
      desaKelurahan: "Balongsari",
      kecamatan: "Tembelang",
      kabupatenKota: "Jombang",
      provinsi: "Jawa Timur",
      kodePos: "61452",
      koordinat: "-7.5255, 112.2455",
      statusTinggal: "Bersama Orang Tua",
      jarakSekolah: "1 km"
    },
    orangTua: {
      ayah: {
        nama: "H. Joko Susilo, M.Si.",
        nik: "3515031005740003",
        tempatLahir: "Sidoarjo",
        tanggalLahir: "1974-05-10",
        pendidikan: "S2",
        pekerjaan: "Dosen Swasta",
        penghasilan: "Rp 6.000.000 - Rp 10.000.000",
        noHp: "081232323232"
      },
      ibu: {
        nama: "Hj. Ratna Sari, S.Pd.",
        nik: "3515035510760002",
        tempatLahir: "Surabaya",
        tanggalLahir: "1976-10-15",
        pendidikan: "S1",
        pekerjaan: "Guru Swasta",
        penghasilan: "Rp 2.000.000 - Rp 4.000.000",
        noHp: "081232325555"
      }
    },
    wali: undefined,
    dokumen: [
      {
        id: "doc_4_1",
        nama: "Surat Pindah",
        fileType: "PDF",
        uploadedAt: "2025-05-10",
        fileSize: "850 KB",
        url: "#"
      }
    ],
    riwayatPendidikan: {
      asalSekolah: "MA Nahdlatul Ulama Sidoarjo",
      npsnAsal: "20584999",
      noIjazah: "",
      noSkhun: "",
      tahunLulus: "",
      tanggalMasuk: "2025-05-15",
      jalurPenerimaan: "Mutasi Pindah",
      kelasAwal: "XI-MIPA",
      jurusanPeminatan: "MIPA",
      tahunPelajaranMasuk: "2025/2026"
    },
    kurikulumType: "Merdeka",
    akademikMerdeka: {
      nilaiIntrakurikuler: {
        "Al-Qur'an Hadits": 88,
        "Aqidah Akhlak": 87,
        "Fiqih": 85,
        "Matematika": 80,
        "Fisika": 82
      },
      capaianPembelajaran: {},
      nilaiP5: [],
      ekstrakurikuler: [],
      kehadiran: { sakit: 0, izin: 0, tanpaKeterangan: 0 },
      catatanWaliKelas: "Siswa mutasi yang cepat beradaptasi dengan materi pesantren.",
      kenaikanKelas: "Naik ke kelas XII"
    },
    prestasi: [],
    organisasi: {
      osis: false,
      pramuka: false,
      pmr: false,
      paskibra: false,
      ippnu: true,
      lainnya: ""
    },
    mutasi: {
      jenis: "Pindah Masuk",
      noSurat: "B-465/MA.NU/V/2025",
      tanggal: "2025-05-12",
      alasan: "Mengikuti kepindahan tempat tinggal orang tua dan ingin mondok."
    }
  },
  {
    id: "std_5",
    nis: "12211",
    nisn: "0071234567",
    namaLengkap: "Rahmat Santoso",
    namaPanggilan: "Rahmat",
    jenisKelamin: "Laki-laki",
    tempatLahir: "Jombang",
    tanggalLahir: "2007-11-19",
    nik: "3517011911070001",
    agama: "Islam",
    kewaganegaraan: "WNI",
    anakKe: 1,
    jumlahSaudara: 3,
    bahasaSehariHari: "Jawa",
    hobi: "Olahraga Pencak Silat",
    citaCita: "Aparat Keamanan / TNI",
    golonganDarah: "O",
    tinggiBadan: 173,
    beratBadan: 65,
    fotoUrl: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=150",
    kelasSaatIni: "XII-IPS",
    statusSiswa: "Alumni",
    alamat: {
      jalan: "Dusun Banu Hasyim Rt.2 Rw.1",
      rtRw: "02/01",
      desaKelurahan: "Tembelang",
      kecamatan: "Tembelang",
      kabupatenKota: "Jombang",
      provinsi: "Jawa Timur",
      kodePos: "61452",
      koordinat: "-7.5112, 112.2411",
      statusTinggal: "Bersama Orang Tua",
      jarakSekolah: "0.5 km"
    },
    orangTua: {
      ayah: {
        nama: "Abdul Manan",
        nik: "3517011002650002",
        tempatLahir: "Jombang",
        tanggalLahir: "1965-02-10",
        pendidikan: "SD",
        pekerjaan: "Petani",
        penghasilan: "Rp 1.000.000 - Rp 2.000.000",
        noHp: "081211112222"
      },
      ibu: {
        nama: "Sulastri",
        nik: "3517015505700005",
        tempatLahir: "Jombang",
        tanggalLahir: "1970-05-15",
        pendidikan: "SLTP",
        pekerjaan: "Buruh Tani",
        penghasilan: "Kurang dari Rp 1.000.000",
        noHp: "081211113333"
      }
    },
    wali: undefined,
    dokumen: [
      {
        id: "doc_5_1",
        nama: "Ijazah MA",
        fileType: "PDF",
        uploadedAt: "2025-06-20",
        fileSize: "2.4 MB",
        url: "#"
      }
    ],
    riwayatPendidikan: {
      asalSekolah: "MTs Banu Hasyim",
      npsnAsal: "20584223",
      noIjazah: "DN-05/MTs/10/0123121",
      noSkhun: "",
      tahunLulus: "2022",
      tanggalMasuk: "2022-07-15",
      jalurPenerimaan: "Reguler",
      kelasAwal: "X-A",
      jurusanPeminatan: "IPS",
      tahunPelajaranMasuk: "2022/2023"
    },
    kurikulumType: "K13",
    akademikK13: {
      spiritualKi1: "Sangat Baik (A)",
      sosialKi2: "Baik (B)",
      pengetahuanKi3: {
        "Al-Qur'an Hadits": 85,
        "Aqidah Akhlak": 87,
        "Fiqih": 82,
        "Sosiologi": 88,
        "Geografi": 84,
        "Ekonomi": 80
      },
      keterampilanKi4: {
        "Sosiologi": 86,
        "Geografi": 85
      },
      ekstrakurikuler: [
        { nama: "Pagar Nusa", nilai: "A", keterangan: "Sangat disiplin dan menguasai teknik tanding kelas B putra." }
      ],
      catatanWaliKelas: "Selamat atas kelulusan Anda. Sukses terus di perjuangan pengabdian bermasyarakat.",
      kehadiran: { sakit: 1, izin: 3, tanpaKeterangan: 0 },
      kenaikanKelas: "Lulus"
    },
    prestasi: [
      {
        id: "pres_5_1",
        jenis: "Non Akademik",
        kategori: "Olahraga",
        namaLomba: "Kejuaraan Pencak Silat Pagar Nusa Jombang",
        tingkat: "Kabupaten",
        tahun: "2024",
        juara: "Juara 1"
      }
    ],
    organisasi: {
      osis: false,
      pramuka: true,
      pmr: false,
      paskibra: true,
      ippnu: false,
      lainnya: "Pencak Silat Pagar Nusa"
    },
    mutasi: {
      jenis: "Tidak Ada",
      noSurat: "",
      tanggal: "",
      alasan: ""
    },
    alumni: {
      isAlumni: true,
      tahunLulus: "2025",
      noIjazah: "MA-120042-005612",
      noSeriIjazah: "S-5432123",
      tanggalKelulusan: "2025-06-15",
      nilaiAkhir: 84.5,
      perguruanTinggiTujuan: "UIN Maulana Malik Ibrahim Malang",
      statusAlumni: "Kuliah"
    }
  }
];

export const initialClasses: DataKelas[] = [
  { id: "cls_1", namaKelas: "X-A", waliKelasId: "usr_wali_x", waliKelasNama: "Ustadzah Hamidah K., S.Pd.", tahunPelajaran: "2025/2026", kurikulum: "Merdeka", keterangan: "Kelas X Unggulan Tahfidz" },
  { id: "cls_2", namaKelas: "XI-MIPA", waliKelasId: "usr_wali_xi", waliKelasNama: "Ustadzah Siti Aminah, S.Pd.", tahunPelajaran: "2025/2026", kurikulum: "Merdeka", keterangon: "Rombel IPA Lanjutan" } as any,
  { id: "cls_3", namaKelas: "XII-IPS", waliKelasId: "usr_wali_xii", waliKelasNama: "Ustadz Thohir Syamsudin, M.Pd.", tahunPelajaran: "2025/2026", kurikulum: "K13", keterangan: "Siswa angkatan kelulusan" }
];

