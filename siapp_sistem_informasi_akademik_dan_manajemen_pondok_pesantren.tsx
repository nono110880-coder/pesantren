import React, { useState, useEffect, useMemo, useCallback, useRef } from 'react';
import {
  LayoutDashboard, Database, UserPlus, GraduationCap, BookOpenCheck,
  CalendarCheck, FileSpreadsheet, BookMarked, BookOpen, Building2,
  DoorOpen, ShieldAlert, HeartPulse, Wallet, Bell, BarChart3,
  Settings, GitBranch, LogOut, Menu, X, ChevronLeft, ChevronRight,
  Search, Plus, Edit3, Trash2, Eye, Download, Upload, Printer,
  CheckCircle2, AlertCircle, Clock, Filter, ArrowUpDown, RefreshCw,
  Users, UserCheck, Award, TrendingUp, CreditCard, MessageSquare,
  FileText, Lock, Mail, KeyRound, Shield, Check, Info, Calendar,
  Sparkles, Layers, Home, ArrowRight, ChevronDown, QrCode, Banknote,
  Receipt, Activity, ClipboardList, FolderOpen, Phone, MapPin,
  School, Bookmark, Star, AlertTriangle, HelpCircle, LogIn
} from 'lucide-react';
import {
  ResponsiveContainer, BarChart, Bar, LineChart, Line, AreaChart, Area,
  PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend
} from 'recharts';

// ============================================================================
// KONSTANTA, UTILITAS & IDENTITAS VISUAL
// ============================================================================
const STORAGE_KEY = 'siapp_alhikmah_v1';

const ROLES = [
  { id: 'super_admin', label: 'Super Administrator', email: 'admin@alhikmah.sch.id', name: 'H. Ahmad Fauzi, M.Kom', badge: 'bg-emerald-700 text-white' },
  { id: 'pengasuh', label: 'Pengasuh / Pimpinan', email: 'pengasuh@alhikmah.sch.id', name: 'KH. Abdul Hamid Manshur', badge: 'bg-amber-600 text-white' },
  { id: 'kamad', label: 'Kepala Madrasah', email: 'kamad@alhikmah.sch.id', name: 'Dr. H. Sulaiman, M.Pd.I', badge: 'bg-emerald-600 text-white' },
  { id: 'tu', label: 'Bagian Tata Usaha (TU)', email: 'tu@alhikmah.sch.id', name: 'Siti Aminah, S.Sos', badge: 'bg-teal-600 text-white' },
  { id: 'ustadz', label: 'Ustadz / Ustadzah', email: 'ustadz@alhikmah.sch.id', name: 'Ust. Muhammad Rizqi, S.Pd', badge: 'bg-sky-600 text-white' },
  { id: 'walikelas', label: 'Wali Kelas', email: 'walikelas@alhikmah.sch.id', name: 'Ustzh. Nur Hidayah, S.Ag', badge: 'bg-indigo-600 text-white' },
  { id: 'tahfidz', label: 'Musyrif Tahfidz', email: 'tahfidz@alhikmah.sch.id', name: 'Ust. Hafidz Al-Mubarok, Lc', badge: 'bg-emerald-800 text-white' },
  { id: 'musyrif', label: 'Musyrif Asrama', email: 'musyrif@alhikmah.sch.id', name: 'Ust. Zainal Abidin', badge: 'bg-cyan-700 text-white' },
  { id: 'bendahara', label: 'Bendahara', email: 'bendahara@alhikmah.sch.id', name: 'Hj. Fatimah Az-Zahra, S.E', badge: 'bg-amber-700 text-white' },
  { id: 'wali', label: 'Wali Santri', email: 'wali@alhikmah.sch.id', name: 'Bpk. Hendra Kurniawan', badge: 'bg-slate-700 text-white', linkedStudentId: 's1' },
  { id: 'santri', label: 'Santri', email: 'santri@alhikmah.sch.id', name: 'Ahmad Rayhan Kurniawan', badge: 'bg-emerald-500 text-white', linkedStudentId: 's1' },
];

const ROLE_MENUS = {
  super_admin: ['dashboard','master','psb','akademik','krs','presensi','nilai','tahfidz','diniyah','asrama','perizinan','kedisiplinan','kesehatan','keuangan','komunikasi','laporan','pengaturan','erd'],
  pengasuh: ['dashboard','master','psb','akademik','presensi','nilai','tahfidz','diniyah','asrama','perizinan','kedisiplinan','kesehatan','keuangan','komunikasi','laporan','erd'],
  kamad: ['dashboard','master','akademik','krs','presensi','nilai','tahfidz','diniyah','komunikasi','laporan'],
  tu: ['dashboard','master','psb','akademik','komunikasi','laporan'],
  ustadz: ['dashboard','akademik','presensi','nilai','diniyah','komunikasi'],
  walikelas: ['dashboard','akademik','krs','presensi','nilai','tahfidz','diniyah','komunikasi','laporan'],
  tahfidz: ['dashboard','tahfidz','presensi','komunikasi','laporan'],
  musyrif: ['dashboard','asrama','presensi','perizinan','kedisiplinan','kesehatan','komunikasi','laporan'],
  bendahara: ['dashboard','keuangan','master','komunikasi','laporan'],
  wali: ['dashboard','profil_anak','presensi','nilai','tahfidz','perizinan','keuangan','komunikasi'],
  santri: ['dashboard','profil_anak','akademik','presensi','nilai','tahfidz','keuangan','komunikasi'],
};

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'profil_anak', label: 'Profil & Akademik', icon: Users },
  { id: 'master', label: 'Master Data', icon: Database },
  { id: 'psb', label: 'Penerimaan (PSB)', icon: UserPlus },
  { id: 'akademik', label: 'Akademik & Jadwal', icon: GraduationCap },
  { id: 'krs', label: 'Program Belajar (KRS)', icon: BookOpenCheck },
  { id: 'presensi', label: 'Presensi', icon: CalendarCheck },
  { id: 'nilai', label: 'Penilaian & Rapor', icon: FileSpreadsheet },
  { id: 'tahfidz', label: 'Tahfidz & Tahsin', icon: BookMarked },
  { id: 'diniyah', label: 'Diniyah & Kitab', icon: BookOpen },
  { id: 'asrama', label: 'Keasramaan', icon: Building2 },
  { id: 'perizinan', label: 'Perizinan Santri', icon: DoorOpen },
  { id: 'kedisiplinan', label: 'Kedisiplinan', icon: ShieldAlert },
  { id: 'kesehatan', label: 'Kesehatan Klinik', icon: HeartPulse },
  { id: 'keuangan', label: 'Keuangan & Syahriah', icon: Wallet },
  { id: 'komunikasi', label: 'Komunikasi & Info', icon: Bell },
  { id: 'laporan', label: 'Laporan & Analitik', icon: BarChart3 },
  { id: 'pengaturan', label: 'Pengaturan & RBAC', icon: Settings },
  { id: 'erd', label: 'Skema DB & ERD', icon: GitBranch },
];

const formatRupiah = (n) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(Number(n) || 0);
const getInitials = (name = '') => name.split(' ').filter(Boolean).slice(0, 2).map(w => w[0]).join('').toUpperCase() || 'SA';
const avatarColors = ['bg-emerald-600','bg-teal-600','bg-amber-600','bg-sky-600','bg-indigo-600','bg-cyan-700','bg-emerald-800'];
const getAvatarColor = (str = '') => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) hash = str.charCodeAt(i) + ((hash << 5) - hash);
  return avatarColors[Math.abs(hash) % avatarColors.length];
};
const todayStr = () => new Date().toISOString().slice(0, 10);

const exportToCSV = (filename, headers, rows) => {
  const esc = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const csv = '\uFEFF' + [headers.map(esc).join(','), ...rows.map(r => r.map(esc).join(','))].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = filename; a.click();
  URL.revokeObjectURL(url);
};

// Logo Vektor SVG Orisinal (Kubah, Bintang Delapan & Kitab Terbuka - Emerald & Emas)
const SiappLogo = ({ size = 40, dark = false }) => (
  <svg width={size} height={size} viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="shrink-0">
    <rect width="64" height="64" rx="16" fill={dark ? '#065f46' : '#059669'} />
    <path d="M32 7L35.8 14.2L43.8 12.2L41.8 20.2L49 24L41.8 27.8L43.8 35.8L35.8 33.8L32 41L28.2 33.8L20.2 35.8L22.2 27.8L15 24L22.2 20.2L20.2 12.2L28.2 14.2L32 7Z" fill="#f59e0b" fillOpacity="0.22" />
    <path d="M32 11C23.5 17 20 23.5 20 30H44C44 23.5 40.5 17 32 11Z" fill="#ffffff" />
    <path d="M32 11V6" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="32" cy="5.5" r="2.2" fill="#f59e0b" />
    <path d="M16 35C22.5 35 28.5 37 32 40.5C35.5 37 41.5 35 48 35V49C41.5 49 35.5 51 32 54.5C28.5 51 22.5 49 16 49V35Z" fill="#ffffff" />
    <path d="M32 40.5V54.5" stroke="#059669" strokeWidth="2" />
    <path d="M19 39.5C23 39.5 27 40.5 29.5 42.5" stroke="#d97706" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M45 39.5C41 39.5 37 40.5 34.5 42.5" stroke="#d97706" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M19 44.5C23 44.5 27 45.5 29.5 47.5" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
    <path d="M45 44.5C41 44.5 37 45.5 34.5 47.5" stroke="#059669" strokeWidth="1.5" strokeLinecap="round" opacity="0.6" />
  </svg>
);

