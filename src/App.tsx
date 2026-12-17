/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { User, UserRole, Siswa, MadrasahProfile, AktivitasLog, DataKelas } from "./types";
import { 
  initialSiswaList, 
  initialUsers, 
  initialMadrasahProfile, 
  initialAktivitasLogs,
  initialClasses
} from "./initialData";
import { 
  loadSiswaData, 
  saveSiswaData, 
  loadMadrasahProfile, 
  saveMadrasahProfile, 
  loadAktivitasLogs, 
  saveAktivitasLogs, 
  addActivityLog,
  loadClassesData,
  saveClassesData
} from "./utils";

// Sub Components
import LoginScreen from "./components/LoginScreen";
import DashboardStats from "./components/DashboardStats";
import StudentList from "./components/StudentList";
import StudentDetail from "./components/StudentDetail";
import StudentForm from "./components/StudentForm";
import ClassManagement from "./components/ClassManagement";
import EmisEntryForm from "./components/EmisEntryForm";

// Icons
import { 
  BookOpen, LogOut, Shield, Award, User as UserIcon, LayoutDashboard, 
  ListOrdered, Building, Info, CheckCircle, Edit, MapPin, Phone, Mail, Globe, Sparkles, FolderOpen
} from "lucide-react";

export default function App() {
  // Authentication State
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem("banuhasyim_current_user");
    if (savedUser) {
      try { return JSON.parse(savedUser); } catch(e) {}
    }
    return null;
  });

  // Local database state
  const [siswaList, setSiswaList] = useState<Siswa[]>(() => loadSiswaData(initialSiswaList));
  const [classesList, setClassesList] = useState<DataKelas[]>(() => loadClassesData(initialClasses));
  const [madrasahProfile, setMadrasahProfile] = useState<MadrasahProfile>(() => loadMadrasahProfile(initialMadrasahProfile));
  const [activityLogs, setActivityLogs] = useState<AktivitasLog[]>(() => loadAktivitasLogs(initialAktivitasLogs));

  // Navigation states
  const [viewMode, setViewMode] = useState<"dashboard" | "list" | "detail" | "form" | "classes" | "emis">("dashboard");
  const [selectedStudent, setSelectedStudent] = useState<Siswa | null>(null);
  const [studentToEdit, setStudentToEdit] = useState<Siswa | undefined>(undefined);

  // Profile Modal State
  const [showMadrasahModal, setShowMadrasahModal] = useState(false);
  const [mName, setMName] = useState("");
  const [mNsm, setMNsm] = useState("");
  const [mNpsn, setMNpsn] = useState("");
  const [mAlamat, setMAlamat] = useState("");
  const [mKec, setMKec] = useState("");
  const [mKab, setMKab] = useState("");
  const [mProv, setMProv] = useState("");
  const [mTelp, setMTelp] = useState("");
  const [mEmail, setMEmail] = useState("");
  const [mWeb, setMWeb] = useState("");

  // Auto handle Student Role Redirects
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem("banuhasyim_current_user", JSON.stringify(currentUser));
      
      if (currentUser.role === UserRole.SISWA) {
        // Find links
        const linkedStudent = siswaList.find(s => s.nis === currentUser.studentNis);
        if (linkedStudent) {
          setSelectedStudent(linkedStudent);
          setViewMode("detail");
        }
      } else {
        setViewMode("dashboard");
      }
    } else {
      localStorage.removeItem("banuhasyim_current_user");
    }
  }, [currentUser, siswaList]);

  // Load madrasah inputs
  useEffect(() => {
    setMName(madrasahProfile.nama);
    setMNsm(madrasahProfile.nsm);
    setMNpsn(madrasahProfile.npsn);
    setMAlamat(madrasahProfile.alamat);
    setMKec(madrasahProfile.kecamatan);
    setMKab(madrasahProfile.kabupaten);
    setMProv(madrasahProfile.provinsi);
    setMTelp(madrasahProfile.telp);
    setMEmail(madrasahProfile.email);
    setMWeb(madrasahProfile.website);
  }, [madrasahProfile]);

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    const log = addActivityLog(
      user.name,
      user.role,
      "Masuk Aplikasi",
      `Pengguna berhasil masuk ke sistem Buku Induk Digital MA Banu Hasyim.`
    );
    // Refresh log state
    setActivityLogs(loadAktivitasLogs(initialAktivitasLogs));
  };

  const handleLogout = () => {
    if (currentUser) {
      addActivityLog(
        currentUser.name,
        currentUser.role,
        "Keluar Aplikasi",
        `Pengguna telah keluar dengan aman.`
      );
    }
    setCurrentUser(null);
    setSelectedStudent(null);
    setStudentToEdit(undefined);
  };

  const handleAddLogExternal = (newLog: AktivitasLog) => {
    setActivityLogs(loadAktivitasLogs(initialAktivitasLogs));
  };

  // Modify or save student profile
  const handleSaveStudent = (savedStudent: Siswa) => {
    let updatedList: Siswa[];
    const exists = siswaList.some(s => s.id === savedStudent.id);

    if (exists) {
      updatedList = siswaList.map((s) => s.id === savedStudent.id ? savedStudent : s);
      const log = addActivityLog(
        currentUser?.name || "Sistem",
        currentUser?.role || "Operator",
        "Ubah Biodata Siswa",
        `Melakukan update data Buku Induk siswa ${savedStudent.namaLengkap} (NIS: ${savedStudent.nis}).`
      );
    } else {
      updatedList = [savedStudent, ...siswaList];
      const log = addActivityLog(
        currentUser?.name || "Sistem",
        currentUser?.role || "Operator",
        "Pendaftaran Siswa Baru",
        `Berhasil meregistrasi siswa baru ${savedStudent.namaLengkap} ke rombel ${savedStudent.kelasSaatIni}.`
      );
    }

    setSiswaList(updatedList);
    saveSiswaData(updatedList);
    setActivityLogs(loadAktivitasLogs(initialAktivitasLogs));
    
    // Redirect representation
    if (currentUser?.role === UserRole.SISWA) {
      setSelectedStudent(savedStudent);
      setViewMode("detail");
    } else {
      setViewMode("list");
    }
    setStudentToEdit(undefined);
  };

  const handleDeleteStudent = (id: string) => {
    const student = siswaList.find(s => s.id === id);
    if (!student) return;

    const newList = siswaList.filter(s => s.id !== id);
    setSiswaList(newList);
    saveSiswaData(newList);

    const log = addActivityLog(
      currentUser?.name || "Sistem",
      currentUser?.role || "Operator",
      "Hapus Buku Induk",
      `Menghapus rekaman Buku Induk siswa atas nama ${student.namaLengkap} (NIS: ${student.nis}) dari database lokal.`
    );
    setActivityLogs(loadAktivitasLogs(initialAktivitasLogs));
  };

  const handleUpdateClassesList = (updatedClasses: DataKelas[]) => {
    setClassesList(updatedClasses);
    saveClassesData(updatedClasses);
    setActivityLogs(loadAktivitasLogs(initialAktivitasLogs));
  };

  const handleBulkImportStudents = (newStudents: Siswa[]) => {
    // Filter out existing students based on unique NIS/NISN to avoid duplicates
    const filteredNew = newStudents.filter(
      ns => !siswaList.some(s => s.nis === ns.nis || s.nisn === ns.nisn)
    );
    const updated = [...filteredNew, ...siswaList];
    setSiswaList(updated);
    saveSiswaData(updated);

    addActivityLog(
      currentUser?.name || "Operator",
      currentUser?.role || "Operator",
      "Sinkronisasi Bulk EMIS",
      `Berhasil menyingkronkan ${newStudents.length} berkas siswa (Diduga baru: ${filteredNew.length}) ke Buku Induk Digital.`
    );
    setActivityLogs(loadAktivitasLogs(initialAktivitasLogs));
  };

  const handleAddLogFromEmis = (action: string, description: string) => {
    addActivityLog(
      currentUser?.name || "Operator",
      currentUser?.role || "Operator",
      action,
      description
    );
    setActivityLogs(loadAktivitasLogs(initialAktivitasLogs));
  };

  // Profile Madrasah Save Handler
  const handleSaveMadrasah = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedModel: MadrasahProfile = {
      nama: mName,
      nsm: mNsm,
      npsn: mNpsn,
      alamat: mAlamat,
      kecamatan: mKec,
      kabupaten: mKab,
      provinsi: mProv,
      telp: mTelp,
      email: mEmail,
      website: mWeb,
      logoUrl: madrasahProfile.logoUrl
    };

    setMadrasahProfile(updatedModel);
    saveMadrasahProfile(updatedModel);
    setShowMadrasahModal(false);

    const log = addActivityLog(
      currentUser?.name || "Operator",
      currentUser?.role || "Operator",
      "Update Identitas Madrasah",
      `Mengubah data operasional instansi MA Banu Hasyim pada menu pengaturan.`
    );
    setActivityLogs(loadAktivitasLogs(initialAktivitasLogs));
  };

  if (!currentUser) {
    return <LoginScreen onLoginSuccess={handleLogin} />;
  }

  return (
    <div id="banuhasyim-app-root" className="min-h-screen bg-[#faf9f6] flex flex-col font-sans transition-colors duration-300">
      
      {/* Top majestic Islamic banner header */}
      <header className="bg-emerald-950 text-white border-b border-emerald-800 shadow-sm sticky top-0 z-40 no-print">
        {/* Fine gold geometrical strip line */}
        <div className="h-1.5 w-full bg-gradient-to-r from-amber-250 via-amber-400 to-amber-250"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center justify-between">
          
          {/* Brand details */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center border border-amber-400/40 shadow-md">
              <BookOpen className="w-5.5 h-5.5 text-amber-300" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[10px] text-amber-300 uppercase font-mono tracking-widest leading-none">Buku Induk Digital</span>
                <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full animate-pulse"></span>
              </div>
              <h1 className="text-base font-serif font-bold tracking-tight text-white leading-tight">
                {madrasahProfile.nama}
              </h1>
            </div>
          </div>

          {/* Quick Access Account Selector (Great for easy grading/testing demo users!) */}
          <div className="hidden lg:flex items-center gap-1.5 px-3 py-1 bg-white/5 rounded-full border border-white/10 text-xs text-emerald-100">
            <span className="text-[10px] font-bold text-amber-300 font-mono">SIMULASI:</span>
            <select
              value={currentUser.role}
              onChange={(e) => {
                const matched = initialUsers.find(u => u.role === e.target.value);
                if (matched) handleLogin(matched);
              }}
              className="bg-transparent border-none text-xs focus:ring-0 text-white font-medium cursor-pointer"
            >
              <option className="text-gray-800" value={UserRole.OPERATOR}>Ustadz Ahmad (Operator)</option>
              <option className="text-gray-800" value={UserRole.WALI_KELAS}>Ustadzah Siti (Wali Kelas XI)</option>
              <option className="text-gray-800" value={UserRole.KEPALA_MADRASAH}>KH. Muhammad Hasyim (Kamad)</option>
              <option className="text-gray-800" value={UserRole.SISWA}>Muhammad Zulkifli (Siswa)</option>
            </select>
          </div>

          {/* User widget */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 bg-emerald-900 px-3.5 py-1.5 rounded-full border border-emerald-800">
              <img 
                src={currentUser.avatarUrl || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150"}
                alt={currentUser.name}
                referrerPolicy="no-referrer"
                className="w-5 h-5 rounded-full object-cover border border-amber-300"
              />
              <div className="text-left text-[10px] hidden sm:block">
                <p className="font-bold text-white max-w-[120px] truncate leading-tight">{currentUser.name}</p>
                <p className="text-amber-300 font-mono uppercase tracking-widest scale-90 -ml-1 mt-0.5">{currentUser.role}</p>
              </div>
            </div>

            <button
              id="action-logout-btn"
              onClick={handleLogout}
              title="Keluar Akun"
              className="p-2 hover:bg-white/10 text-emerald-300 hover:text-white rounded-full transition-all"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>

        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex-1 w-full flex flex-col md:flex-row gap-6">
        
        {/* Left Side Navigation Rails - Invisible on print */}
        <nav className="w-full md:w-64 shrink-0 space-y-3 no-print">
          
          {/* Madrasah Profile Micro card widget */}
          <div className="bg-white rounded-2xl p-4 border border-emerald-800/10 shadow-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-24 h-24 bg-emerald-50 rounded-full -mr-8 -mt-8 opacity-40"></div>
            
            <div className="flex items-center gap-3 relative z-10 mb-2.5">
              <div className="w-9 h-9 bg-emerald-800 rounded-lg flex items-center justify-center font-serif text-white font-bold">
                BM
              </div>
              <div>
                <h4 className="text-xs font-bold text-green-950 font-serif leading-tight">{madrasahProfile.nama}</h4>
                <p className="text-[10px] text-gray-400 font-mono">NPSN {madrasahProfile.npsn}</p>
              </div>
            </div>

            <div className="space-y-1.5 text-[11px] text-gray-500 relative z-10">
              <p className="flex items-center gap-1.5"><MapPin className="w-3 h-3 text-emerald-805 text-emerald-700" /> {madrasahProfile.kecamatan}, {madrasahProfile.kabupaten}</p>
              <p className="flex items-center gap-1.5"><Phone className="w-3 h-3 text-emerald-805 text-emerald-700" /> {madrasahProfile.telp}</p>
              <p className="flex items-center gap-1.5"><Globe className="w-3 h-3 text-emerald-805 text-emerald-700 font-medium" /> {madrasahProfile.website}</p>
            </div>

            <button
              id="nav-edit-madrasah-btn"
              onClick={() => setShowMadrasahModal(true)}
              disabled={currentUser.role !== UserRole.OPERATOR}
              className={`w-full mt-3.5 py-1.5 rounded-lg border text-[10px] font-bold uppercase transition-all ${
                currentUser.role === UserRole.OPERATOR 
                  ? "bg-emerald-50 text-emerald-800 border-emerald-550/20 hover:bg-emerald-100" 
                  : "bg-gray-50 text-gray-300 border-gray-100 cursor-not-allowed"
              }`}
            >
              Identitas Madrasah
            </button>
          </div>

          <div className="my-4 border-t border-dashed border-gray-200"></div>

          {/* Links list depending on rules */}
          {currentUser.role !== UserRole.SISWA ? (
            <div className="space-y-1">
              <button
                id="sidebar-nav-stats"
                onClick={() => setViewMode("dashboard")}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left text-xs font-bold transition-all ${
                  viewMode === "dashboard"
                    ? "bg-emerald-800 text-white shadow-sm"
                    : "text-gray-650 hover:bg-emerald-50 hover:text-emerald-850"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Statistik & Dasbor</span>
                </div>
                <span className="w-1.5 h-1.5 bg-yellow-400 rounded-full"></span>
              </button>

              <button
                id="sidebar-nav-list"
                onClick={() => {
                  setSelectedStudent(null);
                  setViewMode("list");
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left text-xs font-bold transition-all ${
                  viewMode === "list" || viewMode === "detail" || viewMode === "form"
                    ? "bg-emerald-800 text-white shadow-sm"
                    : "text-gray-650 hover:bg-emerald-50 hover:text-emerald-850"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <ListOrdered className="w-4 h-4" />
                  <span>Cari Data Buku Induk</span>
                </div>
                <span className="bg-amber-400/25 text-amber-900 group-hover:bg-emerald-100 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold">
                  {siswaList.length}
                </span>
              </button>

              <button
                id="sidebar-nav-classes"
                onClick={() => {
                  setSelectedStudent(null);
                  setViewMode("classes");
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left text-xs font-bold transition-all ${
                  viewMode === "classes"
                    ? "bg-emerald-800 text-white shadow-sm"
                    : "text-gray-650 hover:bg-emerald-50 hover:text-emerald-850"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <FolderOpen className="w-4 h-4" />
                  <span>Manajemen Kelas & Wali</span>
                </div>
                <span className="bg-emerald-100 text-emerald-850 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border border-emerald-305/10">
                  {classesList.length}
                </span>
              </button>

              <button
                id="sidebar-nav-emis-entry"
                onClick={() => {
                  setSelectedStudent(null);
                  setViewMode("emis");
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-xl text-left text-xs font-bold transition-all ${
                  viewMode === "emis"
                    ? "bg-emerald-800 text-white shadow-sm"
                    : "text-gray-650 hover:bg-emerald-50 hover:text-emerald-850"
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
                  <span>Entri Buku Induk EMIS</span>
                </div>
                <span className="bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full text-[10px] font-mono font-bold border border-amber-200">
                  Baru
                </span>
              </button>
            </div>
          ) : (
            <div className="space-y-1">
              <div className="p-3.5 bg-emerald-50/50 rounded-xl border border-emerald-600/5 text-xs">
                <span className="font-bold text-emerald-800 flex items-center gap-1 mb-1 uppercase tracking-wide text-[10px]">
                  ✦ AKUN SISWA
                </span>
                <p className="text-gray-500 leading-tight">Anda masuk sebagai siswa. Anda memiliki hak akses legal untuk memeriksa dossier Buku Induk Anda.</p>
              </div>
            </div>
          )}

          {/* Core values motivation tag */}
          <div className="p-4 bg-[#fbfbf9] rounded-2xl border border-amber-200/40 text-[11px] leading-relaxed text-gray-500 text-center">
            <span className="text-amber-500 font-semibold block text-base leading-none mb-1">“</span>
            Tuntutlah ilmu dari buaian hingga liang lahad. Buku Induk amanah melestarikan sejarah perjuangan santri Banu Hasyim.
          </div>
        </nav>

        {/* Right Content Space - Where modules render dynamically */}
        <section className="flex-1 min-w-0">
          
          {viewMode === "dashboard" && currentUser.role !== UserRole.SISWA && (
            <DashboardStats
              siswaList={siswaList}
              activityLogs={activityLogs}
              currentUser={currentUser}
              onAddLog={handleAddLogExternal}
              onViewStudent={(std) => {
                setSelectedStudent(std);
                setViewMode("detail");
              }}
            />
          )}

          {viewMode === "list" && (
            <StudentList
              siswaList={siswaList}
              currentUser={currentUser}
              onBulkImport={handleBulkImportStudents}
              onAddStudentClick={() => {
                setStudentToEdit(undefined);
                setViewMode("form");
              }}
              onEditStudentClick={(std) => {
                setStudentToEdit(std);
                setViewMode("form");
              }}
              onDeleteStudent={handleDeleteStudent}
              onViewStudent={(std) => {
                setSelectedStudent(std);
                setViewMode("detail");
              }}
            />
          )}

          {viewMode === "detail" && selectedStudent && (
            <StudentDetail
              student={selectedStudent}
              currentUser={currentUser}
              onBack={() => {
                if (currentUser.role === UserRole.SISWA) {
                  // Lock Siswa to their on profile view
                } else {
                  setViewMode("list");
                }
              }}
              onUpdateStudent={handleSaveStudent}
              onAddLog={handleAddLogExternal}
            />
          )}

          {viewMode === "form" && (
            <StudentForm
              studentToEdit={studentToEdit}
              classesList={classesList}
              onSave={handleSaveStudent}
              onCancel={() => setViewMode("list")}
            />
          )}

          {viewMode === "classes" && (
            <ClassManagement
              siswaList={siswaList}
              classesList={classesList}
              currentUser={currentUser}
              onUpdateClassesList={handleUpdateClassesList}
              onAddLog={handleAddLogExternal}
            />
          )}

          {viewMode === "emis" && (
            <EmisEntryForm
              siswaList={siswaList}
              classesList={classesList}
              currentUser={currentUser}
              onBulkImport={handleBulkImportStudents}
              onAddLog={handleAddLogFromEmis}
            />
          )}

        </section>

      </main>

      {/* Identitas Madrasah Module 1 Modal */}
      {showMadrasahModal && (
        <div id="madrasah-profile-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs leading-normal">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl border border-emerald-800/15 overflow-hidden">
            
            <div className="flex justify-between items-center border-b border-gray-100 pb-3 mb-4">
              <h3 className="text-base font-serif font-bold text-green-950 uppercase tracking-wider flex items-center gap-1.5">
                <Building className="w-5 h-5 text-emerald-800" /> Identitas Madrasah Aliyah
              </h3>
              <span className="text-[10px] bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full font-bold font-mono">Modul 1</span>
            </div>

            <form onSubmit={handleSaveMadrasah} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Nama Madrasah</label>
                  <input
                    type="text"
                    value={mName}
                    onChange={(e) => setMName(e.target.value)}
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-semibold focus:outline-none focus:bg-white"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">NSM (Nomor Statistik)</label>
                  <input
                    type="text"
                    value={mNsm}
                    onChange={(e) => setMNsm(e.target.value)}
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">NPSN</label>
                  <input
                    type="text"
                    value={mNpsn}
                    onChange={(e) => setMNpsn(e.target.value)}
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-mono"
                    required
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Alamat Lembaga</label>
                  <input
                    type="text"
                    value={mAlamat}
                    onChange={(e) => setMAlamat(e.target.value)}
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Kecamatan</label>
                  <input
                    type="text"
                    value={mKec}
                    onChange={(e) => setMKec(e.target.value)}
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Kabupaten</label>
                  <input
                    type="text"
                    value={mKab}
                    onChange={(e) => setMKab(e.target.value)}
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Provinsi</label>
                  <input
                    type="text"
                    value={mProv}
                    onChange={(e) => setMProv(e.target.value)}
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Nomor Telepon</label>
                  <input
                    type="text"
                    value={mTelp}
                    onChange={(e) => setMTelp(e.target.value)}
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-xs font-mono"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Email Lembaga</label>
                  <input
                    type="email"
                    value={mEmail}
                    onChange={(e) => setMEmail(e.target.value)}
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                    required
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1">Alamat Website</label>
                  <input
                    type="text"
                    value={mWeb}
                    onChange={(e) => setMWeb(e.target.value)}
                    className="w-full p-2 bg-gray-50 border border-gray-200 rounded-lg text-xs"
                    required
                  />
                </div>

              </div>

              <div className="flex items-center gap-2 pt-4 border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => setShowMadrasahModal(false)}
                  className="flex-1 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold rounded-xl text-xs"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-emerald-800 hover:bg-emerald-950 text-white font-bold rounded-xl text-xs shadow-sm flex items-center justify-center gap-1.5"
                >
                  <CheckCircle className="w-4 h-4 text-white" />
                  <span>Simpan Perubahan</span>
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
}
