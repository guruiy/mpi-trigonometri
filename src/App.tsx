import React, { useState } from 'react';
import {
  Accessibility,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  FileText,
  Menu,
  Moon,
  Sun,
  X,
} from 'lucide-react';
import { AnalyticsPortfolioView } from './components/AnalyticsPortfolioView';
import { CurriculumAndGuideView } from './components/CurriculumAndGuideView';
import { ELKPDView } from './components/ELKPDView';
import { EvaluationView } from './components/EvaluationView';
import { InteractiveTools } from './components/InteractiveTools';
import { LearningModuleView } from './components/LearningModuleView';
import { OfflineIndicator } from './components/OfflineIndicator';
import { PWAInstallButton } from './components/PWAInstallButton';
import { SchoolLogo } from './components/SchoolLogo';
import { VirtualLabs } from './components/VirtualLabs';
import {
  BAB_DATA,
  IKTP_MODULES,
  SCHOOL_IDENTITY,
  SUBBAB_LIST,
} from './data/curriculum';
import { useStudentStorage } from './hooks/useStudentStorage';
import { EvaluationAttempt, IktpId } from './types';

type PageView =
  | 'home'
  | 'learn'
  | 'labs'
  | 'elkpd'
  | 'eval'
  | 'portfolio'
  | 'guide';