// ============================================================================
// GENERATOR DATA DEMO REALISTIS & SALING TERHUBUNG (50 SANTRI, 10 GURU, DLL)
// ============================================================================
function createInitialData() {
  const units = [
    { id: 'u1', code: 'MTS', name: 'MTs Al-Hikmah', level: 'SLTP', head: 'Dr. H. Sulaiman, M.Pd.I', active: true },
    { id: 'u2', code: 'MA', name: 'MA Al-Hikmah', level: 'SLTA', head: 'Ust. H. Ahmad Zaki, M.Ag', active: true },
    { id: 'u3', code: 'MDT', name: 'Madrasah Diniyah Takmiliyah (MDT)', level: 'Diniyah', head: 'Ust. Hafidz Al-Mubarok, Lc', active: true },
  ];

  const programs = [
    { id: 'p1', name: 'Reguler (Tahfidz & Formal)', unitId: 'u1', targetJuz: 5 },
    { id: 'p2', name: 'MIPA / Sains Terpadu', unitId: 'u2', targetJuz: 10 },
    { id: 'p3', name: 'Keagamaan & Kitab Kuning', unitId: 'u2', targetJuz: 15 },
    { id: 'p4', name: 'Takhassus Diniyah', unitId: 'u3', targetJuz: 20 },
  ];

  const teachers = [
    { id: 't1', nip: '198501012010', name: 'Dr. H. Sulaiman, M.Pd.I', gender: 'L', subject: 'Akidah Akhlak', phone: '081234000101', status: 'Aktif', role: 'Kepala Madrasah' },
    { id: 't2', nip: '198702142012', name: 'Ust. Muhammad Rizqi, S.Pd', gender: 'L', subject: 'Matematika', phone: '081234000102', status: 'Aktif', role: 'Guru Formal' },
    { id: 't3', nip: '198905222014', name: 'Ustzh. Nur Hidayah, S.Ag', gender: 'P', subject: 'Bahasa Arab', phone: '081234000103', status: 'Aktif', role: 'Wali Kelas' },
    { id: 't4', nip: '198408192011', name: 'Ust. Hafidz Al-Mubarok, Lc', gender: 'L', subject: 'Tahfidz & Tafsir', phone: '081234000104', status: 'Aktif', role: 'Musyrif Tahfidz' },
    { id: 't5', nip: '199011032016', name: 'Ust. Zainal Abidin', gender: 'L', subject: 'Fikih', phone: '081234000105', status: 'Aktif', role: 'Musyrif Asrama' },
    { id: 't6', nip: '199104122017', name: 'Ustzh. Dewi Maryam, S.Pd', gender: 'P', subject: 'Bahasa Inggris', phone: '081234000106', status: 'Aktif', role: 'Guru Formal' },
    { id: 't7', nip: '198609082013', name: 'Ust. Irfan Hakim, S.Si', gender: 'L', subject: 'IPA Terpadu', phone: '081234000107', status: 'Aktif', role: 'Guru Formal' },
    { id: 't8', nip: '198807172015', name: 'Ust. Lukman Nulhakim, M.Pd', gender: 'L', subject: 'Nahwu & Sharaf', phone: '081234000108', status: 'Aktif', role: 'Guru Diniyah' },
    { id: 't9', nip: '199203252018', name: 'Ustzh. Salma Karimah, S.Hum', gender: 'P', subject: 'SKI / Sejarah Islam', phone: '081234000109', status: 'Aktif', role: 'Guru Formal' },
    { id: 't10', nip: '199310102019', name: 'Ust. Farhan Al-Farisi, S.Pd.I', gender: 'L', subject: 'Al-Qur’an Hadis', phone: '081234000110', status: 'Aktif', role: 'Guru Diniyah' },
  ];

  const employees = [
    { id: 'e1', nip: 'TK-001', name: 'Siti Aminah, S.Sos', position: 'Kepala Tata Usaha', phone: '081234000201', status: 'Aktif' },
    { id: 'e2', nip: 'TK-002', name: 'Hj. Fatimah Az-Zahra, S.E', position: 'Bendahara Pesantren', phone: '081234000202', status: 'Aktif' },
    { id: 'e3', nip: 'TK-003', name: 'dr. Budi Santoso', position: 'Petugas Klinik Pesantren', phone: '081234000203', status: 'Aktif' },
  ];

  const dormitories = [
    { id: 'd1', name: 'Abu Bakar As-Shiddiq', gender: 'L', musyrifId: 't5', location: 'Kompleks Barat' },
    { id: 'd2', name: 'Umar bin Khattab', gender: 'L', musyrifId: 't4', location: 'Kompleks Utara' },
    { id: 'd3', name: 'Khadijah Al-Kubra', gender: 'P', musyrifId: 't3', location: 'Kompleks Timur' },
  ];

  const rooms = [
    { id: 'r1', dormId: 'd1', name: 'Abu Bakar 101', capacity: 8, condition: 'Baik' },
    { id: 'r2', dormId: 'd1', name: 'Abu Bakar 102', capacity: 8, condition: 'Baik' },
    { id: 'r3', dormId: 'd1', name: 'Abu Bakar 103', capacity: 8, condition: 'Perlu Perbaikan Ringan' },
    { id: 'r4', dormId: 'd2', name: 'Umar 201', capacity: 8, condition: 'Baik' },
    { id: 'r5', dormId: 'd2', name: 'Umar 202', capacity: 8, condition: 'Baik' },
    { id: 'r6', dormId: 'd2', name: 'Umar 203', capacity: 8, condition: 'Baik' },
    { id: 'r7', dormId: 'd3', name: 'Khadijah 301', capacity: 8, condition: 'Baik' },
    { id: 'r8', dormId: 'd3', name: 'Khadijah 302', capacity: 8, condition: 'Baik' },
    { id: 'r9', dormId: 'd3', name: 'Khadijah 303', capacity: 8, condition: 'Baik' },
    { id: 'r10', dormId: 'd3', name: 'Khadijah 304', capacity: 8, condition: 'Sangat Baik' },
  ];

  const classes = [
    { id: 'c1', name: 'VII-A MTs', unitId: 'u1', level: '7', waliKelasId: 't3', capacity: 25, room: 'Gedung A-1' },
    { id: 'c2', name: 'VIII-A MTs', unitId: 'u1', level: '8', waliKelasId: 't2', capacity: 25, room: 'Gedung A-2' },
    { id: 'c3', name: 'IX-A MTs', unitId: 'u1', level: '9', waliKelasId: 't6', capacity: 25, room: 'Gedung A-3' },
    { id: 'c4', name: 'X-IPA MA', unitId: 'u2', level: '10', waliKelasId: 't7', capacity: 25, room: 'Gedung B-1' },
    { id: 'c5', name: 'XI-Agama MA', unitId: 'u2', level: '11', waliKelasId: 't8', capacity: 25, room: 'Gedung B-2' },
  ];

  const maleNames = ['Ahmad Rayhan', 'Muhammad Farel', 'Zidan Al-Bukhari', 'Fikri Maulana', 'Rafa Pratama', 'Ilham Saputra', 'Bayu Setiawan', 'Nabil Hakim', 'Daffa Ramadhan', 'Azzam Fauzan', 'Haikal Firdaus', 'Rizki Kurniawan', 'Salman Al-Farisi', 'Hafizh Akbar', 'Taufik Hidayat', 'Reza Pahlevi', 'Arif Rahman', 'Wildan Muzakki', 'Bagas Adriansyah', 'Iqbal Maulana', 'Faris Abdullah', 'Galih Permana', 'Syahidul Haq', 'Thoriq Ziyad', 'Syafiq Hamzah', 'Fajar Shodiq', 'Lutfi Hakim', 'Miftahul Huda'];
  const femaleNames = ['Aisyah Putri', 'Fatimah Azzahra', 'Nadia Salsabila', 'Zahra Khairunnisa', 'Salma Nuraini', 'Khadijah Amalia', 'Siti Nurhaliza', 'Rina Kartika', 'Hana Safira', 'Meylani Putri', 'Alya Rahmadani', 'Tiara Anindya', 'Nabila Syakieb', 'Salsabila Azka', 'Mawaddah Warahmah', 'Qonita Izzati', 'Najwa Shihabiyah', 'Laila Majnuniyah', 'Raisa Kamila', 'Siti Rahmah', 'Nisa Sabyani', 'Intan Permata'];
  const lastNames = ['Kurniawan', 'Pratama', 'Hidayat', 'Santoso', 'Wijaya', 'Saputra', 'Ramadhan', 'Mubarok', 'Fauzi', 'Rahman', 'Nugroho', 'Setiawan', 'Hakim', 'Al-Faruq', 'Syaputra'];
  const cities = ['Jember', 'Banyuwangi', 'Bondowoso', 'Lumajang', 'Situbondo', 'Probolinggo', 'Malang', 'Surabaya'];
  const bloods = ['A', 'B', 'AB', 'O'];

  const students = [];
  const guardians = [];

  for (let i = 0; i < 50; i++) {
    const isMale = i < 28;
    const first = isMale ? maleNames[i % maleNames.length] : femaleNames[(i - 28) % femaleNames.length];
    const last = i === 0 ? 'Kurniawan' : lastNames[(i * 3) % lastNames.length];
    const fullName = i === 0 ? 'Ahmad Rayhan Kurniawan' : `${first} ${last}`;
    const id = `s${i + 1}`;
    const nis = `AH-2627-${String(i + 1).padStart(4, '0')}`;
    const classIdx = i % classes.length;
    const cls = classes[classIdx];
    const dormRooms = isMale ? rooms.filter(r => r.dormId === 'd1' || r.dormId === 'd2') : rooms.filter(r => r.dormId === 'd3');
    const room = dormRooms[i % dormRooms.length];
    const city = cities[i % cities.length];
    const guardianId = `g${i + 1}`;
    const guardianName = i === 0 ? 'Bpk. Hendra Kurniawan' : `Bpk. ${['Hendra','Surya','Bambang','Agus','Mulyono','Joko','Slamet','Ridwan','Kholil','Mustofa'][i % 10]} ${last}`;
    const status = i >= 47 ? 'Alumni' : i >= 42 ? 'Baru' : 'Aktif';

    guardians.push({
      id: guardianId,
      name: guardianName,
      relation: 'Ayah',
      phone: `0813${String(50000000 + i * 12345).slice(0, 8)}`,
      job: ['Wiraswasta', 'PNS', 'Petani', 'Pedagang', 'Guru', 'Karyawan Swasta'][i % 6],
      address: `Jl. Pesantren No. ${i + 1}, ${city}, Jawa Timur`,
      studentIds: [id],
    });

    students.push({
      id, nis, name: fullName, gender: isMale ? 'L' : 'P',
      birthPlace: city,
      birthDate: `${2008 + (i % 6)}-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 27) + 1).padStart(2, '0')}`,
      unitId: cls.unitId,
      classId: cls.id,
      dormId: room.dormId,
      roomId: room.id,
      guardianId,
      guardianName,
      phone: `0852${String(10000000 + i * 54321).slice(0, 8)}`,
      address: `Jl. Diponegoro No. ${10 + i}, ${city}`,
      bloodType: bloods[i % 4],
      allergy: i % 7 === 0 ? 'Debu / Udara Dingin' : i % 11 === 0 ? 'Seafood' : 'Tidak ada',
      status,
      entryYear: status === 'Baru' ? 2026 : status === 'Alumni' ? 2022 : 2024 + (i % 2),
      targetJuz: 5 + (i % 4) * 5,
      achievedJuz: Number((1.5 + (i % 8) * 1.1).toFixed(1)),
      points: i % 5 === 0 ? 15 : i % 9 === 0 ? 30 : 0,
      prevSchool: cls.unitId === 'u1' ? `SDN ${city} 0${(i % 5) + 1}` : `MTsN ${city}`,
    });
  }

  const subjects = [
    { id: 'sub1', code: 'MTK', name: 'Matematika', group: 'Umum', unitId: 'u1', teacherId: 't2', hours: 4, wHarian: 20, wTugas: 15, wUts: 25, wUas: 30, wPraktik: 10 },
    { id: 'sub2', code: 'ARB', name: 'Bahasa Arab', group: 'Agama', unitId: 'u1', teacherId: 't3', hours: 4, wHarian: 20, wTugas: 20, wUts: 20, wUas: 30, wPraktik: 10 },
    { id: 'sub3', code: 'FIQ', name: 'Fikih Ibadah', group: 'Agama', unitId: 'u1', teacherId: 't5', hours: 2, wHarian: 20, wTugas: 15, wUts: 25, wUas: 25, wPraktik: 15 },
    { id: 'sub4', code: 'AKD', name: 'Akidah Akhlak', group: 'Agama', unitId: 'u1', teacherId: 't1', hours: 2, wHarian: 25, wTugas: 15, wUts: 20, wUas: 25, wPraktik: 15 },
    { id: 'sub5', code: 'QHD', name: 'Al-Qur’an Hadis', group: 'Agama', unitId: 'u1', teacherId: 't10', hours: 3, wHarian: 20, wTugas: 15, wUts: 20, wUas: 25, wPraktik: 20 },
    { id: 'sub6', code: 'ING', name: 'Bahasa Inggris', group: 'Umum', unitId: 'u2', teacherId: 't6', hours: 3, wHarian: 20, wTugas: 20, wUts: 20, wUas: 25, wPraktik: 15 },
    { id: 'sub7', code: 'IPA', name: 'IPA Terpadu', group: 'Umum', unitId: 'u2', teacherId: 't7', hours: 4, wHarian: 20, wTugas: 15, wUts: 25, wUas: 25, wPraktik: 15 },
    { id: 'sub8', code: 'SKI', name: 'Sejarah Kebudayaan Islam', group: 'Agama', unitId: 'u2', teacherId: 't9', hours: 2, wHarian: 25, wTugas: 20, wUts: 25, wUas: 30, wPraktik: 0 },
    { id: 'sub9', code: 'NHW', name: 'Ilmu Nahwu', group: 'Diniyah', unitId: 'u3', teacherId: 't8', hours: 4, wHarian: 20, wTugas: 10, wUts: 25, wUas: 30, wPraktik: 15 },
    { id: 'sub10', code: 'TFS', name: 'Tafsir Al-Qur’an', group: 'Diniyah', unitId: 'u3', teacherId: 't4', hours: 3, wHarian: 20, wTugas: 15, wUts: 25, wUas: 25, wPraktik: 15 },
  ];

  const books = [
    { id: 'b1', title: 'Jurumiyyah', author: 'Ibnu Ajurrum', category: 'Nahwu', level: 'Ula', teacherId: 't8', targetChapters: 24 },
    { id: 'b2', title: 'Imrithi', author: 'Syaikh Syarafuddin Al-Imrithi', category: 'Nahwu', level: 'Wustha', teacherId: 't8', targetChapters: 18 },
    { id: 'b3', title: 'Amtsilah Tashrifiyyah', author: 'KH. Ma’shum Ali', category: 'Sharaf', level: 'Ula', teacherId: 't8', targetChapters: 12 },
    { id: 'b4', title: 'Fathul Qarib', author: 'Ibnu Qasim Al-Ghazi', category: 'Fikih', level: 'Wustha', teacherId: 't5', targetChapters: 20 },
    { id: 'b5', title: 'Ta’lim al-Muta’allim', author: 'Syaikh Az-Zarnuji', category: 'Akhlak', level: 'Ula', teacherId: 't1', targetChapters: 13 },
    { id: 'b6', title: 'Aqidatul Awam', author: 'Sayyid Ahmad Al-Marzuqi', category: 'Tauhid', level: 'Ula', teacherId: 't1', targetChapters: 10 },
    { id: 'b7', title: 'Arbain Nawawi', author: 'Imam An-Nawawi', category: 'Hadis', level: 'Wustha', teacherId: 't10', targetChapters: 42 },
    { id: 'b8', title: 'Tafsir Jalalain', author: 'Al-Mahalli & As-Suyuthi', category: 'Tafsir', level: 'Ulya', teacherId: 't4', targetChapters: 30 },
    { id: 'b9', title: 'Riyadhus Shalihin', author: 'Imam An-Nawawi', category: 'Hadis', level: 'Ulya', teacherId: 't10', targetChapters: 28 },
    { id: 'b10', title: 'Alfiyah Ibnu Malik', author: 'Imam Ibnu Malik', category: 'Nahwu', level: 'Ulya', teacherId: 't8', targetChapters: 36 },
  ];

  const bookRecords = students.slice(0, 18).map((s, idx) => ({
    id: `br${idx + 1}`,
    studentId: s.id,
    bookId: books[idx % books.length].id,
    progressChapters: Math.min(books[idx % books.length].targetChapters, 4 + (idx % 12)),
    understandingScore: 78 + (idx % 20),
    practiceScore: 80 + (idx % 18),
    notes: idx % 2 === 0 ? 'Pemahaman baik, perlu murajaah kaidah.' : 'Sangat aktif saat sorogan kitab.',
    updatedAt: todayStr(),
  }));

  const academicYears = [
    { id: 'ay1', name: '2025/2026', startDate: '2025-07-14', endDate: '2026-06-20', active: false },
    { id: 'ay2', name: '2026/2027', startDate: '2026-07-13', endDate: '2027-06-19', active: true },
  ];

  const semesters = [
    { id: 'sem1', academicYearId: 'ay2', name: 'Ganjil', startDate: '2026-07-13', endDate: '2026-12-19', active: true },
    { id: 'sem2', academicYearId: 'ay2', name: 'Genap', startDate: '2027-01-04', endDate: '2027-06-19', active: false },
  ];

  const curricula = [
    { id: 'cur1', name: 'Kurikulum Merdeka Terintegrasi Pesantren', unitId: 'u1', year: '2026/2027', totalHours: 42, status: 'Aktif' },
    { id: 'cur2', name: 'Kurikulum MA Sains & Tahfidz', unitId: 'u2', year: '2026/2027', totalHours: 44, status: 'Aktif' },
    { id: 'cur3', name: 'Kurikulum Salafiyah Diniyah', unitId: 'u3', year: '2026/2027', totalHours: 24, status: 'Aktif' },
  ];

  const schedules = [
    { id: 'sch1', day: 'Senin', time: '07:00 - 08:30', classId: 'c1', subjectId: 'sub1', teacherId: 't2', room: 'Gedung A-1' },
    { id: 'sch2', day: 'Senin', time: '08:30 - 10:00', classId: 'c1', subjectId: 'sub2', teacherId: 't3', room: 'Gedung A-1' },
    { id: 'sch3', day: 'Selasa', time: '07:00 - 08:30', classId: 'c2', subjectId: 'sub3', teacherId: 't5', room: 'Gedung A-2' },
    { id: 'sch4', day: 'Selasa', time: '08:30 - 10:00', classId: 'c3', subjectId: 'sub7', teacherId: 't7', room: 'Gedung B-1' },
    { id: 'sch5', day: 'Rabu', time: '07:00 - 08:30', classId: 'c4', subjectId: 'sub9', teacherId: 't8', room: 'Gedung B-2' },
    { id: 'sch6', day: 'Kamis', time: '07:00 - 08:30', classId: 'c5', subjectId: 'sub10', teacherId: 't4', room: 'Aula Diniyah' },
    { id: 'sch7', day: 'Sabtu', time: '07:00 - 08:30', classId: 'c1', subjectId: 'sub4', teacherId: 't1', room: 'Gedung A-1' },
    { id: 'sch8', day: 'Ahad', time: '08:00 - 09:30', classId: 'c2', subjectId: 'sub6', teacherId: 't6', room: 'Gedung A-2' },
  ];

  const learningPlans = [
    { id: 'lp1', subjectId: 'sub1', classId: 'c1', teacherId: 't2', topic: 'Bilangan Bulat & Pecahan', objective: 'Santri memahami operasi hitung campuran.', task: 'Latihan Hal. 24 No 1-10', date: todayStr() },
    { id: 'lp2', subjectId: 'sub2', classId: 'c1', teacherId: 't3', topic: 'Al-Hiwar: Ta’aruf Fil Ma’had', objective: 'Santri mampu memperkenalkan diri dengan Bahasa Arab.', task: 'Buat dialog berpasangan', date: todayStr() },
    { id: 'lp3', subjectId: 'sub9', classId: 'c4', teacherId: 't8', topic: 'Bab Kalam & Alamatul I’rab', objective: 'Santri dapat membedakan isim, fi’il, dan huruf.', task: 'Analisa 5 ayat Surah Al-Fatihah', date: todayStr() },
  ];

  const admissions = [
    { id: 'psb1', regNo: 'PSB-2026-001', name: 'M. Azka Al-Fatih', gender: 'L', guardianName: 'H. Dedi Supriadi', phone: '081299001122', unitId: 'u1', prevSchool: 'SDN Jember Kidul 01', status: 'Diterima', docVerified: true, date: '2026-06-10', converted: false },
    { id: 'psb2', regNo: 'PSB-2026-002', name: 'Aulia Rahma', gender: 'P', guardianName: 'Ibu Sulastri', phone: '081299002233', unitId: 'u2', prevSchool: 'MTsN 1 Jember', status: 'Menunggu Verifikasi', docVerified: false, date: '2026-06-14', converted: false },
    { id: 'psb3', regNo: 'PSB-2026-003', name: 'Rasyid Ridho', gender: 'L', guardianName: 'Bpk. Ahmad Yani', phone: '081299003344', unitId: 'u1', prevSchool: 'MI Al-Hidayah', status: 'Dalam Seleksi', docVerified: true, date: '2026-06-15', converted: false },
    { id: 'psb4', regNo: 'PSB-2026-004', name: 'Zahira Malikah', gender: 'P', guardianName: 'Bpk. Malik Ibrahim', phone: '081299004455', unitId: 'u3', prevSchool: 'SDN Sumbersari 02', status: 'Daftar Ulang', docVerified: true, date: '2026-06-08', converted: false },
    { id: 'psb5', regNo: 'PSB-2026-005', name: 'Fathan Mubina', gender: 'L', guardianName: 'Bpk. Ridho Ilahi', phone: '081299005566', unitId: 'u2', prevSchool: 'SMPN 2 Bondowoso', status: 'Terdaftar', docVerified: false, date: '2026-06-18', converted: false },
  ];

  const attendances = [];
  const attCats = ['Formal', 'Diniyah', 'Tahfidz', 'Shalat Berjamaah', 'Asrama', 'Kegiatan Pesantren'];
  const attStatuses = ['Hadir', 'Hadir', 'Hadir', 'Hadir', 'Hadir', 'Hadir', 'Sakit', 'Izin', 'Terlambat', 'Alpa'];
  for (let i = 0; i < 30; i++) {
    const s = students[i % 20];
    attendances.push({
      id: `att${i + 1}`,
      date: todayStr(),
      studentId: s.id,
      classId: s.classId,
      category: attCats[i % attCats.length],
      status: attStatuses[i % attStatuses.length],
      note: i % 10 === 9 ? 'Tanpa keterangan' : i % 10 === 6 ? 'Istirahat di klinik' : '',
    });
  }

  const grades = [];
  students.slice(0, 20).forEach((s, i) => {
    subjects.slice(0, 5).forEach((sub, j) => {
      const h = 76 + ((i + j * 3) % 20);
      const t = 78 + ((i * 2 + j) % 19);
      const uts = 74 + ((i + j * 5) % 22);
      const uas = 77 + ((i * 3 + j) % 20);
      const p = 80 + ((i + j) % 17);
      const finalScore = Math.round((h * sub.wHarian + t * sub.wTugas + uts * sub.wUts + uas * sub.wUas + p * sub.wPraktik) / 100);
      grades.push({
        id: `gr_${s.id}_${sub.id}`,
        studentId: s.id,
        classId: s.classId,
        subjectId: sub.id,
        harian: h, tugas: t, uts, uas, praktik: p,
        sikap: finalScore >= 85 ? 'A' : 'B',
        keterampilan: finalScore >= 83 ? 'A' : 'B',
        finalScore,
        teacherNote: finalScore >= 85 ? 'Sangat baik, pertahankan.' : 'Cukup baik, tingkatkan lagi.',
        validated: i < 10,
      });
    });
  });

  const tahfidzRecords = [
    { id: 'th1', date: todayStr(), studentId: 's1', teacherId: 't4', surah: 'Al-Baqarah', ayahStart: 1, ayahEnd: 25, type: 'Ziyadah', tajwid: 92, fluency: 90, makhraj: 91, status: 'Diterima', note: 'Bacaan tartil dan mantap.' },
    { id: 'th2', date: todayStr(), studentId: 's2', teacherId: 't4', surah: 'Al-Mulk', ayahStart: 1, ayahEnd: 15, type: 'Murajaah', tajwid: 88, fluency: 85, makhraj: 87, status: 'Diterima', note: 'Perhatikan mad wajib muttasil.' },
    { id: 'th3', date: '2026-12-18', studentId: 's3', teacherId: 't4', surah: 'An-Naba', ayahStart: 1, ayahEnd: 40, type: 'Ziyadah', tajwid: 80, fluency: 75, makhraj: 82, status: 'Perlu Mengulang', note: 'Ayat 20-30 masih tersendat.' },
    { id: 'th4', date: '2026-12-18', studentId: 's1', teacherId: 't4', surah: 'Al-Fatihah', ayahStart: 1, ayahEnd: 7, type: 'Tahsin', tajwid: 95, fluency: 96, makhraj: 94, status: 'Diterima', note: 'Sangat fasih.' },
    { id: 'th5', date: '2026-12-17', studentId: 's4', teacherId: 't4', surah: 'Yasin', ayahStart: 1, ayahEnd: 30, type: 'Ziyadah', tajwid: 89, fluency: 88, makhraj: 86, status: 'Diterima', note: 'Pertahankan kualitas hafalan.' },
    { id: 'th6', date: '2026-12-16', studentId: 's29', teacherId: 't4', surah: 'Al-Kahfi', ayahStart: 1, ayahEnd: 15, type: 'Murajaah', tajwid: 91, fluency: 92, makhraj: 90, status: 'Diterima', note: 'Lancar.' },
  ];

  const leaveRequests = [
    { id: 'lv1', studentId: 's2', type: 'Pulang', reason: 'Menghadiri pernikahan kakak', outDate: '2026-12-19', returnDate: '2026-12-22', pickupName: 'Bpk. Surya Pratama', pickupPhone: '081350012345', status: 'Sedang Izin', musyrifApproved: true, pengasuhApproved: true, securityNote: 'Keluar pukul 13.00 WIB' },
    { id: 'lv2', studentId: 's5', type: 'Keluar', reason: 'Kontrol kacamata di optik Jember', outDate: '2026-12-20', returnDate: '2026-12-20', pickupName: 'Paman (Bpk. Adi)', pickupPhone: '081350054321', status: 'Sedang Izin', musyrifApproved: true, pengasuhApproved: false, securityNote: 'Kembali sebelum Maghrib' },
    { id: 'lv3', studentId: 's1', type: 'Pulang', reason: 'Acara keluarga di Jember', outDate: '2026-12-24', returnDate: '2026-12-26', pickupName: 'Bpk. Hendra Kurniawan', pickupPhone: '081350000000', status: 'Menunggu Persetujuan', musyrifApproved: false, pengasuhApproved: false, securityNote: '' },
    { id: 'lv4', studentId: 's8', type: 'Sakit', reason: 'Rawat jalan di RS Bina Sehat', outDate: '2026-12-15', returnDate: '2026-12-16', pickupName: 'Ibu Ningsih', pickupPhone: '081350099887', status: 'Sudah Kembali', musyrifApproved: true, pengasuhApproved: true, securityNote: 'Sudah kembali tepat waktu' },
  ];

  const violations = [
    { id: 'vl1', studentId: 's6', date: '2026-12-18', category: 'Disiplin Waktu', level: 'Ringan', points: 5, description: 'Terlambat shalat Subuh berjamaah', action: 'Teguran lisan & membersihkan masjid', officer: 'Ust. Zainal Abidin', isAchievement: false },
    { id: 'vl2', studentId: 's11', date: '2026-12-14', category: 'Asrama', level: 'Sedang', points: 15, description: 'Membawa alat elektronik tanpa izin', action: 'Penyitaan sementara & pembinaan', officer: 'Ust. Zainal Abidin', isAchievement: false },
    { id: 'vl3', studentId: 's1', date: '2026-12-10', category: 'Prestasi Tahfidz', level: 'Penghargaan', points: -10, description: 'Juara 1 Musabaqah Hifdzil Qur’an Kab. Jember', action: 'Piagam & Beasiswa Syahriah 1 Bulan', officer: 'KH. Abdul Hamid', isAchievement: true },
  ];

  const healthRecords = [
    { id: 'hl1', studentId: 's7', date: todayStr(), complaint: 'Demam & pusing ringan', checkup: 'Suhu 37.9°C, Tensi 110/70', treatment: 'Paracetamol 500mg & istirahat 1 hari', officer: 'dr. Budi Santoso', status: 'Observasi' },
    { id: 'hl2', studentId: 's14', date: '2026-12-17', complaint: 'Batuk & flu', checkup: 'Tenggorokan agak merah', treatment: 'Obat batuk sirup & vitamin C', officer: 'dr. Budi Santoso', status: 'Sembuh' },
    { id: 'hl3', studentId: 's1', date: '2026-12-02', complaint: 'Cek kesehatan berkala', checkup: 'Kondisi prima, TD 115/75', treatment: 'Vitamin rutin', officer: 'dr. Budi Santoso', status: 'Sembuh' },
  ];

  const paymentTypes = [
    { id: 'pt1', name: 'Syahriah Bulanan', amount: 450000, cycle: 'Bulanan', description: 'SPP & biaya pendidikan' },
    { id: 'pt2', name: 'Biaya Makan Santri', amount: 350000, cycle: 'Bulanan', description: 'Katering 3x sehari' },
    { id: 'pt3', name: 'Uang Asrama', amount: 150000, cycle: 'Bulanan', description: 'Pemeliharaan kamar & listrik' },
    { id: 'pt4', name: 'Uang Pangkal', amount: 2500000, cycle: 'Sekali', description: 'Santri baru' },
    { id: 'pt5', name: 'Biaya Ujian Semester', amount: 175000, cycle: 'Semester', description: 'UTS & UAS' },
  ];

  const invoices = [];
  const payments = [];
  students.slice(0, 25).forEach((s, idx) => {
    const isPaid = idx % 3 === 0;
    const isPartial = idx % 3 === 1;
    const amount = 950000;
    const paidAmount = isPaid ? amount : isPartial ? 500000 : 0;
    const invId = `inv${idx + 1}`;
    invoices.push({
      id: invId,
      invoiceNo: `INV-2026-${String(idx + 1).padStart(4, '0')}`,
      studentId: s.id,
      paymentTypeId: 'pt1',
      title: 'Syahriah, Makan & Asrama – Des 2026',
      amount,
      discount: idx === 0 ? 50000 : 0,
      paidAmount,
      dueDate: '2026-12-25',
      status: paidAmount >= (amount - (idx === 0 ? 50000 : 0)) ? 'Lunas' : paidAmount > 0 ? 'Sebagian' : 'Belum Lunas',
      createdAt: '2026-12-01',
    });
    if (paidAmount > 0) {
      payments.push({
        id: `pay${idx + 1}`,
        trxNo: `TRX-2026-${String(idx + 1).padStart(4, '0')}`,
        invoiceId: invId,
        studentId: s.id,
        date: '2026-12-05',
        amount: paidAmount,
        method: idx % 2 === 0 ? 'Transfer Simulasi' : 'Tunai TU',
        note: 'Pembayaran simulasi prototipe',
      });
    }
  });

  const expenses = [
    { id: 'ex1', date: '2026-12-04', category: 'Konsumsi Santri', description: 'Belanja logistik dapur awal bulan', amount: 6500000 },
    { id: 'ex2', date: '2026-12-08', category: 'Operasional', description: 'Tagihan listrik & air asrama', amount: 2400000 },
    { id: 'ex3', date: '2026-12-12', category: 'Sarana Prasarana', description: 'Perbaikan kipas angin & lampu kelas', amount: 850000 },
  ];

  const announcements = [
    { id: 'an1', title: 'Pelaksanaan Penilaian Akhir Semester (PAS) Ganjil 2026/2027', category: 'Akademik', date: '2026-12-18', author: 'Kepala Madrasah', content: 'Seluruh santri MTs, MA, dan Diniyah diharapkan mempersiapkan diri menghadapi PAS Ganjil yang akan dimulai pada 22 Desember 2026.' },
    { id: 'an2', title: 'Jadwal Libur Akhir Semester & Kepulangan Santri', category: 'Pesantren', date: '2026-12-16', author: 'Pengasuh', content: 'Libur akhir semester ganjil dimulai 30 Desember 2026. Penjemputan santri wajib membawa kartu wali dan mengisi formulir perizinan.' },
    { id: 'an3', title: 'Penerimaan Beasiswa Tahfidz Semester Genap', category: 'Kegiatan', date: '2026-12-12', author: 'Bendahara', content: 'Santri yang telah menyelesaikan hafalan minimal 10 Juz dengan predikat Mumtaz berhak mengajukan keringanan Syahriah.' },
  ];

  const notifications = [
    { id: 'n1', title: 'Pengajuan Izin Baru', message: 'Bpk. Hendra Kurniawan mengajukan izin pulang untuk Ahmad Rayhan Kurniawan.', date: '2026-12-20 09:15', read: false, targetRole: 'musyrif' },
    { id: 'n2', title: 'Setoran Tahfidz Diterima', message: 'Ahmad Rayhan Kurniawan menyelesaikan setoran Surah Al-Baqarah ayat 1-25.', date: '2026-12-20 08:30', read: false, targetRole: 'wali' },
    { id: 'n3', title: 'Pengingat Tagihan Syahriah', message: 'Tagihan bulan Desember 2026 jatuh tempo pada 25 Desember 2026.', date: '2026-12-19 14:00', read: false, targetRole: 'all' },
  ];

  const activityLogs = [
    { id: 'al1', time: '2026-12-20 09:15', user: 'Bpk. Hendra Kurniawan', role: 'Wali Santri', action: 'Mengajukan izin pulang untuk Ahmad Rayhan' },
    { id: 'al2', time: '2026-12-20 08:30', user: 'Ust. Hafidz Al-Mubarok, Lc', role: 'Musyrif Tahfidz', action: 'Mencatat setoran Ziyadah Al-Baqarah (1-25)' },
    { id: 'al3', time: '2026-12-19 16:45', user: 'Hj. Fatimah Az-Zahra, S.E', role: 'Bendahara', action: 'Memverifikasi pembayaran simulasi INV-2026-0001' },
  ];

  const settings = {
    institutionName: 'Pondok Pesantren Al-Hikmah',
    tagline: 'Digitalisasi Pendidikan, Penguatan Tata Kelola, dan Pengawasan Perkembangan Santri.',
    address: 'Jl. Mastrip No. 120, Sumbersari, Jember, Jawa Timur',
    phone: '(0331) 412345',
    email: 'info@alhikmah.sch.id',
    activeYear: '2026/2027',
    activeSemester: 'Ganjil',
    nisPrefix: 'AH-2627-',
    trxPrefix: 'TRX-2627-',
    headName: 'KH. Abdul Hamid Manshur',
    docFooter: 'Dokumen Resmi SIAPP – Pondok Pesantren Al-Hikmah Jember',
  };

  return {
    units, programs, teachers, employees, dormitories, rooms, classes,
    students, guardians, subjects, books, bookRecords, academicYears,
    semesters, curricula, schedules, learningPlans, admissions, attendances,
    grades, tahfidzRecords, leaveRequests, violations, healthRecords,
    paymentTypes, invoices, payments, expenses, announcements, notifications,
    activityLogs, settings,
  };
}

