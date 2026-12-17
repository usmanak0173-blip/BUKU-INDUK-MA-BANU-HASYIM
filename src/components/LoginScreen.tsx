/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { User, UserRole } from "../types";
import { initialUsers } from "../initialData";
import { BookOpen, UserCheck, Shield, Award, Sparkles } from "lucide-react";

interface LoginScreenProps {
  onLoginSuccess: (user: User) => void;
}

export default function LoginScreen({ onLoginSuccess }: LoginScreenProps) {
  const [selectedRole, setSelectedRole] = useState<UserRole>(UserRole.OPERATOR);
  const [username, setUsername] = useState("operator_banuhasyim");
  const [password, setPassword] = useState("********");
  const [errorMsg, setErrorMsg] = useState("");

  const handleRoleSelection = (role: UserRole) => {
    setSelectedRole(role);
    // Auto-fill user demo credential based on chosen role for seamless UI demonstration
    const found = initialUsers.find((u) => u.role === role);
    if (found) {
      setUsername(found.username);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username.trim()) {
      setErrorMsg("Nama pengguna tidak boleh kosong.");
      return;
    }

    const matchedUser = initialUsers.find(
      (u) => u.role === selectedRole && u.username.toLowerCase() === username.toLowerCase().trim()
    );

    if (matchedUser) {
      onLoginSuccess(matchedUser);
    } else {
      // Allow custom creations for testing or show demo notice
      const genericUser: User = {
        id: "usr_" + Date.now(),
        username: username,
        name: username.split("_").map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(" "),
        role: selectedRole,
        classCode: selectedRole === UserRole.WALI_KELAS ? "XI-MIPA" : undefined
      };
      onLoginSuccess(genericUser);
    }
  };

  return (
    <div id="login-screen-container" className="min-h-screen bg-[#faf9f6] flex flex-col items-center justify-center p-4 bg-islamic-grid text-gray-800">
      {/* Decorative Traditional Border Ornament Wrapper */}
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-emerald-800/15 overflow-hidden relative">
        {/* Top green pattern card header */}
        <div className="bg-gradient-to-br from-emerald-800 via-emerald-900 to-green-950 p-6 text-white text-center relative">
          {/* Subtle gold floral arches */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-200 via-emerald-800 to-green-950"></div>
          
          <div className="relative z-10 flex flex-col items-center">
            {/* Beautiful School Crest Circular Frame */}
            <div className="w-16 h-16 bg-white/10 rounded-full border-2 border-emerald-400 p-1 mb-2 flex items-center justify-center shadow-lg">
              <BookOpen className="w-9 h-9 text-emerald-300" />
            </div>
            
            <h1 className="text-2xl font-serif font-bold tracking-wide">MA BANU HASYIM</h1>
            <p className="text-xs text-emerald-300 tracking-widest font-sans uppercase">Sistem Buku Induk Digital (Si-BID)</p>
            
            <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-amber-400 to-transparent my-3"></div>
            <p className="text-xs italic text-emerald-100 font-serif">"Taqwa, Sholih, Berilmu, Cerdas, dan Berbudi Luhur"</p>
          </div>
        </div>

        {/* Tab Selection for User Roles */}
        <div className="p-6">
          <label className="block text-xs font-semibold text-emerald-800 uppercase tracking-wider text-center mb-4">
            Pilih Hak Akses Pengguna
          </label>
          
          <div className="grid grid-cols-4 gap-2 mb-6">
            {(Object.values(UserRole) as UserRole[]).map((role) => {
              const isActive = selectedRole === role;
              let Icon = UserCheck;
              if (role === UserRole.OPERATOR) Icon = Shield;
              if (role === UserRole.KEPALA_MADRASAH) Icon = Award;
              if (role === UserRole.SISWA) Icon = Sparkles;

              return (
                <button
                  key={role}
                  id={`role-tab-${role}`}
                  type="button"
                  onClick={() => handleRoleSelection(role)}
                  className={`flex flex-col items-center justify-center p-2 rounded-xl transition-all duration-300 border ${
                    isActive
                      ? "bg-emerald-50 text-emerald-800 border-emerald-600 shadow-sm font-semibold scale-102"
                      : "bg-gray-50/70 text-gray-500 border-gray-200 hover:bg-gray-50 hover:text-emerald-700"
                  }`}
                >
                  <Icon className={`w-5 h-5 mb-1 ${isActive ? "text-emerald-700" : "text-gray-400"}`} />
                  <span className="text-[10px] text-center leading-tight tracking-tight break-words max-w-full">
                    {role}
                  </span>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {errorMsg && (
              <div className="p-3 bg-red-50 text-red-700 text-xs rounded-lg border border-red-200 text-center">
                {errorMsg}
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-gray-600 mb-1">
                Nama Pengguna (Username)
              </label>
              <input
                id="login-username-input"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Masukkan username..."
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-emerald-600 focus:outline-none transition-all"
                required
              />
            </div>

            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="text-xs font-semibold text-gray-600">
                  Kata Sandi (Password)
                </label>
                <span className="text-[10px] text-emerald-600 italic">Demo Aktif (Tanpa Kata Sandi)</span>
              </div>
              <input
                id="login-password-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-400 cursor-not-allowed"
                disabled
              />
            </div>

            <button
              id="login-submit-btn"
              type="submit"
              className="w-full py-3 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold text-sm rounded-lg active:scale-98 transition-all duration-200 shadow-md flex items-center justify-center gap-2"
            >
              <span>Masuk Aplikasi Si-BID</span>
            </button>
          </form>

          {/* Quick Login Guide Box */}
          <div className="mt-6 bg-[#fbfbf9] rounded-xl p-4 border border-amber-200/40 text-xs">
            <h4 className="font-semibold text-amber-900 flex items-center gap-1.5 mb-1 text-[11px] uppercase tracking-wider">
              {/* Gold floral mark */}
              <span>✦</span> Akun Simulasi & Hak Akses:
            </h4>
            <ul className="space-y-1.5 text-gray-600 leading-relaxed">
              <li>
                <strong className="text-emerald-800">Operator:</strong> Hak akses penuh (Tambah/Ubah data, sinkronisasi EMIS, ekspor data, backup).
              </li>
              <li>
                <strong className="text-emerald-800">Wali Kelas:</strong> Mengelola akademik, kehadiran, serta catatan khusus rombel <span className="font-semibold text-gray-800">XI-MIPA</span>.
              </li>
              <li>
                <strong className="text-emerald-800">Kepala Madrasah:</strong> Dashboard statistik madrasah komprehensif, log audit, dan persetujuan berkas.
              </li>
              <li>
                <strong className="text-emerald-800 text-[11px]">Siswa (Zulkifli):</strong> Melihat Buku Induk pribadinya, nilai raport, dokumen digital, & cetak QR siswa.
              </li>
            </ul>
          </div>
        </div>

        {/* Card footer */}
        <div className="bg-gray-50 border-t border-gray-100 p-4 text-center">
          <p className="text-[11px] text-gray-500">
            © 2026 MA Banu Hasyim Jombang • Madrasah Hebat Bermartabat
          </p>
        </div>
      </div>
    </div>
  );
}