export default function App() {
  const {
    progress,
    setProgress,
    a11y,
    setA11y,
    toggleIktpCompleted,
    saveFormativeScore,
    saveReflection,
    addLeaderboardEntry,
    resetProgress,
  } = useStudentStorage();

  const [view, setView] = useState<PageView>('home');
  const [activeIktpId, setActiveIktpId] = useState<IktpId>('1.1.1');
  const [labInitialTab, setLabInitialTab] = useState<'triangle' | 'clinometer' | 'unit-circle'>('triangle');
  const [showA11yMenu, setShowA11yMenu] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const navigateTo = (nextView: PageView) => {
    setView(nextView);
    setMobileNavOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenIktp = (id: IktpId) => {
    setActiveIktpId(id);
    navigateTo('learn');
  };

  const handleOpenLab = (tab: 'triangle' | 'clinometer' | 'unit-circle') => {
    setLabInitialTab(tab);
    navigateTo('labs');
  };

  const handleSaveEvaluationAttempt = (attempt: EvaluationAttempt) => {
    setProgress((prev) => ({
      ...prev,
      evaluationHistory: [attempt, ...prev.evaluationHistory].slice(0, 20),
    }));
    addLeaderboardEntry({
      name: attempt.studentName,
      className: attempt.studentClass,
      score: attempt.score,
      source: 'evaluasi',
    });
  };

  const handleSaveGameResult = (score: number, badges: string[]) => {
    setProgress((prev) => {
      const mergedBadges = Array.from(new Set([...prev.gameBadges, ...badges]));
      return {
        ...prev,
        gameBestScore: Math.max(prev.gameBestScore, score),
        gameBadges: mergedBadges,
      };
    });
    addLeaderboardEntry({
      name: progress.studentName.trim() || 'Siswa Mandiri',
      className: progress.studentClass,
      score,
      source: 'game',
    });
  };

  const completedCount = progress.completedIktps.length;
  const masteryPercent = Math.round((completedCount / IKTP_MODULES.length) * 100);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded-lg focus:bg-sky-600 focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white"
      >
        Langsung ke konten utama
      </a>

      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-950/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark Only */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            Trigonometri X
          </button>

          {/* Zone 2: 5 Concise Single-Line Nav Links */}
          <nav aria-label="Navigasi utama" className="hidden md:flex items-center gap-6 text-sm font-medium">
            {(
              [
                { id: 'home', label: 'Beranda' },
                { id: 'learn', label: 'Materi' },
                { id: 'labs', label: 'Lab & Wahana' },
                { id: 'elkpd', label: 'E-LKPD' },
                { id: 'eval', label: 'Evaluasi' },
              ] as const
            ).map((item) => {
              const active = view === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigateTo(item.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'border-sky-600 text-sky-700 dark:text-sky-400 font-semibold'
                      : 'border-transparent text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => navigateTo('portfolio')}
              className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-slate-900 dark:bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:hover:bg-sky-700 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Progres ({completedCount}/5)
            </button>

            <button
              type="button"
              onClick={() => setMobileNavOpen((o) => !o)}
              aria-label={mobileNavOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              className="md:hidden rounded-lg border border-slate-200 dark:border-slate-800 p-2 text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileNavOpen && (
          <div className="md:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 px-4 py-3 space-y-1">
            {(
              [
                { id: 'home', label: 'Beranda' },
                { id: 'learn', label: 'Materi (5 IKTP)' },
                { id: 'labs', label: 'Lab & Wahana Interaktif' },
                { id: 'elkpd', label: 'E-LKPD Interaktif' },
                { id: 'eval', label: 'Evaluasi Akhir (27 Soal)' },
                { id: 'portfolio', label: `Progres & Portofolio (${completedCount}/5)` },
                { id: 'guide', label: 'Peta Kurikulum & Panduan' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                className={`block w-full text-left rounded-lg px-3 py-2 text-sm font-medium cursor-pointer ${
                  view === item.id
                    ? 'bg-sky-50 dark:bg-sky-950/50 text-sky-700 dark:text-sky-400 font-semibold'
                    : 'text-slate-700 dark:text-slate-300'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Workspace Utility Strip (Non-Sticky to preserve 15% mobile cap) */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-white/70 dark:bg-slate-900/60 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-2 text-slate-600 dark:text-slate-400">
            <span>{SCHOOL_IDENTITY.school}</span>
            <span aria-hidden="true">·</span>
            <span>{SCHOOL_IDENTITY.subject} {SCHOOL_IDENTITY.phase}</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => navigateTo('guide')}
              className="font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
            >
              Matriks CP-TP-IKTP & Panduan Guru
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2 relative">
            <PWAInstallButton />

            <button
              type="button"
              onClick={() =>
                setA11y((prev) => ({
                  ...prev,
                  theme: prev.theme === 'light' ? 'dark' : 'light',
                }))
              }
              aria-label={`Ubah ke mode ${a11y.theme === 'light' ? 'gelap' : 'terang'}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              {a11y.theme === 'light' ? (
                <>
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  Mode Gelap
                </>
              ) : (
                <>
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  Mode Terang
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setShowA11yMenu((s) => !s)}
              aria-expanded={showA11yMenu}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer whitespace-nowrap"
            >
              <Accessibility className="w-3.5 h-3.5" aria-hidden="true" />
              Aksesibilitas
            </button>

            {showA11yMenu && (
              <div
                role="dialog"
                aria-label="Pengaturan Aksesibilitas"
                className="absolute right-0 top-10 z-50 w-72 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-4 shadow-xl space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-900 dark:text-slate-100">Aksesibilitas Lanjutan</span>
                  <button
                    type="button"
                    onClick={() => setShowA11yMenu(false)}
                    aria-label="Tutup menu aksesibilitas"
                    className="p-1 text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <div>
                  <span className="block text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
                    Ukuran Teks
                  </span>
                  <div className="grid grid-cols-3 gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg">
                    {(
                      [
                        { id: 'normal', label: 'Normal' },
                        { id: 'lg', label: 'Besar' },
                        { id: 'xl', label: 'Ekstra' },
                      ] as const
                    ).map((sz) => (
                      <button
                        key={sz.id}
                        type="button"
                        onClick={() => setA11y((p) => ({ ...p, textScale: sz.id }))}
                        className={`py-1 rounded text-xs font-semibold cursor-pointer ${
                          a11y.textScale === sz.id
                            ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-400 shadow-sm'
                            : 'text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {sz.label}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex items-center justify-between gap-2 cursor-pointer">
                  <span>Kontras Tinggi</span>
                  <input
                    type="checkbox"
                    checked={a11y.highContrast}
                    onChange={(e) => setA11y((p) => ({ ...p, highContrast: e.target.checked }))}
                    className="accent-sky-600"
                  />
                </label>

                <label className="flex items-center justify-between gap-2 cursor-pointer">
                  <span>Spasi Ramah Disleksia</span>
                  <input
                    type="checkbox"
                    checked={a11y.dyslexiaSpacing}
                    onChange={(e) => setA11y((p) => ({ ...p, dyslexiaSpacing: e.target.checked }))}
                    className="accent-sky-600"
                  />
                </label>

                <label className="flex items-center justify-between gap-2 cursor-pointer">
                  <span>Kurangi Animasi</span>
                  <input
                    type="checkbox"
                    checked={a11y.reduceMotion}
                    onChange={(e) => setA11y((p) => ({ ...p, reduceMotion: e.target.checked }))}
                    className="accent-sky-600"
                  />
                </label>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main id="main-content" className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-8">
        {view === 'home' && (
          <div className="space-y-10">
            {/* Hero 2-Column Split */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-2">
                    <span>{SCHOOL_IDENTITY.title}</span>
                    <span aria-hidden="true">·</span>
                    <span>Kelas X.5, X.6, X.7, X.8</span>
                    <span aria-hidden="true">·</span>
                    <span>TA {SCHOOL_IDENTITY.academicYear}</span>
                  </div>

                  <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight [text-wrap:balance]">
                    Pahami Perbandingan Trigonometri dari Konsep hingga Pengukuran Nyata
                  </h1>

                  <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                    {BAB_DATA.cpStatement}
                  </p>
                </div>

                <div className="space-y-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => navigateTo('learn')}
                      className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-3 text-sm font-semibold text-white hover:bg-sky-700 transition-colors cursor-pointer"
                    >
                      Mulai Belajar Terbimbing
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleOpenLab('triangle')}
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-5 py-3 text-sm font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                    >
                      Buka Lab Virtual
                    </button>
                  </div>

                  {/* School & Teacher Attribution */}
                  <div className="flex items-center gap-3.5 pt-4 border-t border-slate-200 dark:border-slate-800">
                    <SchoolLogo className="w-12 h-12" />
                    <div className="text-xs leading-relaxed">
                      <div className="font-bold text-slate-900 dark:text-slate-100">
                        {SCHOOL_IDENTITY.school}
                      </div>
                      <div className="text-slate-600 dark:text-slate-400">
                        Guru Pengampu: {SCHOOL_IDENTITY.teacher}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative h-full min-h-[260px] rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-900">
                  {!heroImgFailed ? (
                    <img
                      src={`${import.meta.env.BASE_URL}src/assets/images/hero_trigonometry_blueprint_1796217358788.jpg`}
                      alt="Ilustrasi cetak biru segitiga siku-siku dan pengukuran sudut elevasi halaman sekolah"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-sky-300 bg-slate-900">
                      <Compass className="w-12 h-12 mb-3" />
                      <div className="font-mono text-sm font-semibold">sin · cos · tan</div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/25 to-transparent flex flex-col justify-end p-5 text-white">
                    <div className="text-xs font-mono text-sky-300">
                      {BAB_DATA.codeLabel} · FASE E
                    </div>
                    <div className="text-base font-bold mt-0.5">
                      {BAB_DATA.title}
                    </div>
                    <div className="text-xs text-slate-200 mt-1">
                      Progres Belajar Mandiri: {masteryPercent}% ({completedCount} dari 5 IKTP tuntas)
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Full-Width 4-Column Curriculum KPI Strip */}
            <section aria-label="Ringkasan Struktur Pembelajaran" className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                <div className="text-xs text-slate-500 dark:text-slate-400">Capaian Pembelajaran</div>
                <div className="font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100 mt-1">
                  1 Bab / CP
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                <div className="text-xs text-slate-500 dark:text-slate-400">Tujuan Pembelajaran</div>
                <div className="font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100 mt-1">
                  2 Subbab / TP
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                <div className="text-xs text-slate-500 dark:text-slate-400">Unit Belajar Mandiri</div>
                <div className="font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100 mt-1">
                  5 IKTP
                </div>
              </div>
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4">
                <div className="text-xs text-slate-500 dark:text-slate-400">Evaluasi Akhir (30 Mnt)</div>
                <div className="font-display text-2xl font-bold tabular-nums text-slate-900 dark:text-slate-100 mt-1">
                  27 Soal
                </div>
              </div>
            </section>

            {/* Subbab & IKTP Roadmap */}
            <section className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                <div>
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-slate-100">
                    Alur Belajar per Subbab & IKTP
                  </h2>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Ikuti urutan pembelajaran mendalam: Memahami konsep → Mengaplikasi di lab & E-LKPD → Merefleksi & Evaluasi.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {SUBBAB_LIST.map((sub) => (
                  <div
                    key={sub.id}
                    className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4"
                  >
                    <div>
                      <div className="text-xs font-mono font-semibold text-sky-700 dark:text-sky-400">
                        {sub.label} {sub.id}
                      </div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                        {sub.title}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                        {sub.tpStatement}
                      </p>
                    </div>

                    <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                      {sub.iktpIds.map((id) => {
                        const mod = IKTP_MODULES.find((m) => m.id === id)!;
                        const done = progress.completedIktps.includes(id);
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => handleOpenIktp(id)}
                            className="w-full flex items-center justify-between gap-3 rounded-xl border border-slate-200 dark:border-slate-800 px-4 py-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
                          >
                            <div>
                              <div className="text-xs font-mono font-semibold text-sky-700 dark:text-sky-400">
                                {mod.codeLabel}
                              </div>
                              <div className="text-sm font-semibold text-slate-900 dark:text-slate-100 mt-0.5">
                                {mod.statement}
                              </div>
                            </div>
                            {done ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                            ) : (
                              <ArrowRight className="w-4 h-4 text-slate-400 shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Interactive Feature Pathways */}
            <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <button
                type="button"
                onClick={() => navigateTo('labs')}
                className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-2 hover:border-sky-500 transition-colors cursor-pointer"
              >
                <Compass className="w-6 h-6 text-sky-600" />
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Lab Virtual, Flowchart, Video, Game & Coding
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Eksperimen segitiga terputar, klinometer lapangan, diagram keputusan sin/cos/tan, video animasi, dan playground kode.
                </p>
              </button>

              <button
                type="button"
                onClick={() => navigateTo('elkpd')}
                className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-2 hover:border-sky-500 transition-colors cursor-pointer"
              >
                <FileText className="w-6 h-6 text-emerald-600" />
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  E-LKPD Penemuan Terbimbing
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Isi lembar kerja interaktif kelas X.5–X.8 dengan pemeriksaan otomatis dan opsi cetak PDF atau ekspor laporan.
                </p>
              </button>

              <button
                type="button"
                onClick={() => navigateTo('eval')}
                className="text-left rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-2 hover:border-sky-500 transition-colors cursor-pointer"
              >
                <ClipboardCheck className="w-6 h-6 text-amber-600" />
                <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                  Evaluasi 27 Soal HOTS (30 Menit)
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  Soal acak lintas 6 tipe asesmen dengan pembahasan lengkap, rubrik analitik uraian, dan analitik capaian per IKTP.
                </p>
              </button>
            </section>
          </div>
        )}

        {view === 'learn' && (
          <LearningModuleView
            activeIktpId={activeIktpId}
            onSelectIktp={setActiveIktpId}
            progress={progress}
            onSaveFormative={saveFormativeScore}
            onSaveReflection={saveReflection}
            onToggleComplete={toggleIktpCompleted}
            onOpenLab={handleOpenLab}
          />
        )}

        {view === 'labs' && (
          <div className="space-y-12">
            <VirtualLabs initialTab={labInitialTab} />
            <InteractiveTools
              studentName={progress.studentName}
              studentClass={progress.studentClass}
              gameBestScore={progress.gameBestScore}
              onSaveGameResult={handleSaveGameResult}
            />
          </div>
        )}

        {view === 'elkpd' && (
          <ELKPDView progress={progress} onUpdateProgress={setProgress} />
        )}

        {view === 'eval' && (
          <EvaluationView
            studentName={progress.studentName}
            studentClass={progress.studentClass}
            onSaveAttempt={handleSaveEvaluationAttempt}
          />
        )}

        {view === 'portfolio' && (
          <AnalyticsPortfolioView
            progress={progress}
            onUpdateProgress={setProgress}
            onResetProgress={resetProgress}
            onJumpToIktp={handleOpenIktp}
          />
        )}

        {view === 'guide' && <CurriculumAndGuideView />}
      </main>

      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 mt-12 no-print">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
          <div>
            <strong className="text-slate-800 dark:text-slate-200">{SCHOOL_IDENTITY.title}</strong> ·{' '}
            {SCHOOL_IDENTITY.school} · Guru: {SCHOOL_IDENTITY.teacher}
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => navigateTo('guide')}
              className="inline-flex items-center gap-1 hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Matriks & Panduan
            </button>
            <button
              type="button"
              onClick={() => navigateTo('portfolio')}
              className="hover:text-slate-900 dark:hover:text-white cursor-pointer"
            >
              Portofolio Lokal
            </button>
          </div>
        </div>
      </footer>

      <OfflineIndicator />
    </div>
  );
}