// ============================================================================
// KOMPONEN UI REUSABLE
// ============================================================================
const Card = ({ children, className = '' }) => (
  <div className={`bg-white rounded-2xl border border-slate-200/80 shadow-sm ${className}`}>{children}</div>
);

const Badge = ({ children, variant = 'emerald' }) => {
  const map = {
    emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    amber: 'bg-amber-50 text-amber-700 border-amber-200',
    rose: 'bg-rose-50 text-rose-700 border-rose-200',
    sky: 'bg-sky-50 text-sky-700 border-sky-200',
    slate: 'bg-slate-100 text-slate-700 border-slate-200',
    indigo: 'bg-indigo-50 text-indigo-700 border-indigo-200',
  };
  return <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${map[variant] || map.slate}`}>{children}</span>;
};

const Button = ({ children, onClick, variant = 'primary', size = 'md', type = 'button', className = '', disabled = false }) => {
  const styles = {
    primary: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm',
    secondary: 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-200',
    amber: 'bg-amber-500 hover:bg-amber-600 text-white shadow-sm',
    danger: 'bg-rose-600 hover:bg-rose-700 text-white shadow-sm',
    ghost: 'bg-transparent hover:bg-slate-100 text-slate-600',
  };
  const sizes = {
    sm: 'px-3 py-1.5 text-xs gap-1.5 rounded-lg',
    md: 'px-4 py-2 text-sm gap-2 rounded-xl',
    lg: 'px-5 py-2.5 text-sm gap-2 rounded-xl',
  };
  return (
    <button
      type={type} onClick={onClick} disabled={disabled}
      className={`inline-flex items-center justify-center font-medium transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${styles[variant]} ${sizes[size]} ${className}`}
    >
      {children}
    </button>
  );
};

const Modal = ({ open, title, onClose, children, maxWidth = 'max-w-2xl' }) => {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-xs no-print">
      <div className={`bg-white rounded-2xl shadow-2xl border border-slate-200 w-full ${maxWidth} max-h-[90vh] flex flex-col overflow-hidden`}>
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100 bg-slate-50/70">
          <h3 className="text-base font-semibold text-slate-900">{title}</h3>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-500 cursor-pointer"><X className="w-5 h-5" /></button>
        </div>
        <div className="p-6 overflow-y-auto">{children}</div>
      </div>
    </div>
  );
};

const InputField = ({ label, ...props }) => (
  <div className="space-y-1">
    {label && <label className="block text-xs font-medium text-slate-700">{label}</label>}
    <input {...props} className={`w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 bg-white ${props.className || ''}`} />
  </div>
);

const SelectField = ({ label, children, ...props }) => (
  <div className="space-y-1">
    {label && <label className="block text-xs font-medium text-slate-700">{label}</label>}
    <select {...props} className={`w-full px-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30 focus:border-emerald-500 bg-white ${props.className || ''}`}>
      {children}
    </select>
  </div>
);

const StatCard = ({ title, value, subtitle, icon: Icon, color = 'emerald' }) => {
  const colorMap = {
    emerald: 'bg-emerald-50 text-emerald-700',
    amber: 'bg-amber-50 text-amber-700',
    sky: 'bg-sky-50 text-sky-700',
    indigo: 'bg-indigo-50 text-indigo-700',
    rose: 'bg-rose-50 text-rose-700',
  };
  return (
    <Card className="p-5 flex items-start justify-between hover:border-emerald-200 transition-colors">
      <div className="min-w-0">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wide truncate">{title}</p>
        <p className="text-2xl font-bold text-slate-900 mt-1">{value}</p>
        {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
      </div>
      <div className={`p-3 rounded-xl shrink-0 ${colorMap[color] || colorMap.emerald}`}>
        <Icon className="w-5 h-5" />
      </div>
    </Card>
  );
};

// ============================================================================
// KOMPONEN UTAMA APP
// ============================================================================
export default function App() {
  const [data, setData] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) { /* ignore */ }
    return createInitialData();
  });

  const [currentUser, setCurrentUser] = useState(null);
  const [activeMenu, setActiveMenu] = useState('dashboard');
  const [selectedStudentId, setSelectedStudentId] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileDrawer, setMobileDrawer] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [confirmModal, setConfirmModal] = useState(null);

  // Simpan otomatis ke localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch (e) { /* ignore */ }
  }, [data]);

  const showToast = useCallback((message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3200);
  }, []);

  const addLog = useCallback((action) => {
    const entry = {
      id: `al_${Date.now()}`,
      time: new Date().toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' }),
      user: currentUser?.name || 'Sistem',
      role: currentUser?.label || 'Demo',
      action,
    };
    setData(prev => ({ ...prev, activityLogs: [entry, ...(prev.activityLogs || [])].slice(0, 60) }));
  }, [currentUser]);

  const pushNotif = useCallback((title, message, targetRole = 'all') => {
    const entry = {
      id: `n_${Date.now()}`,
      title, message,
      date: new Date().toLocaleString('id-ID', { dateStyle: 'short', timeStyle: 'short' }),
      read: false, targetRole,
    };
    setData(prev => ({ ...prev, notifications: [entry, ...(prev.notifications || [])] }));
  }, []);

  const handleResetDemo = () => {
    setConfirmModal({
      title: 'Reset Data Demo SIAPP',
      message: 'Seluruh perubahan lokal akan dikembalikan ke data awal Pondok Pesantren Al-Hikmah. Lanjutkan?',
      onConfirm: () => {
        const fresh = createInitialData();
        setData(fresh);
        try { localStorage.removeItem(STORAGE_KEY); } catch (e) {}
        setConfirmModal(null);
        showToast('Data demo berhasil direset ke kondisi awal.', 'success');
      }
    });
  };

  const handleLogin = (roleObj) => {
    setCurrentUser(roleObj);
    setSelectedStudentId(null);
    setActiveMenu('dashboard');
    showToast(`Selamat datang, ${roleObj.name} (${roleObj.label})`);
  };

  const allowedMenus = currentUser ? (ROLE_MENUS[currentUser.id] || ['dashboard']) : [];
  const unreadNotifs = (data.notifications || []).filter(n => !n.read).length;

  // ============================================================================
  // HALAMAN LOGIN & LUPA PASSWORD
  // ============================================================================
  if (!currentUser) {
    return <LoginView onLogin={handleLogin} settings={data.settings} showToast={showToast} toast={toast} />;
  }

  const openStudentProfile = (studentId) => {
    setSelectedStudentId(studentId);
    setActiveMenu('student_detail');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex font-sans">
      {/* Stylesheet Print Rapi */}
      <style>{`
        @media print {
          .no-print { display: none !important; }
          body, main { background: #fff !important; margin: 0 !important; padding: 0 !important; }
          .print-area { box-shadow: none !important; border: none !important; width: 100% !important; }
        }
      `}</style>

      {/* Sidebar Desktop */}
      <aside className={`no-print hidden lg:flex flex-col bg-emerald-950 text-white transition-all duration-200 shrink-0 ${sidebarOpen ? 'w-64' : 'w-20'}`}>
        <div className="h-16 flex items-center gap-3 px-4 border-b border-emerald-900/80">
          <SiappLogo size={36} dark />
          {sidebarOpen && (
            <div className="min-w-0">
              <div className="font-bold text-sm tracking-wide text-white truncate">SIAPP AL-HIKMAH</div>
              <div className="text-[11px] text-amber-300 truncate">TA {data.settings.activeYear} • {data.settings.activeSemester}</div>
            </div>
          )}
        </div>
        <nav className="flex-1 overflow-y-auto py-3 px-2.5 space-y-1">
          {NAV_ITEMS.filter(item => allowedMenus.includes(item.id)).map(item => {
            const Icon = item.icon;
            const isActive = activeMenu === item.id || (item.id === 'master' && activeMenu === 'student_detail' && !['wali','santri'].includes(currentUser.id));
            return (
              <button
                key={item.id}
                onClick={() => { setSelectedStudentId(null); setActiveMenu(item.id); }}
                title={!sidebarOpen ? item.label : ''}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${isActive ? 'bg-emerald-600 text-white shadow-sm' : 'text-emerald-100/80 hover:bg-emerald-900 hover:text-white'}`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {sidebarOpen && <span className="truncate">{item.label}</span>}
              </button>
            );
          })}
        </nav>
        <div className="p-3 border-t border-emerald-900/80">
          <button
            onClick={() => setSidebarOpen(o => !o)}
            className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl text-xs text-emerald-200 hover:bg-emerald-900 cursor-pointer"
          >
            {sidebarOpen ? <><ChevronLeft className="w-4 h-4" /> Ciutkan Menu</> : <ChevronRight className="w-4 h-4" />}
          </button>
        </div>
      </aside>

      {/* Drawer Sidebar Mobile */}
      {mobileDrawer && (
        <div className="no-print fixed inset-0 z-50 lg:hidden flex">
          <div className="fixed inset-0 bg-slate-900/60" onClick={() => setMobileDrawer(false)} />
          <aside className="relative w-72 max-w-[85vw] bg-emerald-950 text-white flex flex-col h-full shadow-2xl">
            <div className="h-16 flex items-center justify-between px-4 border-b border-emerald-900">
              <div className="flex items-center gap-2.5">
                <SiappLogo size={32} dark />
                <span className="font-bold text-sm">SIAPP AL-HIKMAH</span>
              </div>
              <button onClick={() => setMobileDrawer(false)} className="p-1.5 rounded-lg hover:bg-emerald-900"><X className="w-5 h-5" /></button>
            </div>
            <nav className="flex-1 overflow-y-auto p-3 space-y-1">
              {NAV_ITEMS.filter(item => allowedMenus.includes(item.id)).map(item => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => { setSelectedStudentId(null); setActiveMenu(item.id); setMobileDrawer(false); }}
                    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium ${activeMenu === item.id ? 'bg-emerald-600 text-white' : 'text-emerald-100 hover:bg-emerald-900'}`}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="no-print h-16 bg-white border-b border-slate-200 px-4 lg:px-6 flex items-center justify-between gap-3 sticky top-0 z-30">
          <div className="flex items-center gap-3 min-w-0">
            <button onClick={() => setMobileDrawer(true)} className="lg:hidden p-2 rounded-xl hover:bg-slate-100 text-slate-600"><Menu className="w-5 h-5" /></button>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-slate-500">
                <Home className="w-3.5 h-3.5" />
                <span>SIAPP</span>
                <span>/</span>
                <span className="font-medium text-emerald-700 truncate">
                  {activeMenu === 'student_detail' ? 'Profil Detail Santri' : (NAV_ITEMS.find(n => n.id === activeMenu)?.label || 'Dashboard')}
                </span>
              </div>
              <div className="hidden sm:flex items-center gap-2 mt-0.5">
                <span className="inline-flex items-center px-2 py-0.5 rounded-md text-[11px] font-medium bg-emerald-50 text-emerald-700 border border-emerald-200">
                  TA {data.settings.activeYear} • Semester {data.settings.activeSemester}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Quick Role Switcher */}
            <div className="hidden md:flex items-center gap-1.5">
              <select
                value={currentUser.id}
                onChange={(e) => {
                  const found = ROLES.find(r => r.id === e.target.value);
                  if (found) handleLogin(found);
                }}
                className="text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200 rounded-xl px-2.5 py-1.5 cursor-pointer focus:outline-none"
                title="Ganti Role (Demo)"
              >
                {ROLES.map(r => <option key={r.id} value={r.id}>Demo: {r.label}</option>)}
              </select>
            </div>

            {/* Notifikasi */}
            <div className="relative">
              <button onClick={() => setNotifOpen(o => !o)} className="relative p-2 rounded-xl hover:bg-slate-100 text-slate-600 cursor-pointer">
                <Bell className="w-5 h-5" />
                {unreadNotifs > 0 && <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-rose-500" />}
              </button>
              {notifOpen && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden z-50">
                  <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between bg-slate-50">
                    <span className="text-sm font-semibold">Pusat Notifikasi</span>
                    <button
                      onClick={() => setData(prev => ({ ...prev, notifications: prev.notifications.map(n => ({ ...n, read: true })) }))}
                      className="text-xs text-emerald-700 hover:underline cursor-pointer"
                    >Tandai semua dibaca</button>
                  </div>
                  <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                    {data.notifications.slice(0, 6).map(n => (
                      <div key={n.id} className={`p-3 text-xs ${n.read ? 'bg-white' : 'bg-emerald-50/50'}`}>
                        <div className="font-semibold text-slate-800 flex items-center justify-between">
                          <span>{n.title}</span>
                          {!n.read && <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />}
                        </div>
                        <p className="text-slate-600 mt-0.5">{n.message}</p>
                        <p className="text-slate-400 mt-1 text-[10px]">{n.date}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${getAvatarColor(currentUser.name)}`}>
                {getInitials(currentUser.name)}
              </div>
              <div className="hidden sm:block text-left">
                <div className="text-xs font-semibold text-slate-800 leading-tight max-w-[140px] truncate">{currentUser.name}</div>
                <div className="text-[11px] text-slate-500 leading-tight">{currentUser.label}</div>
              </div>
              <button onClick={() => setCurrentUser(null)} title="Keluar" className="p-2 rounded-xl hover:bg-rose-50 text-slate-500 hover:text-rose-600 cursor-pointer">
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        {/* Body Content */}
        <main className="flex-1 p-4 lg:p-6 max-w-[1440px] w-full mx-auto">
          {activeMenu === 'dashboard' && <DashboardView data={data} currentUser={currentUser} setActiveMenu={setActiveMenu} openStudentProfile={openStudentProfile} />}
          {activeMenu === 'profil_anak' && <StudentProfileView studentId={currentUser.linkedStudentId || data.students[0]?.id} data={data} setData={setData} currentUser={currentUser} onBack={() => setActiveMenu('dashboard')} showToast={showToast} addLog={addLog} />}
          {activeMenu === 'student_detail' && <StudentProfileView studentId={selectedStudentId} data={data} setData={setData} currentUser={currentUser} onBack={() => setActiveMenu('master')} showToast={showToast} addLog={addLog} />}
          {activeMenu === 'master' && <MasterDataView data={data} setData={setData} showToast={showToast} addLog={addLog} setConfirmModal={setConfirmModal} openStudentProfile={openStudentProfile} />}
          {activeMenu === 'psb' && <PSBView data={data} setData={setData} showToast={showToast} addLog={addLog} pushNotif={pushNotif} />}
          {activeMenu === 'akademik' && <AkademikView data={data} setData={setData} showToast={showToast} addLog={addLog} />}
          {activeMenu === 'krs' && <KRSView data={data} showToast={showToast} addLog={addLog} />}
          {activeMenu === 'presensi' && <PresensiView data={data} setData={setData} currentUser={currentUser} showToast={showToast} addLog={addLog} pushNotif={pushNotif} />}
          {activeMenu === 'nilai' && <NilaiRaporView data={data} setData={setData} currentUser={currentUser} showToast={showToast} addLog={addLog} />}
          {activeMenu === 'tahfidz' && <TahfidzView data={data} setData={setData} currentUser={currentUser} showToast={showToast} addLog={addLog} pushNotif={pushNotif} />}
          {activeMenu === 'diniyah' && <DiniyahView data={data} setData={setData} showToast={showToast} addLog={addLog} />}
          {activeMenu === 'asrama' && <AsramaView data={data} setData={setData} showToast={showToast} addLog={addLog} />}
          {activeMenu === 'perizinan' && <PerizinanView data={data} setData={setData} currentUser={currentUser} showToast={showToast} addLog={addLog} pushNotif={pushNotif} />}
          {activeMenu === 'kedisiplinan' && <KedisiplinanView data={data} setData={setData} currentUser={currentUser} showToast={showToast} addLog={addLog} />}
          {activeMenu === 'kesehatan' && <KesehatanView data={data} setData={setData} currentUser={currentUser} showToast={showToast} addLog={addLog} />}
          {activeMenu === 'keuangan' && <KeuanganView data={data} setData={setData} currentUser={currentUser} showToast={showToast} addLog={addLog} />}
          {activeMenu === 'komunikasi' && <KomunikasiView data={data} setData={setData} currentUser={currentUser} showToast={showToast} addLog={addLog} pushNotif={pushNotif} />}
          {activeMenu === 'laporan' && <LaporanView data={data} showToast={showToast} />}
          {activeMenu === 'pengaturan' && <PengaturanView data={data} setData={setData} showToast={showToast} addLog={addLog} handleResetDemo={handleResetDemo} />}
          {activeMenu === 'erd' && <ERDView />}
        </main>
      </div>

      {/* Toast Notification */}
      {toast && (
        <div className="no-print fixed bottom-5 right-5 z-[60] flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-xl border bg-white border-emerald-200 text-slate-800 text-sm font-medium">
          {toast.type === 'error' ? <AlertCircle className="w-4 h-4 text-rose-600" /> : <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
          <span>{toast.message}</span>
        </div>
      )}

      {/* Modal Konfirmasi Kustom */}
      <Modal open={!!confirmModal} title={confirmModal?.title || 'Konfirmasi'} onClose={() => setConfirmModal(null)} maxWidth="max-w-md">
        <p className="text-sm text-slate-600 mb-6">{confirmModal?.message}</p>
        <div className="flex justify-end gap-2">
          <Button variant="secondary" onClick={() => setConfirmModal(null)}>Batal</Button>
          <Button variant="danger" onClick={confirmModal?.onConfirm}>Ya, Lanjutkan</Button>
        </div>
      </Modal>
    </div>
  );
}

// ============================================================================
// 1. LOGIN & LUPA PASSWORD
// ============================================================================
function LoginView({ onLogin, settings, showToast, toast }) {
  const [email, setEmail] = useState('admin@alhikmah.sch.id');
  const [password, setPassword] = useState('siapp2026');
  const [forgotMode, setForgotMode] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (forgotMode) {
      showToast('Tautan reset password simulasi telah dikirim ke ' + email);
      setForgotMode(false);
      return;
    }
    const found = ROLES.find(r => r.email.toLowerCase() === email.trim().toLowerCase());
    if (found && password === 'siapp2026') {
      onLogin(found);
    } else {
      showToast('Email tidak ditemukan atau password salah (default: siapp2026)', 'error');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col lg:flex-row">
      {/* Left Brand Panel */}
      <div className="lg:w-5/12 bg-gradient-to-br from-emerald-950 via-emerald-800 to-emerald-900 text-white p-8 lg:p-12 flex flex-col justify-between">
        <div className="flex items-center gap-3.5">
          <SiappLogo size={52} dark />
          <div>
            <h1 className="text-xl font-bold tracking-tight">SIAPP</h1>
            <p className="text-xs text-amber-300 font-medium">{settings.institutionName}</p>
          </div>
        </div>
        <div className="my-10 space-y-4">
          <Badge variant="amber">Tahun Ajaran {settings.activeYear} • Semester {settings.activeSemester}</Badge>
          <h2 className="text-2xl lg:text-3xl font-bold leading-snug">
            Sistem Informasi Akademik & Manajemen Pondok Pesantren
          </h2>
          <p className="text-emerald-100/90 text-sm leading-relaxed">
            "{settings.tagline}"
          </p>
          <div className="grid grid-cols-2 gap-3 pt-4 text-xs text-emerald-100">
            <div className="bg-white/10 rounded-xl p-3 border border-white/10"><div className="font-bold text-amber-300 text-base">11 Role</div>RBAC Terintegrasi</div>
            <div className="bg-white/10 rounded-xl p-3 border border-white/10"><div className="font-bold text-amber-300 text-base">19 Modul</div>Akademik & Pesantren</div>
            <div className="bg-white/10 rounded-xl p-3 border border-white/10"><div className="font-bold text-amber-300 text-base">50+ Santri</div>Data Demo Relasional</div>
            <div className="bg-white/10 rounded-xl p-3 border border-white/10"><div className="font-bold text-amber-300 text-base">16 Tab</div>Profil Santri Terpusat</div>
          </div>
        </div>
        <p className="text-xs text-emerald-200/80">{settings.address} • {settings.phone}</p>
      </div>

      {/* Right Login Panel */}
      <div className="flex-1 p-6 lg:p-10 flex flex-col justify-center max-w-2xl mx-auto w-full">
        <Card className="p-6 lg:p-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900">{forgotMode ? 'Lupa Password' : 'Masuk ke SIAPP'}</h3>
              <p className="text-xs text-slate-500 mt-1">{forgotMode ? 'Simulasi pengiriman tautan reset kata sandi' : 'Gunakan akun demo atau klik tombol cepat di bawah'}</p>
            </div>
            {forgotMode && <Button variant="ghost" size="sm" onClick={() => setForgotMode(false)}>Kembali</Button>}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <InputField label="Alamat Email" type="email" value={email} onChange={e => setEmail(e.target.value)} required />
            {!forgotMode && (
              <InputField label="Password" type="password" value={password} onChange={e => setPassword(e.target.value)} required />
            )}
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-500">Password demo: <strong className="text-emerald-700">siapp2026</strong></span>
              {!forgotMode && (
                <button type="button" onClick={() => setForgotMode(true)} className="text-emerald-700 hover:underline font-medium cursor-pointer">Lupa Password?</button>
              )}
            </div>
            <Button type="submit" className="w-full" size="lg">
              {forgotMode ? 'Kirim Tautan Reset (Simulasi)' : <><LogIn className="w-4 h-4" /> Masuk Aplikasi</>}
            </Button>
          </form>

          {!forgotMode && (
            <div className="mt-6 pt-5 border-t border-slate-100">
              <p className="text-xs font-semibold text-slate-600 mb-3">Login Cepat 1-Klik (Pengujian RBAC 11 Role):</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {ROLES.map(r => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => onLogin(r)}
                    className="text-left px-3 py-2 rounded-xl border border-slate-200 hover:border-emerald-400 hover:bg-emerald-50/70 transition-all cursor-pointer"
                  >
                    <div className="text-xs font-semibold text-slate-800 truncate">{r.label}</div>
                    <div className="text-[10px] text-slate-500 truncate">{r.email}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </Card>
      </div>
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-xl border bg-white border-emerald-200 text-sm">
          {toast.type === 'error' ? <AlertCircle className="w-4 h-4 text-rose-600" /> : <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
          {toast.message}
        </div>
      )}
    </div>
  );
}

// ============================================================================
// 2. DASHBOARD DINAMIS PER ROLE
// ============================================================================
function DashboardView({ data, currentUser, setActiveMenu, openStudentProfile }) {
  const activeStudents = data.students.filter(s => s.status === 'Aktif').length;
  const newStudents = data.students.filter(s => s.status === 'Baru').length;
  const totalPaid = data.payments.reduce((sum, p) => sum + p.amount, 0);
  const totalExpense = data.expenses.reduce((sum, e) => sum + e.amount, 0);
  const presentCount = data.attendances.filter(a => a.status === 'Hadir').length;
  const presentRate = data.attendances.length ? Math.round((presentCount / data.attendances.length) * 100) : 0;
  const onLeave = data.leaveRequests.filter(l => l.status === 'Sedang Izin').length;
  const avgJuz = (data.students.reduce((s, st) => s + st.achievedJuz, 0) / data.students.length).toFixed(1);

  const growthData = [
    { year: '2022', santri: 145 },
    { year: '2023', santri: 178 },
    { year: '2024', santri: 210 },
    { year: '2025', santri: 248 },
    { year: '2026', santri: data.students.length + 220 },
  ];

  const financeChart = [
    { bulan: 'Sep', masuk: 18500000, keluar: 11200000 },
    { bulan: 'Okt', masuk: 21000000, keluar: 12500000 },
    { bulan: 'Nov', masuk: 19800000, keluar: 10800000 },
    { bulan: 'Des', masuk: totalPaid, keluar: totalExpense },
  ];

  const academicChart = data.classes.map(c => ({
    name: c.name,
    rata: 80 + (c.name.length % 10),
  }));

  // Portal khusus Wali Santri / Santri
  if (currentUser.id === 'wali' || currentUser.id === 'santri') {
    const child = data.students.find(s => s.id === currentUser.linkedStudentId) || data.students[0];
    const cls = data.classes.find(c => c.id === child.classId);
    const room = data.rooms.find(r => r.id === child.roomId);
    const childInvoices = data.invoices.filter(i => i.studentId === child.id);
    const childTahfidz = data.tahfidzRecords.filter(t => t.studentId === child.id);
    return (
      <div className="space-y-6">
        <div className="bg-gradient-to-r from-emerald-800 to-emerald-600 rounded-2xl p-6 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-2xl font-bold border border-white/30">
              {getInitials(child.name)}
            </div>
            <div>
              <Badge variant="amber">{currentUser.id === 'wali' ? 'Portal Wali Santri' : 'Portal Pribadi Santri'}</Badge>
              <h2 className="text-xl font-bold mt-1">{child.name}</h2>
              <p className="text-emerald-100 text-xs">NIS: {child.nis} • {cls?.name} • {room?.name}</p>
            </div>
          </div>
          <Button variant="amber" onClick={() => openStudentProfile(child.id)}>Buka Profil Lengkap (16 Tab)</Button>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Capaian Tahfidz" value={`${child.achievedJuz} Juz`} subtitle={`Target ${child.targetJuz} Juz`} icon={BookMarked} color="emerald" />
          <StatCard title="Setoran Tercatat" value={childTahfidz.length} subtitle="Ziyadah & Tahsin" icon={Award} color="amber" />
          <StatCard title="Tagihan Aktif" value={childInvoices.filter(i => i.status !== 'Lunas').length} subtitle="Perlu konfirmasi" icon={Wallet} color="sky" />
          <StatCard title="Status Santri" value={child.status} subtitle="Tahun 2026/2027" icon={UserCheck} color="indigo" />
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-3">Progres Hafalan Al-Qur'an</h3>
            <div className="mb-2 flex justify-between text-xs text-slate-600">
              <span>Tercapai: <strong>{child.achievedJuz} Juz</strong></span>
              <span>Target: <strong>{child.targetJuz} Juz</strong></span>
            </div>
            <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-600 rounded-full" style={{ width: `${Math.min(100, (child.achievedJuz / child.targetJuz) * 100)}%` }} />
            </div>
            <div className="mt-4 space-y-2">
              {childTahfidz.slice(0, 3).map(t => (
                <div key={t.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 text-xs flex justify-between">
                  <div><div className="font-semibold">{t.surah} ({t.ayahStart}-{t.ayahEnd})</div><div className="text-slate-500">{t.type} • {t.date}</div></div>
                  <Badge variant={t.status === 'Diterima' ? 'emerald' : 'amber'}>{t.status}</Badge>
                </div>
              ))}
            </div>
          </Card>
          <Card className="p-5">
            <h3 className="font-semibold text-slate-900 mb-3">Pengumuman Terbaru Pesantren</h3>
            <div className="space-y-3">
              {data.announcements.map(a => (
                <div key={a.id} className="p-3 rounded-xl border border-slate-100 bg-slate-50/70">
                  <div className="flex items-center justify-between gap-2 mb-1">
                    <span className="text-xs font-semibold text-slate-800">{a.title}</span>
                    <Badge variant="emerald">{a.category}</Badge>
                  </div>
                  <p className="text-xs text-slate-600 line-clamp-2">{a.content}</p>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl lg:text-2xl font-bold text-slate-900">Dashboard {currentUser.label}</h1>
          <p className="text-xs text-slate-500 mt-0.5">{data.settings.institutionName} • TA {data.settings.activeYear} Semester {data.settings.activeSemester}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={() => setActiveMenu('laporan')}><BarChart3 className="w-4 h-4" /> Lihat Laporan</Button>
          <Button variant="primary" size="sm" onClick={() => setActiveMenu(currentUser.id === 'bendahara' ? 'keuangan' : currentUser.id === 'tahfidz' ? 'tahfidz' : 'master')}>
            <Plus className="w-4 h-4" /> Akses Modul Utama
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Santri" value={data.students.length} subtitle={`${activeStudents} Aktif • ${newStudents} Baru`} icon={Users} color="emerald" />
        <StatCard title="Ustadz & Ustadzah" value={data.teachers.length} subtitle={`${data.employees.length} Tendik`} icon={GraduationCap} color="sky" />
        <StatCard title="Presensi Hari Ini" value={`${presentRate}%`} subtitle={`${presentCount} hadir dari ${data.attendances.length} log`} icon={CalendarCheck} color="indigo" />
        <StatCard title="Capaian Tahfidz" value={`${avgJuz} Juz`} subtitle={`${data.tahfidzRecords.length} setoran tercatat`} icon={BookMarked} color="amber" />
        <StatCard title="Kelas & Rombel" value={data.classes.length} subtitle={`${data.units.length} Unit Pendidikan`} icon={School} color="sky" />
        <StatCard title="Asrama & Kamar" value={`${data.dormitories.length} / ${data.rooms.length}`} subtitle="Putra & Putri" icon={Building2} color="emerald" />
        <StatCard title="Pemasukan Bulan Ini" value={formatRupiah(totalPaid)} subtitle="Mode simulasi" icon={Wallet} color="amber" />
        <StatCard title="Santri Sedang Izin" value={onLeave} subtitle="Di luar pesantren" icon={DoorOpen} color="rose" />
      </div>

      {/* Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="p-5">
          <h3 className="text-sm font-semibold text-slate-900 mb-4">Pertumbuhan Jumlah Santri per Tahun</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={growthData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Area type="monotone" dataKey="santri" stroke="#059669" fill="#d1fae5" strokeWidth={2.5} name="Jumlah Santri" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-sm font-semibold text-slate-900 mb-4">Arus Kas Pesantren (Simulasi)</h3>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={financeChart}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="bulan" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 11 }} tickFormatter={v => `${(v / 1000000).toFixed(0)}jt`} />
                <Tooltip formatter={(v) => formatRupiah(v)} />
                <Legend />
                <Bar dataKey="masuk" fill="#059669" radius={[6, 6, 0, 0]} name="Pemasukan" />
                <Bar dataKey="keluar" fill="#d97706" radius={[6, 6, 0, 0]} name="Pengeluaran" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>

      {/* Bottom Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="p-5">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Rata-Rata Akademik per Kelas</h3>
          <div className="h-56 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={academicChart} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="name" width={95} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="rata" fill="#047857" radius={[0, 6, 6, 0]} name="Rata-rata Nilai" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Pengumuman Terbaru</h3>
          <div className="space-y-2.5">
            {data.announcements.map(a => (
              <div key={a.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-slate-800 line-clamp-1">{a.title}</span>
                  <Badge variant="emerald">{a.category}</Badge>
                </div>
                <p className="text-[11px] text-slate-500 mt-1 line-clamp-2">{a.content}</p>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-5">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Aktivitas Terbaru Pengguna</h3>
          <div className="space-y-2.5 max-h-60 overflow-y-auto">
            {data.activityLogs.slice(0, 6).map(log => (
              <div key={log.id} className="flex items-start gap-2.5 text-xs pb-2.5 border-b border-slate-100 last:border-0">
                <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                <div>
                  <p className="text-slate-800"><strong className="font-semibold">{log.user}</strong> — {log.action}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{log.time} • {log.role}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

// ============================================================================
// 3. MASTER DATA (17 SUB-MODUL)
// ============================================================================
const MASTER_TABS = [
  { id: 'students', label: 'Santri' },
  { id: 'teachers', label: 'Ustadz/ah' },
  { id: 'employees', label: 'Tendik' },
  { id: 'guardians', label: 'Wali Santri' },
  { id: 'alumni', label: 'Alumni' },
  { id: 'classes', label: 'Kelas' },
  { id: 'rombel', label: 'Rombel' },
  { id: 'units', label: 'Unit Pendidikan' },
  { id: 'programs', label: 'Program/Jurusan' },
  { id: 'dormitories', label: 'Asrama' },
  { id: 'rooms', label: 'Kamar' },
  { id: 'books', label: 'Kitab' },
  { id: 'subjects', label: 'Mata Pelajaran' },
  { id: 'academicYears', label: 'Tahun Ajaran' },
  { id: 'semesters', label: 'Semester' },
  { id: 'curricula', label: 'Kurikulum' },
  { id: 'paymentTypes', label: 'Jenis Pembayaran' },
];

function MasterDataView({ data, setData, showToast, addLog, setConfirmModal, openStudentProfile }) {
  const [tab, setTab] = useState('students');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [sortAsc, setSortAsc] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState(null);
  const [form, setForm] = useState({});
  const fileRef = useRef(null);
  const pageSize = 10;

  const currentList = useMemo(() => {
    let list = [];
    if (tab === 'alumni') list = data.students.filter(s => s.status === 'Alumni');
    else if (tab === 'rombel') list = data.classes;
    else list = data[tab] || [];

    if (search.trim()) {
      const q = search.toLowerCase();
      list = list.filter(item => Object.values(item).some(v => String(v ?? '').toLowerCase().includes(q)));
    }
    list = [...list].sort((a, b) => {
      const va = String(a.name || a.title || a.id);
      const vb = String(b.name || b.title || b.id);
      return sortAsc ? va.localeCompare(vb) : vb.localeCompare(va);
    });
    return list;
  }, [tab, data, search, sortAsc]);

  const totalPages = Math.max(1, Math.ceil(currentList.length / pageSize));
  const paged = currentList.slice((page - 1) * pageSize, page * pageSize);

  const openAdd = () => {
    setEditItem(null);
    if (tab === 'students' || tab === 'alumni') {
      setForm({ name: '', gender: 'L', birthPlace: 'Jember', birthDate: '2012-01-01', classId: data.classes[0]?.id, roomId: data.rooms[0]?.id, guardianName: '', phone: '', status: tab === 'alumni' ? 'Alumni' : 'Aktif', targetJuz: 10, achievedJuz: 0 });
    } else if (tab === 'teachers') {
      setForm({ name: '', nip: '', gender: 'L', subject: '', phone: '', status: 'Aktif' });
    } else {
      setForm({ name: '', status: 'Aktif' });
    }
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditItem(item);
    setForm({ ...item });
    setModalOpen(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    const targetKey = tab === 'alumni' ? 'students' : tab === 'rombel' ? 'classes' : tab;
    if (editItem) {
      setData(prev => ({
        ...prev,
        [targetKey]: prev[targetKey].map(x => x.id === editItem.id ? { ...x, ...form } : x)
      }));
      addLog(`Memperbarui data ${tab}: ${form.name || form.title || editItem.id}`);
      showToast('Data berhasil diperbarui.');
    } else {
      const newId = `${targetKey}_${Date.now()}`;
      const newObj = { id: newId, ...form };
      if (targetKey === 'students') {
        newObj.nis = `${data.settings.nisPrefix}${String(data.students.length + 1).padStart(4, '0')}`;
        const room = data.rooms.find(r => r.id === form.roomId);
        const cls = data.classes.find(c => c.id === form.classId);
        newObj.dormId = room?.dormId || 'd1';
        newObj.unitId = cls?.unitId || 'u1';
        newObj.entryYear = 2026;
      }
      setData(prev => ({ ...prev, [targetKey]: [newObj, ...(prev[targetKey] || [])] }));
      addLog(`Menambahkan data ${tab}: ${newObj.name || newObj.title || newId}`);
      showToast('Data baru berhasil ditambahkan.');
    }
    setModalOpen(false);
  };

  const handleDelete = (item) => {
    const targetKey = tab === 'alumni' ? 'students' : tab === 'rombel' ? 'classes' : tab;
    setConfirmModal({
      title: 'Hapus Data',
      message: `Apakah Anda yakin ingin menghapus "${item.name || item.title || item.id}"?`,
      onConfirm: () => {
        setData(prev => ({ ...prev, [targetKey]: prev[targetKey].filter(x => x.id !== item.id) }));
        addLog(`Menghapus data ${tab}: ${item.name || item.title || item.id}`);
        setConfirmModal(null);
        showToast('Data berhasil dihapus.');
      }
    });
  };

  const handleExport = () => {
    if (!currentList.length) return showToast('Tidak ada data untuk diekspor.', 'error');
    const keys = Object.keys(currentList[0]).slice(0, 6);
    exportToCSV(`siapp_${tab}.csv`, keys, currentList.map(row => keys.map(k => row[k])));
    showToast(`Berhasil mengekspor ${currentList.length} baris ke CSV.`);
  };

  const handleImportCSV = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const lines = String(reader.result).split(/\r?\n/).filter(Boolean);
      if (lines.length > 1) {
        showToast(`Simulasi impor CSV terbaca: ${lines.length - 1} baris dari ${file.name}`);
      } else {
        showToast('File CSV kosong atau tidak valid.', 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Master Data Terintegrasi</h1>
          <p className="text-xs text-slate-500">17 Sub-modul data induk Pondok Pesantren Al-Hikmah</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <input ref={fileRef} type="file" accept=".csv" className="hidden" onChange={handleImportCSV} />
          <Button variant="secondary" size="sm" onClick={() => fileRef.current?.click()}><Upload className="w-3.5 h-3.5" /> Impor CSV</Button>
          <Button variant="secondary" size="sm" onClick={handleExport}><Download className="w-3.5 h-3.5" /> Ekspor CSV</Button>
          <Button variant="secondary" size="sm" onClick={() => window.print()}><Printer className="w-3.5 h-3.5" /> Cetak</Button>
          <Button size="sm" onClick={openAdd}><Plus className="w-4 h-4" /> Tambah Data</Button>
        </div>
      </div>

      {/* Tab Switcher */}
      <div className="flex gap-1.5 overflow-x-auto pb-2">
        {MASTER_TABS.map(t => (
          <button
            key={t.id}
            onClick={() => { setTab(t.id); setPage(1); setSearch(''); }}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${tab === t.id ? 'bg-emerald-600 text-white shadow-sm' : 'bg-white border border-slate-200 text-slate-600 hover:bg-emerald-50'}`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <Card className="overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
              placeholder={`Cari ${MASTER_TABS.find(t => t.id === tab)?.label}...`}
              className="w-full pl-9 pr-3 py-2 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <button onClick={() => setSortAsc(s => !s)} className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer">
              <ArrowUpDown className="w-3.5 h-3.5" /> Urutkan {sortAsc ? 'A-Z' : 'Z-A'}
            </button>
            <span>Total: <strong>{currentList.length}</strong> data</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
              {tab === 'students' || tab === 'alumni' ? (
                <tr>
                  <th className="px-4 py-3">NIS</th>
                  <th className="px-4 py-3">Nama Santri</th>
                  <th className="px-4 py-3">L/P</th>
                  <th className="px-4 py-3">Kelas</th>
                  <th className="px-4 py-3">Wali Santri</th>
                  <th className="px-4 py-3">Tahfidz</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right no-print">Aksi</th>
                </tr>
              ) : (
                <tr>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Nama / Judul</th>
                  <th className="px-4 py-3">Keterangan / Detail</th>
                  <th className="px-4 py-3">Status / Info</th>
                  <th className="px-4 py-3 text-right no-print">Aksi</th>
                </tr>
              )}
            </thead>
            <tbody className="divide-y divide-slate-100">
              {paged.map(item => (
                <tr key={item.id} className="hover:bg-emerald-50/40">
                  {(tab === 'students' || tab === 'alumni') ? (
                    <>
                      <td className="px-4 py-3 font-mono text-xs text-slate-600">{item.nis}</td>
                      <td className="px-4 py-3">
                        <button onClick={() => openStudentProfile(item.id)} className="font-semibold text-emerald-700 hover:underline text-left cursor-pointer">
                          {item.name}
                        </button>
                      </td>
                      <td className="px-4 py-3">{item.gender}</td>
                      <td className="px-4 py-3">{data.classes.find(c => c.id === item.classId)?.name || '-'}</td>
                      <td className="px-4 py-3 text-slate-600">{item.guardianName}</td>
                      <td className="px-4 py-3"><Badge variant="amber">{item.achievedJuz} / {item.targetJuz} Juz</Badge></td>
                      <td className="px-4 py-3"><Badge variant={item.status === 'Aktif' ? 'emerald' : item.status === 'Baru' ? 'sky' : 'slate'}>{item.status}</Badge></td>
                    </>
                  ) : (
                    <>
                      <td className="px-4 py-3 font-mono text-xs text-slate-500">{item.id}</td>
                      <td className="px-4 py-3 font-semibold text-slate-800">{item.name || item.title}</td>
                      <td className="px-4 py-3 text-xs text-slate-600">{item.subject || item.author || item.position || item.phone || item.location || item.description || item.cycle || item.startDate || '-'}</td>
                      <td className="px-4 py-3">
                        <Badge variant={item.active === false ? 'slate' : 'emerald'}>
                          {item.amount ? formatRupiah(item.amount) : item.status || item.category || (item.active === true ? 'Aktif' : item.active === false ? 'Nonaktif' : item.condition || `${item.capacity || ''} Kapasitas`)}
                        </Badge>
                      </td>
                    </>
                  )}
                  <td className="px-4 py-3 text-right no-print">
                    <div className="inline-flex items-center gap-1">
                      {(tab === 'students' || tab === 'alumni') && (
                        <button onClick={() => openStudentProfile(item.id)} title="Profil 16 Tab" className="p-1.5 rounded-lg hover:bg-emerald-100 text-emerald-700 cursor-pointer"><Eye className="w-4 h-4" /></button>
                      )}
                      <button onClick={() => openEdit(item)} title="Edit" className="p-1.5 rounded-lg hover:bg-sky-100 text-sky-700 cursor-pointer"><Edit3 className="w-4 h-4" /></button>
                      <button onClick={() => handleDelete(item)} title="Hapus" className="p-1.5 rounded-lg hover:bg-rose-100 text-rose-700 cursor-pointer"><Trash2 className="w-4 h-4" /></button>
                    </div>
                  </td>
                </tr>
              ))}
              {!paged.length && (
                <tr><td colSpan={8} className="px-4 py-8 text-center text-slate-400 text-sm">Tidak ada data yang cocok.</td></tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-4 py-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-600 no-print">
          <span>Halaman {page} dari {totalPages}</span>
          <div className="flex gap-1.5">
            <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => setPage(p => p - 1)}>Sebelumnya</Button>
            <Button variant="secondary" size="sm" disabled={page >= totalPages} onClick={() => setPage(p => p + 1)}>Berikutnya</Button>
          </div>
        </div>
      </Card>

      {/* Modal Tambah/Edit */}
      <Modal open={modalOpen} title={editItem ? `Edit ${MASTER_TABS.find(t => t.id === tab)?.label}` : `Tambah ${MASTER_TABS.find(t => t.id === tab)?.label}`} onClose={() => setModalOpen(false)}>
        <form onSubmit={handleSave} className="space-y-4">
          {(tab === 'students' || tab === 'alumni') ? (
            <div className="grid sm:grid-cols-2 gap-4">
              <InputField label="Nama Lengkap Santri" value={form.name || ''} onChange={e => setForm({ ...form, name: e.target.value })} required />
              <SelectField label="Jenis Kelamin" value={form.gender || 'L'} onChange={e => setForm({ ...form, gender: e.target.value })}>
                <option value="L">Laki-laki (Putra)</option>
                <option value="P">Perempuan (Putri)</option>
              </SelectField>
              <InputField label="Nama Wali Santri" value={form.guardianName || ''} onChange={e => setForm({ ...form, guardianName: e.target.value })} required />
              <InputField label="No. HP / WhatsApp" value={form.phone || ''} onChange={e => setForm({ ...form, phone: e.target.value })} />
              <SelectField label="Kelas" value={form.classId || ''} onChange={e => setForm({ ...form, classId: e.target.value })}>
                {data.classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </SelectField>
              <SelectField label="Kamar Asrama" value={form.roomId || ''} onChange={e => setForm({ ...form, roomId: e.target.value })}>
                {data.rooms.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
              </SelectField>
              <SelectField label="Status" value={form.status || 'Aktif'} onChange={e => setForm({ ...form, status: e.target.value })}>
                <option value="Aktif">Aktif</option>
                <option value="Baru">Baru</option>
                <option value="Alumni">Alumni</option>
              </SelectField>
              <InputField label="Target Juz Tahfidz" type="number" value={form.targetJuz || 5} onChange={e => setForm({ ...form, targetJuz: Number(e.target.value) })} />
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 gap-4">
              <InputField label="Nama / Judul" value={form.name || form.title || ''} onChange={e => setForm({ ...form, name: e.target.value })} required />
              <InputField label="Status / Keterangan" value={form.status || form.subject || form.description || ''} onChange={e => setForm({ ...form, status: e.target.value })} />
            </div>
          )}
          <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Batal</Button>
            <Button type="submit">Simpan Data</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

// ============================================================================
// 4. PROFIL DETAIL SANTRI (16 TAB NAVIGASI LENGKAP)
// ============================================================================
const STUDENT_TABS = [
  'Biodata', 'Data Keluarga', 'Riwayat Pendidikan', 'Akademik', 'Presensi',
  'Nilai', 'Rapor', 'Tahfidz', 'Diniyah', 'Asrama', 'Perizinan',
  'Kedisiplinan', 'Kesehatan', 'Keuangan', 'Dokumen', 'Riwayat Aktivitas'
];

function StudentProfileView({ studentId, data, onBack, showToast }) {
  const [activeTab, setActiveTab] = useState('Biodata');
  const student = data.students.find(s => s.id === studentId) || data.students[0];
  if (!student) return null;

  const cls = data.classes.find(c => c.id === student.classId);
  const unit = data.units.find(u => u.id === student.unitId);
  const room = data.rooms.find(r => r.id === student.roomId);
  const dorm = data.dormitories.find(d => d.id === student.dormId);
  const sAtt = data.attendances.filter(a => a.studentId === student.id);
  const sGrades = data.grades.filter(g => g.studentId === student.id);
  const sTahfidz = data.tahfidzRecords.filter(t => t.studentId === student.id);
  const sBooks = data.bookRecords.filter(b => b.studentId === student.id);
  const sLeaves = data.leaveRequests.filter(l => l.studentId === student.id);
  const sViolations = data.violations.filter(v => v.studentId === student.id);
  const sHealth = data.healthRecords.filter(h => h.studentId === student.id);
  const sInvoices = data.invoices.filter(i => i.studentId === student.id);

  return (
    <div className="space-y-5">
      <div className="no-print flex items-center justify-between gap-3">
        <Button variant="secondary" size="sm" onClick={onBack}><ChevronLeft className="w-4 h-4" /> Kembali</Button>
        <div className="flex gap-2">
          <Button variant="secondary" size="sm" onClick={() => { window.print(); showToast('Menyiapkan cetak Kartu Identitas Santri...'); }}>
            <Printer className="w-4 h-4" /> Cetak Kartu / Profil
          </Button>
        </div>
      </div>

      {/* Header Kartu Identitas Santri */}
      <Card className="p-6 print-area bg-gradient-to-r from-emerald-900 to-emerald-700 text-white">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/15 border border-white/30 flex items-center justify-center text-2xl font-bold">
              {getInitials(student.name)}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs bg-amber-400/20 text-amber-200 px-2 py-0.5 rounded-md border border-amber-300/30">NIS: {student.nis}</span>
                <Badge variant="amber">{student.status}</Badge>
              </div>
              <h2 className="text-xl font-bold mt-1">{student.name}</h2>
              <p className="text-xs text-emerald-100">{unit?.name} • {cls?.name} • {room?.name} ({dorm?.name})</p>
            </div>
          </div>
          <div className="text-right hidden sm:block">
            <div className="text-xs text-emerald-200">Capaian Tahfidz</div>
            <div className="text-2xl font-bold text-amber-300">{student.achievedJuz} / {student.targetJuz} Juz</div>
          </div>
        </div>
      </Card>

      {/* 16 Tabs */}
      <div className="no-print flex gap-1.5 overflow-x-auto pb-2">
        {STUDENT_TABS.map((t, i) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap cursor-pointer ${activeTab === t ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-600 hover:bg-emerald-50'}`}
          >
            {i + 1}. {t}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <Card className="p-6">
        <h3 className="text-base font-semibold text-slate-900 mb-4 pb-2 border-b border-slate-100">{activeTab}</h3>
        {activeTab === 'Biodata' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <div><span className="text-xs text-slate-500">NIS</span><p className="font-semibold">{student.nis}</p></div>
            <div><span className="text-xs text-slate-500">Nama Lengkap</span><p className="font-semibold">{student.name}</p></div>
            <div><span className="text-xs text-slate-500">Jenis Kelamin</span><p className="font-semibold">{student.gender === 'L' ? 'Laki-laki' : 'Perempuan'}</p></div>
            <div><span className="text-xs text-slate-500">Tempat, Tanggal Lahir</span><p className="font-semibold">{student.birthPlace}, {student.birthDate}</p></div>
            <div><span className="text-xs text-slate-500">Golongan Darah</span><p className="font-semibold">{student.bloodType}</p></div>
            <div><span className="text-xs text-slate-500">Riwayat Alergi</span><p className="font-semibold">{student.allergy}</p></div>
            <div className="sm:col-span-2"><span className="text-xs text-slate-500">Alamat</span><p className="font-semibold">{student.address}</p></div>
            <div><span className="text-xs text-slate-500">No. Telepon</span><p className="font-semibold">{student.phone}</p></div>
          </div>
        )}
        {activeTab === 'Data Keluarga' && (
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div><span className="text-xs text-slate-500">Nama Wali / Orang Tua</span><p className="font-semibold">{student.guardianName}</p></div>
            <div><span className="text-xs text-slate-500">Hubungan</span><p className="font-semibold">Ayah Kandung</p></div>
            <div><span className="text-xs text-slate-500">No. HP Wali</span><p className="font-semibold">{data.guardians.find(g => g.id === student.guardianId)?.phone || student.phone}</p></div>
            <div><span className="text-xs text-slate-500">Pekerjaan</span><p className="font-semibold">{data.guardians.find(g => g.id === student.guardianId)?.job || 'Wiraswasta'}</p></div>
          </div>
        )}
        {activeTab === 'Riwayat Pendidikan' && (
          <div className="text-sm space-y-2">
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100"><strong>Asal Sekolah:</strong> {student.prevSchool}</div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100"><strong>Tahun Masuk Pesantren:</strong> {student.entryYear}</div>
            <div className="p-3 bg-slate-50 rounded-xl border border-slate-100"><strong>Unit Saat Ini:</strong> {unit?.name}</div>
          </div>
        )}
        {activeTab === 'Akademik' && (
          <div className="text-sm space-y-2">
            <p><strong>Unit Pendidikan:</strong> {unit?.name}</p>
            <p><strong>Kelas / Rombel:</strong> {cls?.name}</p>
            <p><strong>Wali Kelas:</strong> {data.teachers.find(t => t.id === cls?.waliKelasId)?.name || '-'}</p>
          </div>
        )}
        {activeTab === 'Presensi' && (
          <div className="space-y-2 text-xs">
            {sAtt.length ? sAtt.map(a => (
              <div key={a.id} className="p-3 rounded-xl bg-slate-50 flex justify-between">
                <span>{a.date} • {a.category}</span>
                <Badge variant={a.status === 'Hadir' ? 'emerald' : 'amber'}>{a.status}</Badge>
              </div>
            )) : <p className="text-slate-500 text-sm">Belum ada catatan presensi terbaru.</p>}
          </div>
        )}
        {(activeTab === 'Nilai' || activeTab === 'Rapor') && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-slate-50 text-xs"><tr><th className="p-2 text-left">Mata Pelajaran</th><th className="p-2">Harian</th><th className="p-2">Tugas</th><th className="p-2">UTS</th><th className="p-2">UAS</th><th className="p-2">Nilai Akhir</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {sGrades.length ? sGrades.map(g => (
                  <tr key={g.id}><td className="p-2 font-medium">{data.subjects.find(s => s.id === g.subjectId)?.name}</td><td className="p-2 text-center">{g.harian}</td><td className="p-2 text-center">{g.tugas}</td><td className="p-2 text-center">{g.uts}</td><td className="p-2 text-center">{g.uas}</td><td className="p-2 text-center font-bold text-emerald-700">{g.finalScore}</td></tr>
                )) : <tr><td colSpan={6} className="p-4 text-center text-slate-400">Belum ada data nilai.</td></tr>}
              </tbody>
            </table>
          </div>
        )}
        {activeTab === 'Tahfidz' && (
          <div className="space-y-3">
            <div className="p-4 bg-emerald-50 rounded-xl flex justify-between items-center">
              <span className="text-sm font-medium text-emerald-900">Progres Hafalan: {student.achievedJuz} / {student.targetJuz} Juz</span>
              <span className="font-bold text-emerald-700">{Math.round((student.achievedJuz / student.targetJuz) * 100)}%</span>
            </div>
            {sTahfidz.map(t => (
              <div key={t.id} className="p-3 bg-slate-50 rounded-xl border border-slate-100 flex justify-between text-xs">
                <div><strong>{t.surah} ({t.ayahStart}-{t.ayahEnd})</strong> — {t.type} ({t.date})</div>
                <Badge variant={t.status === 'Diterima' ? 'emerald' : 'amber'}>{t.status}</Badge>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'Diniyah' && (
          <div className="space-y-2 text-xs">
            {sBooks.length ? sBooks.map(b => (
              <div key={b.id} className="p-3 bg-slate-50 rounded-xl flex justify-between">
                <span><strong>{data.books.find(x => x.id === b.bookId)?.title}</strong> — Bab {b.progressChapters}</span>
                <Badge variant="emerald">Nilai: {b.understandingScore}</Badge>
              </div>
            )) : <p className="text-slate-500 text-sm">Belum ada catatan penguasaan kitab.</p>}
          </div>
        )}
        {activeTab === 'Asrama' && (
          <div className="text-sm space-y-2">
            <p><strong>Gedung Asrama:</strong> {dorm?.name}</p>
            <p><strong>Kamar:</strong> {room?.name}</p>
            <p><strong>Kondisi Kamar:</strong> {room?.condition}</p>
          </div>
        )}
        {activeTab === 'Perizinan' && (
          <div className="space-y-2 text-xs">
            {sLeaves.length ? sLeaves.map(l => (
              <div key={l.id} className="p-3 bg-slate-50 rounded-xl flex justify-between">
                <span><strong>{l.type}:</strong> {l.reason} ({l.outDate} s/d {l.returnDate})</span>
                <Badge variant="amber">{l.status}</Badge>
              </div>
            )) : <p className="text-slate-500 text-sm">Tidak ada riwayat perizinan.</p>}
          </div>
        )}
        {activeTab === 'Kedisiplinan' && (
          <div className="space-y-2 text-xs">
            {sViolations.length ? sViolations.map(v => (
              <div key={v.id} className="p-3 bg-slate-50 rounded-xl flex justify-between">
                <span><strong>{v.category}:</strong> {v.description}</span>
                <Badge variant={v.isAchievement ? 'emerald' : 'rose'}>{v.points} poin</Badge>
              </div>
            )) : <p className="text-slate-500 text-sm">Catatan kedisiplinan bersih (0 pelanggaran).</p>}
          </div>
        )}
        {activeTab === 'Kesehatan' && (
          <div className="space-y-2 text-xs">
            {sHealth.length ? sHealth.map(h => (
              <div key={h.id} className="p-3 bg-slate-50 rounded-xl flex justify-between">
                <span><strong>{h.date}:</strong> {h.complaint} — {h.treatment}</span>
                <Badge variant={h.status === 'Sembuh' ? 'emerald' : 'amber'}>{h.status}</Badge>
              </div>
            )) : <p className="text-slate-500 text-sm">Tidak ada riwayat kunjungan klinik.</p>}
          </div>
        )}
        {activeTab === 'Keuangan' && (
          <div className="space-y-2 text-xs">
            {sInvoices.length ? sInvoices.map(i => (
              <div key={i.id} className="p-3 bg-slate-50 rounded-xl flex justify-between">
                <span><strong>{i.invoiceNo}:</strong> {i.title} ({formatRupiah(i.amount)})</span>
                <Badge variant={i.status === 'Lunas' ? 'emerald' : i.status === 'Sebagian' ? 'amber' : 'rose'}>{i.status}</Badge>
              </div>
            )) : <p className="text-slate-500 text-sm">Tidak ada tagihan terdaftar.</p>}
          </div>
        )}
        {activeTab === 'Dokumen' && (
          <div className="grid sm:grid-cols-2 gap-3 text-xs">
            {['Akta Kelahiran.pdf', 'Kartu Keluarga.pdf', 'Ijazah Terakhir.pdf', 'Pas Foto Resmi.jpg'].map(doc => (
              <div key={doc} className="p-3 rounded-xl border border-slate-200 flex items-center justify-between">
                <span className="flex items-center gap-2"><FileText className="w-4 h-4 text-emerald-600" /> {doc}</span>
                <Badge variant="emerald">Terverifikasi</Badge>
              </div>
            ))}
          </div>
        )}
        {activeTab === 'Riwayat Aktivitas' && (
          <div className="space-y-2 text-xs">
            {data.activityLogs.slice(0, 6).map(a => (
              <div key={a.id} className="p-2.5 bg-slate-50 rounded-lg">{a.time} — <strong>{a.user}</strong>: {a.action}</div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
}

// ============================================================================
// 5. PENERIMAAN SANTRI BARU (PSB)
// ============================================================================
function PSBView({ data, setData, showToast, addLog, pushNotif }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ name: '', gender: 'L', guardianName: '', phone: '', unitId: 'u1', prevSchool: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    const regNo = `PSB-2627-${String(data.admissions.length + 1).padStart(3, '0')}`;
    const newAdm = { id: `psb_${Date.now()}`, regNo, ...form, status: 'Terdaftar', docVerified: false, date: todayStr(), converted: false };
    setData(prev => ({ ...prev, admissions: [newAdm, ...prev.admissions] }));
    addLog(`Mendaftarkan calon santri baru: ${form.name} (${regNo})`);
    pushNotif('Pendaftaran PSB Baru', `${form.name} terdaftar dengan nomor ${regNo}`, 'tu');
    showToast(`Berhasil mendaftar! Nomor: ${regNo}`);
    setModalOpen(false);
    setForm({ name: '', gender: 'L', guardianName: '', phone: '', unitId: 'u1', prevSchool: '' });
  };

  const updateStatus = (id, status) => {
    setData(prev => ({ ...prev, admissions: prev.admissions.map(a => a.id === id ? { ...a, status, docVerified: true } : a) }));
    showToast(`Status pendaftaran diperbarui menjadi "${status}".`);
  };

  const convertToStudent = (adm) => {
    const newNis = `${data.settings.nisPrefix}${String(data.students.length + 1).padStart(4, '0')}`;
    const cls = data.classes.find(c => c.unitId === adm.unitId) || data.classes[0];
    const room = data.rooms.find(r => (adm.gender === 'L' ? r.dormId !== 'd3' : r.dormId === 'd3')) || data.rooms[0];
    const newStudent = {
      id: `s_${Date.now()}`, nis: newNis, name: adm.name, gender: adm.gender,
      birthPlace: 'Jember', birthDate: '2013-01-01', unitId: adm.unitId,
      classId: cls.id, dormId: room.dormId, roomId: room.id,
      guardianId: `g_${Date.now()}`, guardianName: adm.guardianName, phone: adm.phone,
      address: 'Jember, Jawa Timur', bloodType: 'O', allergy: 'Tidak ada',
      status: 'Baru', entryYear: 2026, targetJuz: 10, achievedJuz: 0, points: 0, prevSchool: adm.prevSchool,
    };
    setData(prev => ({
      ...prev,
      students: [newStudent, ...prev.students],
      admissions: prev.admissions.map(a => a.id === adm.id ? { ...a, status: 'Menjadi Santri Aktif', converted: true } : a),
    }));
    addLog(`Mengonversi calon santri PSB ${adm.name} menjadi santri aktif (NIS: ${newNis})`);
    showToast(`${adm.name} resmi menjadi Santri Aktif dengan NIS ${newNis}!`);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Penerimaan Santri Baru (PSB)</h1>
          <p className="text-xs text-slate-500">Alur pendaftaran, verifikasi, seleksi hingga konversi otomatis menjadi Santri Aktif</p>
        </div>
        <Button size="sm" onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" /> Formulir Pendaftaran Baru</Button>
      </div>
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">No. Daftar</th>
                <th className="px-4 py-3">Nama Calon Santri</th>
                <th className="px-4 py-3">Wali / HP</th>
                <th className="px-4 py-3">Unit Tujuan</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {data.admissions.map(a => (
                <tr key={a.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-mono text-xs">{a.regNo}</td>
                  <td className="px-4 py-3 font-semibold">{a.name} <span className="text-xs font-normal text-slate-500">({a.gender})</span></td>
                  <td className="px-4 py-3 text-xs">{a.guardianName}<div className="text-slate-500">{a.phone}</div></td>
                  <td className="px-4 py-3 text-xs">{data.units.find(u => u.id === a.unitId)?.name}</td>
                  <td className="px-4 py-3"><Badge variant={a.converted ? 'emerald' : a.status === 'Diterima' || a.status === 'Daftar Ulang' ? 'sky' : 'amber'}>{a.status}</Badge></td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex gap-1.5">
                      {!a.converted && a.status !== 'Diterima' && a.status !== 'Daftar Ulang' && (
                        <Button size="sm" variant="secondary" onClick={() => updateStatus(a.id, 'Diterima')}>Terima</Button>
                      )}
                      {!a.converted && (a.status === 'Diterima' || a.status === 'Daftar Ulang') && (
                        <Button size="sm" onClick={() => convertToStudent(a)}>Konversi ke Santri</Button>
                      )}
                      <Button size="sm" variant="ghost" onClick={() => window.print()}><Printer className="w-3.5 h-3.5" /></Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <Modal open={modalOpen} title="Formulir Pendaftaran Santri Baru" onClose={() => setModalOpen(false)}>
        <form onSubmit={handleAdd} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <InputField label="Nama Calon Santri" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required />
            <SelectField label="Jenis Kelamin" value={form.gender} onChange={e => setForm({ ...form, gender: e.target.value })}><option value="L">Laki-laki</option><option value="P">Perempuan</option></SelectField>
            <InputField label="Nama Orang Tua/Wali" value={form.guardianName} onChange={e => setForm({ ...form, guardianName: e.target.value })} required />
            <InputField label="No. HP/WhatsApp" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required />
            <SelectField label="Pilihan Unit" value={form.unitId} onChange={e => setForm({ ...form, unitId: e.target.value })}>{data.units.map(u => <option key={u.id} value={u.id}>{u.name}</option>)}</SelectField>
            <InputField label="Asal Sekolah" value={form.prevSchool} onChange={e => setForm({ ...form, prevSchool: e.target.value })} />
          </div>
          <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setModalOpen(false)}>Batal</Button><Button type="submit">Daftarkan</Button></div>
        </form>
      </Modal>
    </div>
  );
}

// ============================================================================
// 6. AKADEMIK & JADWAL (DETEKSI BENTROK)
// ============================================================================
function AkademikView({ data, setData, showToast, addLog }) {
  const [subTab, setSubTab] = useState('jadwal');
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ day: 'Senin', time: '07:00 - 08:30', classId: data.classes[0]?.id, subjectId: data.subjects[0]?.id, teacherId: data.teachers[0]?.id, room: 'Gedung A-1' });

  const handleAddSchedule = (e) => {
    e.preventDefault();
    const conflict = data.schedules.find(s => s.day === form.day && s.time === form.time && (s.teacherId === form.teacherId || s.room === form.room));
    if (conflict) {
      return showToast('BENTROK JADWAL terdeteksi! Guru atau ruangan sudah terpakai pada hari & jam tersebut.', 'error');
    }
    setData(prev => ({ ...prev, schedules: [...prev.schedules, { id: `sch_${Date.now()}`, ...form }] }));
    addLog(`Menambahkan jadwal pelajaran hari ${form.day} (${form.time})`);
    showToast('Jadwal baru berhasil ditambahkan tanpa bentrok.');
    setModalOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div><h1 className="text-xl font-bold text-slate-900">Akademik, Kurikulum & Jadwal</h1><p className="text-xs text-slate-500">Dilengkapi deteksi bentrok jadwal guru & ruangan otomatis</p></div>
        {subTab === 'jadwal' && <Button size="sm" onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" /> Tambah Jadwal</Button>}
      </div>
      <div className="flex gap-2">
        {['jadwal', 'kurikulum', 'rencana'].map(t => (
          <button key={t} onClick={() => setSubTab(t)} className={`px-3.5 py-1.5 rounded-xl text-xs font-medium capitalize cursor-pointer ${subTab === t ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}>
            {t === 'jadwal' ? 'Jadwal Pelajaran' : t === 'kurikulum' ? 'Kurikulum' : 'Rencana Pembelajaran'}
          </button>
        ))}
      </div>
      <Card className="overflow-hidden">
        {subTab === 'jadwal' && (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-xs uppercase text-slate-600 border-b border-slate-200"><tr><th className="p-3">Hari & Jam</th><th className="p-3">Kelas</th><th className="p-3">Mata Pelajaran</th><th className="p-3">Guru Pengampu</th><th className="p-3">Ruangan</th></tr></thead>
              <tbody className="divide-y divide-slate-100">
                {data.schedules.map(s => (
                  <tr key={s.id} className="hover:bg-slate-50">
                    <td className="p-3"><strong>{s.day}</strong><div className="text-xs text-slate-500">{s.time}</div></td>
                    <td className="p-3"><Badge variant="emerald">{data.classes.find(c => c.id === s.classId)?.name}</Badge></td>
                    <td className="p-3 font-medium">{data.subjects.find(x => x.id === s.subjectId)?.name}</td>
                    <td className="p-3 text-xs">{data.teachers.find(t => t.id === s.teacherId)?.name}</td>
                    <td className="p-3 text-xs text-slate-600">{s.room}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
        {subTab === 'kurikulum' && (
          <div className="p-4 grid sm:grid-cols-3 gap-4">
            {data.curricula.map(c => (
              <div key={c.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70">
                <Badge variant="emerald">{c.status}</Badge>
                <h4 className="font-semibold text-sm mt-2">{c.name}</h4>
                <p className="text-xs text-slate-500 mt-1">Tahun: {c.year} • Total: {c.totalHours} Jam/Minggu</p>
              </div>
            ))}
          </div>
        )}
        {subTab === 'rencana' && (
          <div className="p-4 space-y-3">
            {data.learningPlans.map(lp => (
              <div key={lp.id} className="p-4 rounded-xl border border-slate-200">
                <div className="flex justify-between">
                  <strong className="text-sm">{lp.topic}</strong>
                  <Badge variant="sky">{data.subjects.find(s => s.id === lp.subjectId)?.name}</Badge>
                </div>
                <p className="text-xs text-slate-600 mt-1"><strong>Tujuan:</strong> {lp.objective}</p>
                <p className="text-xs text-amber-700 mt-1"><strong>Tugas:</strong> {lp.task}</p>
              </div>
            ))}
          </div>
        )}
      </Card>
      <Modal open={modalOpen} title="Tambah Jadwal Pelajaran (Cek Bentrok Otomatis)" onClose={() => setModalOpen(false)}>
        <form onSubmit={handleAddSchedule} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <SelectField label="Hari" value={form.day} onChange={e => setForm({ ...form, day: e.target.value })}>{['Senin','Selasa','Rabu','Kamis','Sabtu','Ahad'].map(d => <option key={d}>{d}</option>)}</SelectField>
            <InputField label="Jam Pelajaran" value={form.time} onChange={e => setForm({ ...form, time: e.target.value })} required />
            <SelectField label="Kelas" value={form.classId} onChange={e => setForm({ ...form, classId: e.target.value })}>{data.classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}</SelectField>
            <SelectField label="Mata Pelajaran" value={form.subjectId} onChange={e => setForm({ ...form, subjectId: e.target.value })}>{data.subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</SelectField>
            <SelectField label="Guru Pengampu" value={form.teacherId} onChange={e => setForm({ ...form, teacherId: e.target.value })}>{data.teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}</SelectField>
            <InputField label="Ruangan" value={form.room} onChange={e => setForm({ ...form, room: e.target.value })} required />
          </div>
          <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setModalOpen(false)}>Batal</Button><Button type="submit">Simpan Jadwal</Button></div>
        </form>
      </Modal>
    </div>
  );
}

// ============================================================================
// 7. PROGRAM BELAJAR / KRS SANTRI
// ============================================================================
function KRSView({ data, showToast, addLog }) {
  const [selectedClass, setSelectedClass] = useState(data.classes[0]?.id);
  const classStudents = data.students.filter(s => s.classId === selectedClass);

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div><h1 className="text-xl font-bold text-slate-900">Program Belajar Santri (Adaptasi KRS)</h1><p className="text-xs text-slate-500">Model kelas otomatis sesuai kurikulum pesantren & persetujuan wali kelas</p></div>
        <div className="flex gap-2">
          <select value={selectedClass} onChange={e => setSelectedClass(e.target.value)} className="px-3 py-2 text-xs border border-slate-200 rounded-xl bg-white">
            {data.classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <Button size="sm" onClick={() => { addLog(`Menyetujui massal KRS kelas ${selectedClass}`); showToast('Seluruh program belajar santri telah disetujui Wali Kelas.'); }}>
            <CheckCircle2 className="w-4 h-4" /> Setujui Semua
          </Button>
        </div>
      </div>
      <Card className="p-5">
        <h3 className="text-sm font-semibold mb-3">Mata Pelajaran & Kitab Paket Kurikulum</h3>
        <div className="flex flex-wrap gap-2 mb-5">
          {data.subjects.slice(0, 6).map(s => <Badge key={s.id} variant="emerald">{s.code} • {s.name} ({s.hours} jam)</Badge>)}
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-600"><tr><th className="p-3">NIS</th><th className="p-3">Nama Santri</th><th className="p-3">Jumlah Mapel</th><th className="p-3">Status KRS</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {classStudents.map(s => (
                <tr key={s.id}><td className="p-3 font-mono text-xs">{s.nis}</td><td className="p-3 font-semibold">{s.name}</td><td className="p-3">6 Mapel + 2 Kitab</td><td className="p-3"><Badge variant="emerald">Disetujui Wali Kelas</Badge></td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ============================================================================
// 8. PRESENSI (6 KATEGORI + SIMULASI QR)
// ============================================================================
function PresensiView({ data, setData, showToast, addLog, pushNotif }) {
  const [cat, setCat] = useState('Formal');
  const [clsId, setClsId] = useState(data.classes[0]?.id);
  const [qrOpen, setQrOpen] = useState(false);

  const classStudents = data.students.filter(s => s.classId === clsId);

  const recordAttendance = (student, status) => {
    const entry = { id: `att_${Date.now()}_${student.id}`, date: todayStr(), studentId: student.id, classId: clsId, category: cat, status, note: '' };
    setData(prev => ({ ...prev, attendances: [entry, ...prev.attendances] }));
    if (status === 'Alpa' || status === 'Sakit') {
      pushNotif(`Peringatan Presensi (${status})`, `${student.name} tercatat ${status} pada kegiatan ${cat}.`, 'wali');
    }
    showToast(`Presensi ${student.name}: ${status}`);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div><h1 className="text-xl font-bold text-slate-900">Presensi & Kehadiran Santri</h1><p className="text-xs text-slate-500">6 Kategori: Formal, Diniyah, Tahfidz, Shalat Berjamaah, Asrama & Kegiatan</p></div>
        <Button variant="amber" size="sm" onClick={() => setQrOpen(true)}><QrCode className="w-4 h-4" /> Simulasi Scan QR / RFID</Button>
      </div>
      <div className="flex flex-wrap gap-2">
        {['Formal', 'Diniyah', 'Tahfidz', 'Shalat Berjamaah', 'Asrama', 'Kegiatan Pesantren'].map(c => (
          <button key={c} onClick={() => setCat(c)} className={`px-3 py-1.5 rounded-xl text-xs font-medium cursor-pointer ${cat === c ? 'bg-emerald-600 text-white' : 'bg-white border border-slate-200 text-slate-600'}`}>{c}</button>
        ))}
        <select value={clsId} onChange={e => setClsId(e.target.value)} className="px-3 py-1.5 text-xs border border-slate-200 rounded-xl bg-white ml-auto">
          {data.classes.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-600"><tr><th className="p-3">NIS</th><th className="p-3">Nama Santri</th><th className="p-3">Input Status Cepat ({cat})</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {classStudents.map(s => (
                <tr key={s.id}>
                  <td className="p-3 font-mono text-xs">{s.nis}</td>
                  <td className="p-3 font-semibold">{s.name}</td>
                  <td className="p-3">
                    <div className="flex flex-wrap gap-1.5">
                      {['Hadir','Sakit','Izin','Alpa','Terlambat'].map(st => (
                        <button key={st} onClick={() => recordAttendance(s, st)} className="px-2.5 py-1 text-xs rounded-lg border border-slate-200 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 transition-colors cursor-pointer">{st}</button>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <Modal open={qrOpen} title="Simulasi Mode Scan QR Code / RFID (Integrasi Mendatang)" onClose={() => setQrOpen(false)} maxWidth="max-w-md">
        <div className="text-center space-y-4 py-4">
          <div className="w-36 h-36 mx-auto rounded-2xl border-2 border-dashed border-emerald-400 bg-emerald-50 flex flex-col items-center justify-center text-emerald-700">
            <QrCode className="w-16 h-16" />
            <span className="text-[11px] font-medium mt-2">Area Scanner</span>
          </div>
          <p className="text-xs text-slate-600">Fitur ini disiapkan untuk integrasi perangkat pemindai kartu santri QR/RFID pada versi produksi.</p>
          <Button onClick={() => { if (classStudents[0]) recordAttendance(classStudents[0], 'Hadir'); addLog('Simulasi scan QR presensi'); setQrOpen(false); }}>Simulasikan Scan Santri</Button>
        </div>
      </Modal>
    </div>
  );
}

// ============================================================================
// 9. PENILAIAN & RAPOR (2 TEMPLATE: FORMAL & KEPESANTRENAN)
// ============================================================================
function NilaiRaporView({ data, setData, showToast, addLog }) {
  const [selectedStudentId, setSelectedStudentId] = useState(data.students[0]?.id);
  const [raporType, setRaporType] = useState('formal');

  const student = data.students.find(s => s.id === selectedStudentId) || data.students[0];
  const studentGrades = data.grades.filter(g => g.studentId === selectedStudentId);

  return (
    <div className="space-y-4">
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div><h1 className="text-xl font-bold text-slate-900">Penilaian & Cetak Rapor</h1><p className="text-xs text-slate-500">Perhitungan nilai berbobot otomatis & 2 template rapor resmi</p></div>
        <div className="flex flex-wrap gap-2">
          <select value={selectedStudentId} onChange={e => setSelectedStudentId(e.target.value)} className="px-3 py-2 text-xs border border-slate-200 rounded-xl bg-white">
            {data.students.slice(0, 20).map(s => <option key={s.id} value={s.id}>{s.nis} — {s.name}</option>)}
          </select>
          <Button variant={raporType === 'formal' ? 'primary' : 'secondary'} size="sm" onClick={() => setRaporType('formal')}>Rapor Formal</Button>
          <Button variant={raporType === 'pesantren' ? 'amber' : 'secondary'} size="sm" onClick={() => setRaporType('pesantren')}>Rapor Kepesantrenan</Button>
          <Button variant="secondary" size="sm" onClick={() => { window.print(); showToast('Menyiapkan cetak rapor...'); }}><Printer className="w-4 h-4" /> Cetak Rapor</Button>
        </div>
      </div>

      <Card className="p-6 lg:p-8 print-area max-w-4xl mx-auto">
        <div className="text-center border-b-2 border-emerald-700 pb-4 mb-6">
          <h2 className="text-lg font-bold text-emerald-900 uppercase">{data.settings.institutionName}</h2>
          <p className="text-xs text-slate-600">{data.settings.address} • {data.settings.phone}</p>
          <h3 className="text-sm font-bold mt-3 text-slate-800 uppercase">
            {raporType === 'formal' ? 'LAPORAN HASIL BELAJAR (RAPOR PENDIDIKAN FORMAL)' : 'LAPORAN CAPAIAN KEPESANTRENAN (TAHFIDZ & DINIYAH)'}
          </h3>
        </div>
        <div className="grid grid-cols-2 gap-3 text-xs mb-6">
          <div><strong>Nama Santri:</strong> {student?.name}</div>
          <div><strong>Tahun Ajaran:</strong> {data.settings.activeYear} / {data.settings.activeSemester}</div>
          <div><strong>NIS:</strong> {student?.nis}</div>
          <div><strong>Kelas:</strong> {data.classes.find(c => c.id === student?.classId)?.name}</div>
        </div>
        {raporType === 'formal' ? (
          <table className="w-full text-xs border border-slate-300">
            <thead className="bg-emerald-50"><tr><th className="border border-slate-300 p-2 text-left">Mata Pelajaran</th><th className="border border-slate-300 p-2">Harian</th><th className="border border-slate-300 p-2">Tugas</th><th className="border border-slate-300 p-2">UTS</th><th className="border border-slate-300 p-2">UAS</th><th className="border border-slate-300 p-2">Akhir</th><th className="border border-slate-300 p-2">Sikap</th></tr></thead>
            <tbody>
              {studentGrades.length ? studentGrades.map(g => (
                <tr key={g.id}>
                  <td className="border border-slate-300 p-2 font-medium">{data.subjects.find(s => s.id === g.subjectId)?.name}</td>
                  <td className="border border-slate-300 p-2 text-center">{g.harian}</td>
                  <td className="border border-slate-300 p-2 text-center">{g.tugas}</td>
                  <td className="border border-slate-300 p-2 text-center">{g.uts}</td>
                  <td className="border border-slate-300 p-2 text-center">{g.uas}</td>
                  <td className="border border-slate-300 p-2 text-center font-bold">{g.finalScore}</td>
                  <td className="border border-slate-300 p-2 text-center">{g.sikap}</td>
                </tr>
              )) : <tr><td colSpan={7} className="p-4 text-center text-slate-500">Belum ada nilai formal tercatat.</td></tr>}
            </tbody>
          </table>
        ) : (
          <div className="space-y-4 text-xs">
            <div className="p-4 bg-emerald-50/60 border border-emerald-200 rounded-xl">
              <div className="font-bold text-emerald-900 mb-1">A. Capaian Tahfidz Al-Qur'an</div>
              <p>Total Hafalan: <strong>{student?.achievedJuz} Juz</strong> dari target <strong>{student?.targetJuz} Juz</strong> ({Math.round((student?.achievedJuz / student?.targetJuz) * 100)}%)</p>
            </div>
            <div className="p-4 bg-amber-50/60 border border-amber-200 rounded-xl">
              <div className="font-bold text-amber-900 mb-1">B. Akhlak & Kedisiplinan Asrama</div>
              <p>Poin Pelanggaran Aktif: <strong>{student?.points || 0} Poin</strong> • Predikat Kepribadian: <strong>{student?.points === 0 ? 'Mumtaz (Sangat Baik)' : 'Jayyid (Baik)'}</strong></p>
            </div>
          </div>
        )}
        <div className="grid grid-cols-2 gap-6 mt-10 text-xs text-center">
          <div><p>Wali Kelas,</p><div className="h-14" /><p className="font-bold underline">{data.teachers.find(t => t.id === 't3')?.name}</p></div>
          <div><p>Jember, {todayStr()}<br />Kepala Madrasah / Pengasuh,</p><div className="h-10" /><p className="font-bold underline">{data.settings.headName}</p></div>
        </div>
      </Card>
    </div>
  );
}

// ============================================================================
// 10. TAHFIDZ & TAHSIN AL-QUR'AN
// ============================================================================
function TahfidzView({ data, setData, showToast, addLog, pushNotif }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ studentId: data.students[0]?.id, surah: 'Al-Baqarah', ayahStart: 26, ayahEnd: 40, type: 'Ziyadah', tajwid: 90, fluency: 88, makhraj: 90, status: 'Diterima', note: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    const rec = { id: `th_${Date.now()}`, date: todayStr(), teacherId: 't4', ...form };
    setData(prev => ({
      ...prev,
      tahfidzRecords: [rec, ...prev.tahfidzRecords],
      students: prev.students.map(s => s.id === form.studentId && form.status === 'Diterima' && form.type === 'Ziyadah' ? { ...s, achievedJuz: Number((s.achievedJuz + 0.2).toFixed(1)) } : s),
    }));
    const st = data.students.find(s => s.id === form.studentId);
    pushNotif('Setoran Tahfidz Baru', `${st?.name} menyetorkan ${form.surah} ayat ${form.ayahStart}-${form.ayahEnd} (${form.status}).`, 'wali');
    addLog(`Mencatat setoran tahfidz ${st?.name}: ${form.surah}`);
    showToast('Setoran tahfidz berhasil dicatat & progres diperbarui!');
    setModalOpen(false);
  };

  const chartData = data.students.slice(0, 6).map(s => ({ name: s.name.split(' ')[0], capai: s.achievedJuz, target: s.targetJuz }));

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div><h1 className="text-xl font-bold text-slate-900">Tahfidz & Tahsin Al-Qur'an</h1><p className="text-xs text-slate-500">Setoran ziyadah, murajaah, tahsin & monitoring progres hafalan</p></div>
        <Button size="sm" onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" /> Input Setoran Hafalan</Button>
      </div>
      <Card className="p-5">
        <h3 className="text-sm font-semibold mb-3">Grafik Capaian vs Target Hafalan (Juz)</h3>
        <div className="h-60 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              <Bar dataKey="capai" fill="#059669" radius={[6, 6, 0, 0]} name="Tercapai (Juz)" />
              <Bar dataKey="target" fill="#f59e0b" radius={[6, 6, 0, 0]} name="Target (Juz)" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-600"><tr><th className="p-3">Tanggal</th><th className="p-3">Santri</th><th className="p-3">Surah & Ayat</th><th className="p-3">Jenis</th><th className="p-3">Skor (T/K/M)</th><th className="p-3">Status</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {data.tahfidzRecords.map(t => (
                <tr key={t.id}>
                  <td className="p-3 text-xs text-slate-500">{t.date}</td>
                  <td className="p-3 font-semibold">{data.students.find(s => s.id === t.studentId)?.name}</td>
                  <td className="p-3">{t.surah} ({t.ayahStart}-{t.ayahEnd})</td>
                  <td className="p-3"><Badge variant="sky">{t.type}</Badge></td>
                  <td className="p-3 text-xs font-mono">{t.tajwid} / {t.fluency} / {t.makhraj}</td>
                  <td className="p-3"><Badge variant={t.status === 'Diterima' ? 'emerald' : 'amber'}>{t.status}</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <Modal open={modalOpen} title="Catat Setoran Hafalan / Murajaah" onClose={() => setModalOpen(false)}>
        <form onSubmit={handleAdd} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <SelectField label="Santri" value={form.studentId} onChange={e => setForm({ ...form, studentId: e.target.value })}>{data.students.slice(0, 20).map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</SelectField>
            <SelectField label="Jenis Kegiatan" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}><option value="Ziyadah">Ziyadah</option><option value="Murajaah">Murajaah</option><option value="Tahsin">Tahsin</option></SelectField>
            <InputField label="Surah" value={form.surah} onChange={e => setForm({ ...form, surah: e.target.value })} required />
            <div className="grid grid-cols-2 gap-2">
              <InputField label="Ayat Awal" type="number" value={form.ayahStart} onChange={e => setForm({ ...form, ayahStart: Number(e.target.value) })} />
              <InputField label="Ayat Akhir" type="number" value={form.ayahEnd} onChange={e => setForm({ ...form, ayahEnd: Number(e.target.value) })} />
            </div>
            <InputField label="Tajwid" type="number" value={form.tajwid} onChange={e => setForm({ ...form, tajwid: Number(e.target.value) })} />
            <InputField label="Kelancaran" type="number" value={form.fluency} onChange={e => setForm({ ...form, fluency: Number(e.target.value) })} />
            <SelectField label="Status" value={form.status} onChange={e => setForm({ ...form, status: e.target.value })}><option value="Diterima">Diterima</option><option value="Perlu Mengulang">Perlu Mengulang</option></SelectField>
            <InputField label="Catatan Pembimbing" value={form.note} onChange={e => setForm({ ...form, note: e.target.value })} />
          </div>
          <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setModalOpen(false)}>Batal</Button><Button type="submit">Simpan Setoran</Button></div>
        </form>
      </Modal>
    </div>
  );
}

// ============================================================================
// 11. PENDIDIKAN DINIYAH & KITAB
// ============================================================================
function DiniyahView({ data }) {
  return (
    <div className="space-y-4">
      <div><h1 className="text-xl font-bold text-slate-900">Pendidikan Diniyah & Penguasaan Kitab</h1><p className="text-xs text-slate-500">Daftar 10 kitab kuning utama dan capaian pembelajaran santri</p></div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.books.map(b => (
          <Card key={b.id} className="p-5 hover:border-emerald-300 transition-colors">
            <div className="flex items-center justify-between mb-2">
              <Badge variant="emerald">{b.category}</Badge>
              <Badge variant="amber">{b.level}</Badge>
            </div>
            <h3 className="font-bold text-slate-900 text-sm">{b.title}</h3>
            <p className="text-xs text-slate-500 mt-1">Pengarang: {b.author}</p>
            <p className="text-xs text-slate-600 mt-2">Pengampu: {data.teachers.find(t => t.id === b.teacherId)?.name}</p>
            <p className="text-xs text-emerald-700 font-medium mt-1">Target: {b.targetChapters} Bab</p>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 12. KEASRAMAAN
// ============================================================================
function AsramaView({ data }) {
  return (
    <div className="space-y-4">
      <div><h1 className="text-xl font-bold text-slate-900">Keasramaan & Visualisasi Hunian Kamar</h1><p className="text-xs text-slate-500">Monitoring kapasitas kamar dihitung langsung dari penempatan santri</p></div>
      <div className="space-y-6">
        {data.dormitories.map(d => (
          <Card key={d.id} className="p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-2 border-b border-slate-100">
              <div><h3 className="font-bold text-slate-900">{d.name}</h3><p className="text-xs text-slate-500">{d.location} • Musyrif: {data.teachers.find(t => t.id === d.musyrifId)?.name}</p></div>
              <Badge variant={d.gender === 'L' ? 'sky' : 'amber'}>{d.gender === 'L' ? 'Putra' : 'Putri'}</Badge>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.rooms.filter(r => r.dormId === d.id).map(r => {
                const count = data.students.filter(s => s.roomId === r.id).length;
                const pct = Math.min(100, Math.round((count / r.capacity) * 100));
                return (
                  <div key={r.id} className="p-4 rounded-xl border border-slate-200 bg-slate-50/70">
                    <div className="flex justify-between items-center mb-1">
                      <span className="font-semibold text-sm">{r.name}</span>
                      <span className="text-xs font-bold text-emerald-700">{count} / {r.capacity}</span>
                    </div>
                    <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden my-2">
                      <div className={`h-full rounded-full ${pct >= 90 ? 'bg-rose-500' : pct >= 60 ? 'bg-amber-500' : 'bg-emerald-600'}`} style={{ width: `${pct}%` }} />
                    </div>
                    <div className="text-[11px] text-slate-500">Kondisi: {r.condition}</div>
                  </div>
                );
              })}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// 13. PERIZINAN SANTRI
// ============================================================================
function PerizinanView({ data, setData, currentUser, showToast, addLog }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ studentId: currentUser.linkedStudentId || data.students[0]?.id, type: 'Pulang', reason: '', outDate: todayStr(), returnDate: todayStr(), pickupName: '', pickupPhone: '' });
  const outside = data.leaveRequests.filter(l => l.status === 'Sedang Izin');

  const handleAdd = (e) => {
    e.preventDefault();
    setData(prev => ({ ...prev, leaveRequests: [{ id: `lv_${Date.now()}`, ...form, status: 'Menunggu Persetujuan', musyrifApproved: false, pengasuhApproved: false, securityNote: '' }, ...prev.leaveRequests] }));
    addLog(`Mengajukan izin ${form.type} untuk santri`);
    showToast('Pengajuan izin berhasil dikirim.');
    setModalOpen(false);
  };

  const setStatus = (id, status) => {
    setData(prev => ({ ...prev, leaveRequests: prev.leaveRequests.map(l => l.id === id ? { ...l, status } : l) }));
    showToast(`Status izin diperbarui: ${status}`);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div><h1 className="text-xl font-bold text-slate-900">Perizinan & Monitoring Kepulangan</h1><p className="text-xs text-slate-500">Alur persetujuan Musyrif & Pengasuh</p></div>
        <Button size="sm" onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" /> Ajukan Izin Baru</Button>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        <StatCard title="Santri Sedang di Luar Pesantren" value={outside.length} subtitle="Monitoring keamanan" icon={DoorOpen} color="rose" />
        <StatCard title="Total Pengajuan Izin" value={data.leaveRequests.length} subtitle="Semester Ganjil 2026/2027" icon={ClipboardList} color="emerald" />
      </div>
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-600"><tr><th className="p-3">Santri</th><th className="p-3">Jenis & Alasan</th><th className="p-3">Tanggal</th><th className="p-3">Status</th><th className="p-3 text-right">Aksi</th></tr></thead>
            <tbody className="divide-y divide-slate-100">
              {data.leaveRequests.map(l => (
                <tr key={l.id}>
                  <td className="p-3 font-semibold">{data.students.find(s => s.id === l.studentId)?.name}</td>
                  <td className="p-3 text-xs"><strong>{l.type}:</strong> {l.reason}</td>
                  <td className="p-3 text-xs">{l.outDate} s/d {l.returnDate}</td>
                  <td className="p-3"><Badge variant={l.status === 'Sedang Izin' ? 'rose' : l.status === 'Sudah Kembali' ? 'emerald' : 'amber'}>{l.status}</Badge></td>
                  <td className="p-3 text-right">
                    {currentUser.id !== 'wali' && (
                      <div className="inline-flex gap-1">
                        {l.status === 'Menunggu Persetujuan' && <Button size="sm" onClick={() => setStatus(l.id, 'Sedang Izin')}>Setujui</Button>}
                        {l.status === 'Sedang Izin' && <Button size="sm" variant="secondary" onClick={() => setStatus(l.id, 'Sudah Kembali')}>Tandai Kembali</Button>}
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      <Modal open={modalOpen} title="Ajukan Izin Santri" onClose={() => setModalOpen(false)}>
        <form onSubmit={handleAdd} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <SelectField label="Santri" value={form.studentId} onChange={e => setForm({ ...form, studentId: e.target.value })}>{data.students.slice(0, 20).map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</SelectField>
            <SelectField label="Jenis Izin" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}><option>Pulang</option><option>Keluar</option><option>Sakit</option><option>Kegiatan Luar</option></SelectField>
            <InputField label="Tanggal Keluar" type="date" value={form.outDate} onChange={e => setForm({ ...form, outDate: e.target.value })} />
            <InputField label="Tanggal Kembali" type="date" value={form.returnDate} onChange={e => setForm({ ...form, returnDate: e.target.value })} />
            <InputField label="Nama Penjemput" value={form.pickupName} onChange={e => setForm({ ...form, pickupName: e.target.value })} required />
            <InputField label="Alasan Izin" value={form.reason} onChange={e => setForm({ ...form, reason: e.target.value })} required />
          </div>
          <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setModalOpen(false)}>Batal</Button><Button type="submit">Kirim Pengajuan</Button></div>
        </form>
      </Modal>
    </div>
  );
}

// ============================================================================
// 14. KEDISIPLINAN & PEMBINAAN
// ============================================================================
function KedisiplinanView({ data, setData, showToast, addLog }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ studentId: data.students[0]?.id, category: 'Disiplin Waktu', level: 'Ringan', points: 5, description: '', action: '', isAchievement: false });

  const handleAdd = (e) => {
    e.preventDefault();
    setData(prev => ({
      ...prev,
      violations: [{ id: `vl_${Date.now()}`, date: todayStr(), officer: 'Musyrif Asrama', ...form }, ...prev.violations],
    }));
    addLog(`Mencatat ${form.isAchievement ? 'penghargaan' : 'pelanggaran'} kedisiplinan.`);
    showToast('Catatan kedisiplinan berhasil disimpan.');
    setModalOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div><h1 className="text-xl font-bold text-slate-900">Kedisiplinan, Pembinaan & Penghargaan</h1><p className="text-xs text-slate-500">Akses dibatasi sesuai RBAC petugas berwenang</p></div>
        <Button size="sm" onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" /> Tambah Catatan</Button>
      </div>
      <Card className="overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-xs uppercase text-slate-600"><tr><th className="p-3">Tanggal</th><th className="p-3">Santri</th><th className="p-3">Kategori & Kejadian</th><th className="p-3">Poin</th><th className="p-3">Tindakan / Pembinaan</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {data.violations.map(v => (
              <tr key={v.id}>
                <td className="p-3 text-xs text-slate-500">{v.date}</td>
                <td className="p-3 font-semibold">{data.students.find(s => s.id === v.studentId)?.name}</td>
                <td className="p-3 text-xs"><strong>{v.category}:</strong> {v.description}</td>
                <td className="p-3"><Badge variant={v.isAchievement ? 'emerald' : 'rose'}>{v.points} poin</Badge></td>
                <td className="p-3 text-xs text-slate-600">{v.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Modal open={modalOpen} title="Catat Pelanggaran / Penghargaan" onClose={() => setModalOpen(false)}>
        <form onSubmit={handleAdd} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <SelectField label="Santri" value={form.studentId} onChange={e => setForm({ ...form, studentId: e.target.value })}>{data.students.slice(0, 20).map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</SelectField>
            <InputField label="Kategori" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })} required />
            <InputField label="Poin" type="number" value={form.points} onChange={e => setForm({ ...form, points: Number(e.target.value) })} />
            <InputField label="Kejadian / Prestasi" value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} required />
            <InputField label="Tindakan Pembinaan" value={form.action} onChange={e => setForm({ ...form, action: e.target.value })} required />
          </div>
          <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setModalOpen(false)}>Batal</Button><Button type="submit">Simpan</Button></div>
        </form>
      </Modal>
    </div>
  );
}

// ============================================================================
// 15. KESEHATAN SANTRI
// ============================================================================
function KesehatanView({ data, setData, showToast }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({ studentId: data.students[0]?.id, complaint: '', checkup: '', treatment: '', status: 'Observasi' });

  const handleAdd = (e) => {
    e.preventDefault();
    setData(prev => ({ ...prev, healthRecords: [{ id: `hl_${Date.now()}`, date: todayStr(), officer: 'dr. Budi Santoso', ...form }, ...prev.healthRecords] }));
    showToast('Catatan kunjungan klinik berhasil ditambahkan.');
    setModalOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div><h1 className="text-xl font-bold text-slate-900">Kesehatan Santri & Klinik Pesantren</h1><p className="text-xs text-slate-500">Data rekam medis dilindungi RBAC</p></div>
        <Button size="sm" onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" /> Catat Kunjungan Klinik</Button>
      </div>
      <Card className="overflow-hidden">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-xs uppercase text-slate-600"><tr><th className="p-3">Tanggal</th><th className="p-3">Santri</th><th className="p-3">Keluhan</th><th className="p-3">Penanganan</th><th className="p-3">Status</th></tr></thead>
          <tbody className="divide-y divide-slate-100">
            {data.healthRecords.map(h => (
              <tr key={h.id}>
                <td className="p-3 text-xs">{h.date}</td>
                <td className="p-3 font-semibold">{data.students.find(s => s.id === h.studentId)?.name}</td>
                <td className="p-3 text-xs">{h.complaint}</td>
                <td className="p-3 text-xs">{h.treatment}</td>
                <td className="p-3"><Badge variant={h.status === 'Sembuh' ? 'emerald' : 'amber'}>{h.status}</Badge></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
      <Modal open={modalOpen} title="Tambah Rekam Kunjungan Klinik" onClose={() => setModalOpen(false)}>
        <form onSubmit={handleAdd} className="space-y-4">
          <SelectField label="Santri" value={form.studentId} onChange={e => setForm({ ...form, studentId: e.target.value })}>{data.students.slice(0, 20).map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</SelectField>
          <InputField label="Keluhan" value={form.complaint} onChange={e => setForm({ ...form, complaint: e.target.value })} required />
          <InputField label="Tindakan / Obat" value={form.treatment} onChange={e => setForm({ ...form, treatment: e.target.value })} required />
          <div className="flex justify-end gap-2"><Button variant="secondary" onClick={() => setModalOpen(false)}>Batal</Button><Button type="submit">Simpan</Button></div>
        </form>
      </Modal>
    </div>
  );
}

// ============================================================================
// 16. KEUANGAN & PEMBAYARAN (SIMULASI)
// ============================================================================
function KeuanganView({ data, setData, currentUser, showToast, addLog }) {
  const [payModal, setPayModal] = useState(null);
  const [payAmount, setPayAmount] = useState('');
  const [bulkOpen, setBulkOpen] = useState(false);
  const [bulkForm, setBulkForm] = useState({ title: 'Syahriah Bulanan – Jan 2027', amount: 950000, dueDate: '2027-01-25' });
  const [expOpen, setExpOpen] = useState(false);
  const [expForm, setExpForm] = useState({ category: 'Operasional', description: '', amount: '' });

  const visibleInvoices = (currentUser.id === 'wali' || currentUser.id === 'santri')
    ? data.invoices.filter(i => i.studentId === currentUser.linkedStudentId)
    : data.invoices;

  const totalTagihan = visibleInvoices.reduce((s, i) => s + (i.amount - (i.discount || 0)), 0);
  const totalTerbayar = visibleInvoices.reduce((s, i) => s + i.paidAmount, 0);
  const totalTunggakan = Math.max(0, totalTagihan - totalTerbayar);

  const handlePay = (e) => {
    e.preventDefault();
    if (!payModal) return;
    const nominal = Number(payAmount) || 0;
    if (nominal <= 0) {
      showToast('Nominal pembayaran harus lebih dari Rp 0.', 'error');
      return;
    }
    const netAmount = payModal.amount - (payModal.discount || 0);
    const newPaid = Math.min(netAmount, payModal.paidAmount + nominal);
    const newStatus = newPaid >= netAmount ? 'Lunas' : 'Sebagian';
    const trxNo = `${data.settings.trxPrefix || 'TRX-2627-'}${String(data.payments.length + 1).padStart(4, '0')}`;
    const newPayment = {
      id: `pay_${Date.now()}`,
      trxNo,
      invoiceId: payModal.id,
      studentId: payModal.studentId,
      date: todayStr(),
      amount: nominal,
      method: 'Transfer Simulasi',
      note: 'Pembayaran simulasi prototipe',
    };
    setData(prev => ({
      ...prev,
      invoices: prev.invoices.map(inv => inv.id === payModal.id ? { ...inv, paidAmount: newPaid, status: newStatus } : inv),
      payments: [newPayment, ...prev.payments],
    }));
    addLog(`Mencatat pembayaran simulasi ${trxNo} (${formatRupiah(nominal)}) untuk ${payModal.invoiceNo}`);
    showToast(`Pembayaran simulasi berhasil dicatat (${trxNo})!`);
    setPayModal(null);
  };

  const handleBulkGenerate = (e) => {
    e.preventDefault();
    const newInvoices = data.students.filter(s => s.status === 'Aktif').slice(0, 10).map((s, idx) => ({
      id: `inv_b_${Date.now()}_${idx}`,
      invoiceNo: `INV-2627-${String(data.invoices.length + idx + 1).padStart(4, '0')}`,
      studentId: s.id,
      paymentTypeId: 'pt1',
      title: bulkForm.title,
      amount: Number(bulkForm.amount),
      discount: 0,
      paidAmount: 0,
      dueDate: bulkForm.dueDate,
      status: 'Belum Lunas',
      createdAt: todayStr(),
    }));
    setData(prev => ({ ...prev, invoices: [...newInvoices, ...prev.invoices] }));
    addLog(`Membuat ${newInvoices.length} tagihan massal: ${bulkForm.title}`);
    showToast(`${newInvoices.length} tagihan massal berhasil dibuat!`);
    setBulkOpen(false);
  };

  const handleAddExpense = (e) => {
    e.preventDefault();
    const nominal = Number(expForm.amount) || 0;
    if (nominal <= 0) {
      showToast('Nominal pengeluaran harus lebih dari Rp 0.', 'error');
      return;
    }
    const newExp = { id: `ex_${Date.now()}`, date: todayStr(), category: expForm.category, description: expForm.description, amount: nominal };
    setData(prev => ({ ...prev, expenses: [newExp, ...prev.expenses] }));
    addLog(`Mencatat pengeluaran ${expForm.category}: ${formatRupiah(nominal)}`);
    showToast('Pengeluaran pesantren berhasil dicatat.');
    setExpForm({ category: 'Operasional', description: '', amount: '' });
    setExpOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Keuangan & Pembayaran Syahriah</h1>
          <p className="text-xs text-slate-500">Pengelolaan tagihan, pembayaran simulasi, dan pencatatan arus kas pesantren</p>
        </div>
        {!['wali', 'santri'].includes(currentUser.id) && (
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" size="sm" onClick={() => setExpOpen(true)}><Banknote className="w-3.5 h-3.5" /> Catat Pengeluaran</Button>
            <Button size="sm" onClick={() => setBulkOpen(true)}><Plus className="w-3.5 h-3.5" /> Buat Tagihan Massal</Button>
          </div>
        )}
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-xl px-4 py-2.5 flex items-center gap-2 text-xs text-amber-800">
        <Info className="w-4 h-4 shrink-0" />
        <span><strong>Mode Prototipe – Pembayaran Simulasi</strong> (Bukan transaksi uang asli. Siap diintegrasikan ke Payment Gateway).</span>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        <StatCard title="Total Tagihan" value={formatRupiah(totalTagihan)} icon={Receipt} color="sky" />
        <StatCard title="Total Terbayar" value={formatRupiah(totalTerbayar)} icon={CheckCircle2} color="emerald" />
        <StatCard title="Sisa Tunggakan" value={formatRupiah(totalTunggakan)} icon={AlertTriangle} color="rose" />
      </div>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-600">
              <tr>
                <th className="p-3">No. Invoice</th>
                <th className="p-3">Santri</th>
                <th className="p-3">Tagihan</th>
                <th className="p-3">Nominal</th>
                <th className="p-3">Terbayar</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visibleInvoices.map(inv => (
                <tr key={inv.id}>
                  <td className="p-3 font-mono text-xs">{inv.invoiceNo}</td>
                  <td className="p-3 font-semibold">{data.students.find(s => s.id === inv.studentId)?.name}</td>
                  <td className="p-3 text-xs">{inv.title}</td>
                  <td className="p-3 text-xs font-semibold">{formatRupiah(inv.amount - (inv.discount || 0))}</td>
                  <td className="p-3 text-xs text-emerald-700">{formatRupiah(inv.paidAmount)}</td>
                  <td className="p-3"><Badge variant={inv.status === 'Lunas' ? 'emerald' : inv.status === 'Sebagian' ? 'amber' : 'rose'}>{inv.status}</Badge></td>
                  <td className="p-3 text-right">
                    {inv.status !== 'Lunas' ? (
                      <Button size="sm" onClick={() => { setPayModal(inv); setPayAmount(String(inv.amount - (inv.discount || 0) - inv.paidAmount)); }}>Bayar Simulasi</Button>
                    ) : (
                      <Button size="sm" variant="secondary" onClick={() => window.print()}><Printer className="w-3.5 h-3.5" /> Kuitansi</Button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {!['wali', 'santri'].includes(currentUser.id) && (
        <Card className="p-5">
          <h3 className="text-sm font-semibold text-slate-900 mb-3">Catatan Pengeluaran Terbaru</h3>
          <div className="space-y-2">
            {data.expenses.map(ex => (
              <div key={ex.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs">
                <div>
                  <span className="font-semibold text-slate-800">{ex.category}</span> — <span className="text-slate-600">{ex.description}</span>
                  <div className="text-[11px] text-slate-400 mt-0.5">{ex.date}</div>
                </div>
                <span className="font-bold text-rose-700">{formatRupiah(ex.amount)}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      <Modal open={!!payModal} title="Catat Pembayaran Simulasi" onClose={() => setPayModal(null)} maxWidth="max-w-md">
        <form onSubmit={handlePay} className="space-y-4">
          <p className="text-xs text-slate-600">Invoice: <strong>{payModal?.invoiceNo}</strong> — {payModal?.title}</p>
          <InputField label="Nominal Bayar (Rp)" type="number" value={payAmount} onChange={e => setPayAmount(e.target.value)} required />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setPayModal(null)}>Batal</Button>
            <Button type="submit">Konfirmasi Simulasi</Button>
          </div>
        </form>
      </Modal>

      <Modal open={bulkOpen} title="Generator Tagihan Massal Otomatis" onClose={() => setBulkOpen(false)} maxWidth="max-w-md">
        <form onSubmit={handleBulkGenerate} className="space-y-4">
          <InputField label="Nama Tagihan" value={bulkForm.title} onChange={e => setBulkForm({ ...bulkForm, title: e.target.value })} required />
          <InputField label="Nominal (Rp)" type="number" value={bulkForm.amount} onChange={e => setBulkForm({ ...bulkForm, amount: e.target.value })} required />
          <InputField label="Jatuh Tempo" type="date" value={bulkForm.dueDate} onChange={e => setBulkForm({ ...bulkForm, dueDate: e.target.value })} required />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setBulkOpen(false)}>Batal</Button>
            <Button type="submit">Generate Tagihan</Button>
          </div>
        </form>
      </Modal>

      <Modal open={expOpen} title="Catat Pengeluaran Pesantren" onClose={() => setExpOpen(false)} maxWidth="max-w-md">
        <form onSubmit={handleAddExpense} className="space-y-4">
          <SelectField label="Kategori" value={expForm.category} onChange={e => setExpForm({ ...expForm, category: e.target.value })}>
            <option>Konsumsi Santri</option>
            <option>Operasional</option>
            <option>Sarana Prasarana</option>
            <option>Kegiatan Akademik</option>
          </SelectField>
          <InputField label="Keterangan" value={expForm.description} onChange={e => setExpForm({ ...expForm, description: e.target.value })} required />
          <InputField label="Nominal (Rp)" type="number" value={expForm.amount} onChange={e => setExpForm({ ...expForm, amount: e.target.value })} required />
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setExpOpen(false)}>Batal</Button>
            <Button type="submit">Simpan Pengeluaran</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

// ============================================================================
// 17. KOMUNIKASI, PENGUMUMAN & SIMULASI WHATSAPP GATEWAY
// ============================================================================
function KomunikasiView({ data, setData, currentUser, showToast, addLog, pushNotif }) {
  const [modalOpen, setModalOpen] = useState(false);
  const [waModal, setWaModal] = useState(false);
  const [form, setForm] = useState({ title: '', category: 'Pesantren', content: '' });
  const [waForm, setWaForm] = useState({ target: 'Seluruh Wali Santri', message: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    const newAnn = {
      id: `an_${Date.now()}`,
      title: form.title,
      category: form.category,
      content: form.content,
      date: todayStr(),
      author: currentUser.label,
    };
    setData(prev => ({ ...prev, announcements: [newAnn, ...prev.announcements] }));
    pushNotif(`Pengumuman Baru (${form.category})`, form.title, 'all');
    addLog(`Mempublikasikan pengumuman: ${form.title}`);
    showToast('Pengumuman berhasil dipublikasikan!');
    setModalOpen(false);
    setForm({ title: '', category: 'Pesantren', content: '' });
  };

  const handleSendWA = (e) => {
    e.preventDefault();
    pushNotif('WhatsApp Gateway (Simulasi)', `Pesan terkirim ke ${waForm.target}: ${waForm.message}`, 'wali');
    addLog(`Mengirim broadcast WhatsApp simulasi ke ${waForm.target}`);
    showToast(`Simulasi WhatsApp berhasil dikirim ke ${waForm.target}!`);
    setWaModal(false);
    setWaForm({ target: 'Seluruh Wali Santri', message: '' });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Komunikasi & Pengumuman</h1>
          <p className="text-xs text-slate-500">Siap diintegrasikan dengan WhatsApp Gateway & Email</p>
        </div>
        {!['wali', 'santri'].includes(currentUser.id) && (
          <div className="flex gap-2">
            <Button variant="amber" size="sm" onClick={() => setWaModal(true)}><MessageSquare className="w-4 h-4" /> Kirim WA (Simulasi)</Button>
            <Button size="sm" onClick={() => setModalOpen(true)}><Plus className="w-4 h-4" /> Buat Pengumuman</Button>
          </div>
        )}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-3">
          {data.announcements.map(a => (
            <Card key={a.id} className="p-5">
              <div className="flex items-center justify-between gap-2 mb-2">
                <Badge variant="emerald">{a.category}</Badge>
                <span className="text-xs text-slate-400">{a.date} • {a.author}</span>
              </div>
              <h3 className="font-bold text-slate-900 text-base">{a.title}</h3>
              <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{a.content}</p>
            </Card>
          ))}
        </div>

        <Card className="p-5 h-fit">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-sm text-slate-900">Riwayat Notifikasi</h3>
            <button
              onClick={() => setData(prev => ({ ...prev, notifications: prev.notifications.map(n => ({ ...n, read: true })) }))}
              className="text-xs text-emerald-700 hover:underline cursor-pointer"
            >
              Tandai dibaca
            </button>
          </div>
          <div className="space-y-2.5 max-h-96 overflow-y-auto">
            {data.notifications.map(n => (
              <div key={n.id} className={`p-3 rounded-xl border text-xs ${n.read ? 'bg-slate-50 border-slate-100' : 'bg-emerald-50/70 border-emerald-200'}`}>
                <div className="font-semibold text-slate-800">{n.title}</div>
                <p className="text-slate-600 mt-0.5">{n.message}</p>
                <div className="text-[10px] text-slate-400 mt-1">{n.date}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <Modal open={modalOpen} title="Buat Pengumuman Baru" onClose={() => setModalOpen(false)}>
        <form onSubmit={handleAdd} className="space-y-4">
          <InputField label="Judul Pengumuman" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} required />
          <SelectField label="Kategori" value={form.category} onChange={e => setForm({ ...form, category: e.target.value })}>
            <option>Pesantren</option>
            <option>Akademik</option>
            <option>Kegiatan</option>
          </SelectField>
          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-700">Isi Pengumuman</label>
            <textarea value={form.content} onChange={e => setForm({ ...form, content: e.target.value })} rows={4} className="w-full p-3 text-sm border border-slate-200 rounded-xl" required />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setModalOpen(false)}>Batal</Button>
            <Button type="submit">Publikasikan</Button>
          </div>
        </form>
      </Modal>

      <Modal open={waModal} title="Simulasi WhatsApp Gateway" onClose={() => setWaModal(false)} maxWidth="max-w-md">
        <form onSubmit={handleSendWA} className="space-y-4">
          <SelectField label="Tujuan Penerima" value={waForm.target} onChange={e => setWaForm({ ...waForm, target: e.target.value })}>
            <option>Seluruh Wali Santri</option>
            <option>Wali Kelas VII-A MTs</option>
            <option>Wali Santri Tahfidz</option>
          </SelectField>
          <div className="space-y-1">
            <label className="text-xs font-medium text-slate-700">Isi Pesan WhatsApp</label>
            <textarea value={waForm.message} onChange={e => setWaForm({ ...waForm, message: e.target.value })} rows={4} className="w-full p-3 text-sm border border-slate-200 rounded-xl" placeholder="Assalamu'alaikum Wr. Wb. ..." required />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="secondary" onClick={() => setWaModal(false)}>Batal</Button>
            <Button type="submit">Kirim Broadcast (Simulasi)</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

// ============================================================================
// 18. PUSAT LAPORAN & ANALITIK
// ============================================================================
function LaporanView({ data, showToast }) {
  const [reportType, setReportType] = useState('santri');

  const rows = useMemo(() => {
    if (reportType === 'santri') {
      return data.students.map(s => ({
        NIS: s.nis,
        Nama: s.name,
        Gender: s.gender,
        Kelas: data.classes.find(c => c.id === s.classId)?.name || '-',
        Tahfidz: `${s.achievedJuz}/${s.targetJuz} Juz`,
        Status: s.status,
      }));
    }
    if (reportType === 'keuangan') {
      return data.invoices.map(i => ({
        Invoice: i.invoiceNo,
        Santri: data.students.find(s => s.id === i.studentId)?.name || '-',
        Tagihan: i.title,
        Nominal: formatRupiah(i.amount - (i.discount || 0)),
        Terbayar: formatRupiah(i.paidAmount),
        Status: i.status,
      }));
    }
    if (reportType === 'tahfidz') {
      return data.tahfidzRecords.map(t => ({
        Tanggal: t.date,
        Santri: data.students.find(s => s.id === t.studentId)?.name || '-',
        Surah: `${t.surah} (${t.ayahStart}-${t.ayahEnd})`,
        Jenis: t.type,
        Tajwid: t.tajwid,
        Status: t.status,
      }));
    }
    if (reportType === 'presensi') {
      return data.attendances.map(a => ({
        Tanggal: a.date,
        Santri: data.students.find(s => s.id === a.studentId)?.name || '-',
        Kategori: a.category,
        Status: a.status,
        Catatan: a.note || '-',
      }));
    }
    return data.leaveRequests.map(l => ({
      Santri: data.students.find(s => s.id === l.studentId)?.name || '-',
      Jenis: l.type,
      Keluar: l.outDate,
      Kembali: l.returnDate,
      Alasan: l.reason,
      Status: l.status,
    }));
  }, [reportType, data]);

  const handleExport = () => {
    if (!rows.length) return showToast('Tidak ada data laporan untuk diekspor.', 'error');
    const headers = Object.keys(rows[0]);
    exportToCSV(`laporan_siapp_${reportType}.csv`, headers, rows.map(r => headers.map(h => r[h])));
    showToast(`Laporan ${reportType} (${rows.length} baris) berhasil diekspor ke CSV.`);
  };

  return (
    <div className="space-y-4">
      <div className="no-print flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Pusat Laporan & Analitik</h1>
          <p className="text-xs text-slate-500">Filter, preview, ekspor CSV/Excel & cetak PDF</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <select value={reportType} onChange={e => setReportType(e.target.value)} className="px-3 py-2 text-xs border border-slate-200 rounded-xl bg-white">
            <option value="santri">Data Seluruh Santri</option>
            <option value="keuangan">Rekap Tagihan & Keuangan</option>
            <option value="tahfidz">Perkembangan Tahfidz</option>
            <option value="presensi">Rekap Presensi</option>
            <option value="perizinan">Data Perizinan Santri</option>
          </select>
          <Button variant="secondary" size="sm" onClick={handleExport}><Download className="w-4 h-4" /> Ekspor CSV</Button>
          <Button size="sm" onClick={() => window.print()}><Printer className="w-4 h-4" /> Cetak / PDF</Button>
        </div>
      </div>

      <Card className="p-5 print-area">
        <h3 className="font-bold text-base mb-3 capitalize">Preview Laporan: {reportType} ({rows.length} baris)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 uppercase border-b border-slate-200">
              <tr>{Object.keys(rows[0] || {}).slice(0, 6).map(k => <th key={k} className="p-2.5">{k}</th>)}</tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {rows.slice(0, 25).map((r, i) => (
                <tr key={i}>{Object.keys(rows[0] || {}).slice(0, 6).map(k => <td key={k} className="p-2.5">{String(r[k] ?? '')}</td>)}</tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ============================================================================
// 19. PENGATURAN SISTEM, RBAC & AUDIT LOG
// ============================================================================
function PengaturanView({ data, setData, showToast, addLog, handleResetDemo }) {
  const [form, setForm] = useState(data.settings);

  const handleSave = (e) => {
    e.preventDefault();
    setData(prev => ({ ...prev, settings: form }));
    addLog('Memperbarui pengaturan sistem & profil pesantren.');
    showToast('Pengaturan berhasil disimpan dan diterapkan di seluruh aplikasi.');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Pengaturan Sistem, RBAC & Audit Log</h1>
          <p className="text-xs text-slate-500">Konfigurasi identitas pesantren, format penomoran otomatis, dan hak akses pengguna</p>
        </div>
        <Button variant="danger" size="sm" onClick={handleResetDemo}><RefreshCw className="w-4 h-4" /> Reset Data Demo</Button>
      </div>

      <Card className="p-6">
        <h3 className="text-sm font-semibold text-slate-900 mb-4">Identitas Pesantren & Penomoran Otomatis</h3>
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <InputField label="Nama Pesantren" value={form.institutionName} onChange={e => setForm({ ...form, institutionName: e.target.value })} />
            <InputField label="Nama Pimpinan / Pengasuh" value={form.headName} onChange={e => setForm({ ...form, headName: e.target.value })} />
            <InputField label="Alamat Lengkap" value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
            <InputField label="Kontak / Telepon" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
            <InputField label="Tahun Ajaran Aktif" value={form.activeYear} onChange={e => setForm({ ...form, activeYear: e.target.value })} />
            <SelectField label="Semester Aktif" value={form.activeSemester} onChange={e => setForm({ ...form, activeSemester: e.target.value })}>
              <option value="Ganjil">Ganjil</option>
              <option value="Genap">Genap</option>
            </SelectField>
            <InputField label="Prefix Nomor Induk Santri (NIS)" value={form.nisPrefix} onChange={e => setForm({ ...form, nisPrefix: e.target.value })} />
            <InputField label="Prefix Nomor Transaksi" value={form.trxPrefix} onChange={e => setForm({ ...form, trxPrefix: e.target.value })} />
          </div>
          <div className="flex justify-end pt-2">
            <Button type="submit">Simpan Pengaturan</Button>
          </div>
        </form>
      </Card>

      <Card className="p-6">
        <h3 className="text-sm font-semibold text-slate-900 mb-3">Matriks Hak Akses (RBAC 11 Role)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead className="bg-slate-50 uppercase text-slate-600 border-b border-slate-200">
              <tr>
                <th className="p-2.5">Role Pengguna</th>
                <th className="p-2.5">Email Demo</th>
                <th className="p-2.5">Jumlah Modul Diizinkan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {ROLES.map(r => (
                <tr key={r.id}>
                  <td className="p-2.5 font-semibold text-slate-800">{r.label}</td>
                  <td className="p-2.5 font-mono text-slate-600">{r.email}</td>
                  <td className="p-2.5"><Badge variant="emerald">{(ROLE_MENUS[r.id] || []).length} Modul</Badge></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ============================================================================
// 20. SKEMA DATABASE & DIAGRAM ERD
// ============================================================================
function ERDView() {
  const tables = [
    { name: 'students', pk: 'id (UUID)', fk: 'unit_id, class_id, dorm_id, room_id, guardian_id', desc: 'Data induk santri' },
    { name: 'guardians', pk: 'id (UUID)', fk: '-', desc: 'Data wali santri' },
    { name: 'teachers', pk: 'id (UUID)', fk: '-', desc: 'Data ustadz/ustadzah' },
    { name: 'classes', pk: 'id (UUID)', fk: 'unit_id, wali_kelas_id', desc: 'Kelas & rombel' },
    { name: 'subjects', pk: 'id (UUID)', fk: 'unit_id, teacher_id', desc: 'Mata pelajaran & bobot' },
    { name: 'schedules', pk: 'id (UUID)', fk: 'class_id, subject_id, teacher_id', desc: 'Jadwal mingguan' },
    { name: 'attendances', pk: 'id (UUID)', fk: 'student_id, class_id', desc: 'Presensi 6 kategori' },
    { name: 'grades', pk: 'id (UUID)', fk: 'student_id, subject_id', desc: 'Penilaian & rapor' },
    { name: 'tahfidz_records', pk: 'id (UUID)', fk: 'student_id, teacher_id', desc: 'Setoran hafalan Al-Qur’an' },
    { name: 'dormitories & rooms', pk: 'id (UUID)', fk: 'dorm_id, musyrif_id', desc: 'Gedung asrama & kamar' },
    { name: 'leave_requests', pk: 'id (UUID)', fk: 'student_id', desc: 'Perizinan & kepulangan' },
    { name: 'invoices & payments', pk: 'id (UUID)', fk: 'student_id, invoice_id', desc: 'Tagihan & pembayaran' },
  ];

  return (
    <div className="space-y-4">
      <div><h1 className="text-xl font-bold text-slate-900">Arsitektur Database & ERD Relasional</h1><p className="text-xs text-slate-500">Rancangan normalisasi PostgreSQL / Supabase untuk pengembangan produksi SIAPP</p></div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {tables.map(t => (
          <Card key={t.name} className="p-4 border-l-4 border-l-emerald-600">
            <div className="font-mono font-bold text-sm text-emerald-800">{t.name}</div>
            <p className="text-xs text-slate-500 mt-0.5">{t.desc}</p>
            <div className="mt-3 space-y-1 text-[11px] font-mono">
              <div className="text-amber-700">PK: {t.pk}</div>
              <div className="text-slate-600">FK: {t.fk}</div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}