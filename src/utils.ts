/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Siswa, AktivitasLog, MadrasahProfile, DataKelas } from "./types";

// Persist data in local storage
export const saveSiswaData = (data: Siswa[]) => {
  localStorage.setItem("banuhasyim_siswa_db", JSON.stringify(data));
};

export const saveClassesData = (data: DataKelas[]) => {
  localStorage.setItem("banuhasyim_classes_db", JSON.stringify(data));
};

export const loadClassesData = (fallback: DataKelas[]): DataKelas[] => {
  const saved = localStorage.getItem("banuhasyim_classes_db");
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error("Error parsing stored classes", e);
    }
  }
  return fallback;
};

export const loadSiswaData = (fallback: Siswa[]): Siswa[] => {
  const saved = localStorage.getItem("banuhasyim_siswa_db");
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error("Error parsing stored siswa", e);
    }
  }
  return fallback;
};

export const saveMadrasahProfile = (profile: MadrasahProfile) => {
  localStorage.setItem("banuhasyim_madrasah_profile", JSON.stringify(profile));
};

export const loadMadrasahProfile = (fallback: MadrasahProfile): MadrasahProfile => {
  const saved = localStorage.getItem("banuhasyim_madrasah_profile");
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error("Error parsing stored profile", e);
    }
  }
  return fallback;
};

export const saveAktivitasLogs = (logs: AktivitasLog[]) => {
  localStorage.setItem("banuhasyim_activity_logs", JSON.stringify(logs));
};

export const loadAktivitasLogs = (fallback: AktivitasLog[]): AktivitasLog[] => {
  const saved = localStorage.getItem("banuhasyim_activity_logs");
  if (saved) {
    try {
      return JSON.parse(saved);
    } catch (e) {
      console.error("Error parsing stored logs", e);
    }
  }
  return fallback;
};

export const addActivityLog = (
  user: string,
  role: string,
  action: string,
  detail: string
): AktivitasLog => {
  const logs = loadAktivitasLogs([]);
  const newLog: AktivitasLog = {
    id: "log_" + Date.now(),
    timestamp: new Date().toISOString(),
    user,
    role,
    aktivitas: action,
    detail
  };
  saveAktivitasLogs([newLog, ...logs]);
  return newLog;
};

// QR Code SVG Generator (Simple local algorithm to render pixel matrix for student NIS)
export const generateSimpleQRUrl = (nis: string, name: string): string => {
  // Return a beautiful dynamic placeholder that displays the student's NIS on quick scan simulation
  return `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=BukuInduk-MABanuHasyim-NIS-${nis}-${encodeURIComponent(name)}`;
};

// Alternatif: SVG QR Code Renderer inline untuk kemudahan offline
export const renderQRMatrixSVG = (nis: string) => {
  // Generates a simulated but highly realistic looking grid pattern SVG based on NIS seed
  const size = 12;
  const cells: boolean[][] = [];
  const seedNum = parseInt(nis) || 12345;
  
  for (let r = 0; r < size; r++) {
    cells[r] = [];
    for (let c = 0; c < size; c++) {
      // Create interesting symmetric/non-symmetric block motifs
      if (
        (r < 3 && c < 3) || // top-left finder
        (r < 3 && c > size - 4) || // top-right finder
        (r > size - 4 && c < 3) // bottom-left finder
      ) {
        cells[r][c] = (r === 0 || r === 2 || c === 0 || c === 2) || (r === 1 && c === 1);
      } else {
        const hash = (r * 13 + c * 37 + seedNum) % 11;
        cells[r][c] = hash % 2 === 0;
      }
    }
  }
  
  return cells;
};

// Export to excel (CSVs which open natively in MS Excel)
export const exportToExcel = (s_list: Siswa[], criteria: string = "semua") => {
  let content = "NO,NIS,NISN,NAMA LENGKAP,JENIS KELAMIN,KELAS,STATUS,TEMPAT LAHIR,TANGGAL LAHIR,NIK,AGAMA,ALAMAT,ASAL SEKOLAH,NAMA AYAH,NAMA IBU,PENGHASILAN AYAH\n";
  s_list.forEach((s, idx) => {
    const row = [
      idx + 1,
      s.nis,
      s.nisn,
      `"${s.namaLengkap.replace(/"/g, '""')}"`,
      s.jenisKelamin,
      s.kelasSaatIni,
      s.statusSiswa,
      s.tempatLahir,
      s.tanggalLahir,
      `'${s.nik}`,
      s.agama,
      `"${s.alamat.jalan}, Rt/Rw ${s.alamat.rtRw}, ${s.alamat.desaKelurahan}, ${s.alamat.kecamatan}, ${s.alamat.kabupatenKota}"`,
      `"${s.riwayatPendidikan.asalSekolah}"`,
      `"${s.orangTua.ayah.nama}"`,
      `"${s.orangTua.ibu.nama}"`,
      `"${s.orangTua.ayah.penghasilan}"`
    ].join(",");
    content += row + "\n";
  });

  const blob = new Blob(["\ufeff" + content], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.setAttribute("href", url);
  link.setAttribute("download", `Buku_Induk_MA_Banu_Hasyim_${criteria}_${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = "hidden";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
