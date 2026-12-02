import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronRight,
  Compass,
  HelpCircle,
  Layers,
  Lightbulb,
  RefreshCw,
} from 'lucide-react';
import { BAB_DATA, IKTP_MODULES, SUBBAB_LIST } from '../data/curriculum';
import { IktpId, IktpModule, StudentProgress } from '../types';

interface LearningModuleViewProps {
  activeIktpId: IktpId;
  onSelectIktp: (id: IktpId) => void;
  progress: StudentProgress;
  onSaveFormative: (id: IktpId, percent: number) => void;
  onSaveReflection: (id: IktpId, text: string) => void;
  onToggleComplete: (id: IktpId) => void;
  onOpenLab: (tab: 'triangle' | 'clinometer' | 'unit-circle') => void;
}

type StageTab = 'memahami' | 'mengaplikasi' | 'merefleksi';

const StaticConceptDiagram: React.FC<{ type: IktpModule['diagramType'] }> = ({ type }) => {
  if (type === 'triangle-naming') {
    return (
      <svg viewBox="0 0 320 180" className="w-full max-w-sm mx-auto" role="img" aria-label="Diagram penamaan sisi segitiga siku-siku">
        <polygon points="40,150 260,150 260,30" className="fill-sky-500/10 stroke-sky-600 dark:stroke-sky-400" strokeWidth="2.5" />
        <polyline points="244,150 244,134 260,134" fill="none" stroke="currentColor" className="text-slate-500" strokeWidth="2" />
        <path d="M 92 150 A 52 52 0 0 0 85 125" fill="none" stroke="#0284C7" strokeWidth="2.5" />
        <text x="98" y="138" className="fill-sky-700 dark:fill-sky-400 text-xs font-bold font-mono">θ</text>
        <text x="150" y="168" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-xs font-semibold">Samping (Adjacent)</text>
        <text x="268" y="95" className="fill-amber-700 dark:fill-amber-400 text-xs font-semibold">Depan</text>
        <text x="140" y="80" textAnchor="end" className="fill-sky-700 dark:fill-sky-400 text-xs font-semibold">Miring (Hipotenusa)</text>
      </svg>
    );
  }
  if (type === 'tangent-ratio') {
    return (
      <svg viewBox="0 0 320 180" className="w-full max-w-sm mx-auto" role="img" aria-label="Kesebangunan dua segitiga pada tangen">
        <polygon points="30,150 290,150 290,35" className="fill-sky-500/10 stroke-sky-600 dark:stroke-sky-400" strokeWidth="2" />
        <polygon points="30,150 160,150 160,92.5" className="fill-amber-500/15 stroke-amber-600 dark:stroke-amber-400" strokeWidth="2" />
        <text x="64" y="143" className="fill-sky-700 dark:fill-sky-400 text-xs font-mono font-bold">θ</text>
        <text x="168" y="125" className="fill-amber-700 dark:fill-amber-400 text-[11px] font-mono">d₁</text>
        <text x="95" y="166" className="fill-amber-700 dark:fill-amber-400 text-[11px] font-mono">s₁</text>
        <text x="295" y="95" className="fill-sky-700 dark:fill-sky-400 text-[11px] font-mono">d₂</text>
        <text x="220" y="166" className="fill-sky-700 dark:fill-sky-400 text-[11px] font-mono">s₂</text>
        <text x="160" y="22" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-xs font-mono font-semibold">tan θ = d₁/s₁ = d₂/s₂</text>
      </svg>
    );
  }
  if (type === 'tangent-clinometer') {
    return (
      <svg viewBox="0 0 320 180" className="w-full max-w-sm mx-auto" role="img" aria-label="Ilustrasi sudut elevasi dan tinggi mata pengamat">
        <line x1="20" y1="158" x2="300" y2="158" stroke="#059669" strokeWidth="2" />
        <line x1="50" y1="120" x2="250" y2="120" stroke="#64748B" strokeDasharray="4 4" strokeWidth="1.5" />
        <line x1="50" y1="120" x2="50" y2="158" stroke="currentColor" className="text-slate-700 dark:text-slate-300" strokeWidth="3" />
        <line x1="250" y1="30" x2="250" y2="158" stroke="currentColor" className="text-slate-700 dark:text-slate-300" strokeWidth="4" />
        <line x1="250" y1="30" x2="250" y2="120" stroke="#D97706" strokeWidth="4" />
        <line x1="50" y1="120" x2="250" y2="30" stroke="#0284C7" strokeDasharray="5 3" strokeWidth="2.5" />
        <text x="92" y="114" className="fill-sky-700 dark:fill-sky-400 text-[11px] font-mono font-bold">Elevasi θ</text>
        <text x="258" y="80" className="fill-amber-700 dark:fill-amber-400 text-[11px] font-mono">d·tan θ</text>
        <text x="258" y="142" className="fill-slate-600 dark:fill-slate-400 text-[10px] font-mono">Tinggi mata</text>
      </svg>
    );
  }
  if (type === 'sin-cos-ratio') {
    return (
      <svg viewBox="0 0 320 180" className="w-full max-w-sm mx-auto" role="img" aria-label="Diagram sinus dan cosinus pada tangga bersandar">
        <line x1="30" y1="150" x2="270" y2="150" stroke="currentColor" className="text-slate-400" strokeWidth="2" />
        <line x1="230" y1="25" x2="230" y2="150" stroke="currentColor" className="text-slate-400" strokeWidth="3" />
        <line x1="90" y1="150" x2="230" y2="35" stroke="#0284C7" strokeWidth="4.5" />
        <line x1="90" y1="150" x2="230" y2="150" stroke="#059669" strokeWidth="3.5" />
        <line x1="230" y1="35" x2="230" y2="150" stroke="#D97706" strokeWidth="3.5" />
        <text x="145" y="85" textAnchor="end" className="fill-sky-700 dark:fill-sky-400 text-xs font-mono font-bold">Miring (L)</text>
        <text x="236" y="95" className="fill-amber-700 dark:fill-amber-400 text-xs font-mono">L·sin θ</text>
        <text x="160" y="168" textAnchor="middle" className="fill-emerald-700 dark:fill-emerald-400 text-xs font-mono">L·cos θ</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 320 180" className="w-full max-w-sm mx-auto" role="img" aria-label="Segitiga pembangun sudut istimewa 30, 45, dan 60 derajat">
      <polygon points="25,145 125,145 125,45" className="fill-sky-500/10 stroke-sky-600 dark:stroke-sky-400" strokeWidth="2" />
      <text x="75" y="162" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-xs font-mono">1</text>
      <text x="132" y="100" className="fill-slate-700 dark:fill-slate-300 text-xs font-mono">1</text>
      <text x="66" y="88" className="fill-sky-700 dark:fill-sky-400 text-xs font-mono font-bold">√2</text>
      <text x="48" y="138" className="fill-amber-700 dark:fill-amber-400 text-[11px] font-mono">45°</text>

      <polygon points="185,145 275,145 275,30" className="fill-emerald-500/10 stroke-emerald-600 dark:stroke-emerald-400" strokeWidth="2" />
      <text x="230" y="162" textAnchor="middle" className="fill-slate-700 dark:fill-slate-300 text-xs font-mono">1</text>
      <text x="282" y="92" className="fill-slate-700 dark:fill-slate-300 text-xs font-mono">√3</text>
      <text x="218" y="82" className="fill-emerald-700 dark:fill-emerald-400 text-xs font-mono font-bold">2</text>
      <text x="206" y="138" className="fill-amber-700 dark:fill-amber-400 text-[11px] font-mono">60°</text>
      <text x="255" y="58" className="fill-amber-700 dark:fill-amber-400 text-[11px] font-mono">30°</text>
    </svg>
  );
};

export const LearningModuleView: React.FC<LearningModuleViewProps> = ({
  activeIktpId,
  onSelectIktp,
  progress,
  onSaveFormative,
  onSaveReflection,
  onToggleComplete,
  onOpenLab,
}) => {
  const activeModule = IKTP_MODULES.find((m) => m.id === activeIktpId) ?? IKTP_MODULES[0];
  const activeSubbab = SUBBAB_LIST.find((s) => s.id === activeModule.subbabId) ?? SUBBAB_LIST[0];

  const [stageTab, setStageTab] = useState<StageTab>('memahami');
  const [formativeIdx, setFormativeIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [reflectionDraft, setReflectionDraft] = useState(
    progress.reflections[activeIktpId] ?? ''
  );
  const [reflectionSaved, setReflectionSaved] = useState(false);

  // Sync reflection draft when module switches
  const handleSwitchModule = (id: IktpId) => {
    onSelectIktp(id);
    setStageTab('memahami');
    setFormativeIdx(0);
    setSelectedOption(null);
    setCheckedItems({});
    setReflectionDraft(progress.reflections[id] ?? '');
    setReflectionSaved(false);
  };

  const currentFormative = activeModule.formativeItems[formativeIdx];
  const isCompleted = progress.completedIktps.includes(activeModule.id);
  const bestFormative = progress.formativeScores[activeModule.id];

  const handleAnswerFormative = (idx: number) => {
    setSelectedOption(idx);
    const updated = {
      ...checkedItems,
      [currentFormative.id]: idx === currentFormative.correctIndex,
    };
    setCheckedItems(updated);

    // Compute adaptive formative percentage across answered items
    const totalItems = activeModule.formativeItems.length;
    const correctCount = activeModule.formativeItems.filter((item) => updated[item.id]).length;
    const percent = Math.round((correctCount / totalItems) * 100);
    onSaveFormative(activeModule.id, percent);
  };

  const handleSaveReflectionClick = () => {
    onSaveReflection(activeModule.id, reflectionDraft);
    setReflectionSaved(true);
    setTimeout(() => setReflectionSaved(false), 2500);
  };

  const labForModule =
    activeModule.id === '1.1.3'
      ? 'clinometer'
      : activeModule.id === '1.2.2'
      ? 'unit-circle'
      : 'triangle';

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
      {/* Left Navigation Sidebar: Exact Bab -> Subbab -> IKTP Hierarchy */}
      <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div>
            <div className="text-xs font-semibold text-sky-700 dark:text-sky-400">
              {BAB_DATA.codeLabel}
            </div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              {BAB_DATA.title}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 leading-relaxed">
              {BAB_DATA.cpStatement}
            </p>
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-4">
            {SUBBAB_LIST.map((sub) => (
              <div key={sub.id} className="space-y-2">
                <div>
                  <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {sub.label} {sub.id}
                  </div>
                  <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
                    {sub.title}
                  </div>
                </div>

                <div className="space-y-1.5">
                  {sub.iktpIds.map((id) => {
                    const mod = IKTP_MODULES.find((m) => m.id === id)!;
                    const active = id === activeModule.id;
                    const done = progress.completedIktps.includes(id);
                    const fScore = progress.formativeScores[id];
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => handleSwitchModule(id)}
                        className={`w-full text-left rounded-xl border px-3.5 py-2.5 transition-colors cursor-pointer ${
                          active
                            ? 'border-sky-600 bg-sky-50/80 dark:bg-sky-950/50 text-slate-900 dark:text-white'
                            : 'border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-mono font-semibold text-sky-700 dark:text-sky-400">
                            {mod.codeLabel}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[11px] font-medium">
                            {typeof fScore === 'number' && (
                              <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                                {fScore}%
                              </span>
                            )}
                            {done && (
                              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-label="Selesai" />
                            )}
                          </span>
                        </div>
                        <div className="text-xs font-medium mt-1 line-clamp-2">{mod.title}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </aside>

      {/* Main Unit Content */}
      <div className="lg:col-span-8 space-y-6">
        {/* Unit Header */}
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs text-slate-500 dark:text-slate-400 flex flex-wrap items-center gap-1.5">
              <span>{activeSubbab.label} {activeSubbab.id}</span>
              <span aria-hidden="true">·</span>
              <span className="font-semibold text-sky-700 dark:text-sky-400">{activeModule.codeLabel}</span>
            </div>

            <button
              type="button"
              onClick={() => onToggleComplete(activeModule.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer ${
                isCompleted
                  ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-700 dark:text-emerald-300'
                  : 'border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
              {isCompleted ? 'Ditandai Tuntas' : 'Tandai Tuntas'}
            </button>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
            {activeModule.title}
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            <strong>Tujuan Pembelajaran (IKTP):</strong> {activeModule.statement}.
          </p>

          {/* Deep Learning 3M Segmented Navigation */}
          <div className="flex flex-wrap gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
            {(
              [
                { id: 'memahami', label: '1. Memahami Konsep', icon: BookOpen },
                { id: 'mengaplikasi', label: '2. Mengaplikasi & Latihan', icon: Layers },
                { id: 'merefleksi', label: '3. Merefleksi & Tindak Lanjut', icon: Compass },
              ] as const
            ).map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setStageTab(tab.id)}
                  className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    stageTab === tab.id
                      ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-400 shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stage 1: MEMAHAMI */}
        {stageTab === 'memahami' && (
          <div className="space-y-6">
            {/* Apersepsi & Pertanyaan Pemantik */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-700 dark:text-amber-400">
                <Lightbulb className="w-4 h-4" aria-hidden="true" />
                Apersepsi & Pertanyaan Pemantik
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                {activeModule.apersepsi.hookQuestion}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                {activeModule.apersepsi.scenario}
              </p>

              <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
                  Pengetahuan Prasyarat:
                </div>
                <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-400">
                  {activeModule.prerequisites.map((p, idx) => (
                    <li key={idx}>{p}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Penjelasan Konsep + Diagram */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                  Penjelasan Konsep Inti
                </h3>
                <button
                  type="button"
                  onClick={() => onOpenLab(labForModule)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
                >
                  Coba di Laboratorium Virtual
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>

              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 p-4">
                <StaticConceptDiagram type={activeModule.diagramType} />
              </div>

              <div className="space-y-4">
                {activeModule.concepts.map((c, idx) => (
                  <div key={idx} className="space-y-1.5 pb-4 border-b border-slate-100 dark:border-slate-800 last:border-b-0 last:pb-0">
                    <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">{c.title}</h4>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">{c.body}</p>
                    {c.formula && (
                      <div className="mt-2 rounded-lg bg-slate-100 dark:bg-slate-800 px-3.5 py-2 font-mono text-xs font-semibold text-sky-800 dark:text-sky-300">
                        {c.formula}
                      </div>
                    )}
                    {c.note && (
                      <p className="text-xs text-slate-500 dark:text-slate-400 italic pt-1">{c.note}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Miskonsepsi Umum */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-rose-700 dark:text-rose-400">
                <AlertTriangle className="w-4 h-4" aria-hidden="true" />
                Miskonsepsi Umum yang Harus Dihindari
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeModule.misconceptions.map((m, idx) => (
                  <div key={idx} className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-2 bg-slate-50/70 dark:bg-slate-800/40">
                    <div className="text-xs font-semibold text-rose-700 dark:text-rose-400">
                      Anggapan Keliru:
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300">{m.myth}</p>
                    <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 pt-1">
                      Fakta Konsep:
                    </div>
                    <p className="text-xs text-slate-700 dark:text-slate-300">{m.truth}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setStageTab('mengaplikasi')}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-sky-700 transition-colors cursor-pointer"
              >
                Lanjut ke Contoh & Mengaplikasi
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Stage 2: MENGAPLIKASI */}
        {stageTab === 'mengaplikasi' && (
          <div className="space-y-6">
            {/* Contoh Konkret */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Contoh Konkret & Langkah Terbimbing
              </h3>
              {activeModule.examples.map((ex, idx) => (
                <div key={idx} className="space-y-3 pb-4 border-b border-slate-100 dark:border-slate-800 last:border-b-0 last:pb-0">
                  <div className="text-sm font-bold text-sky-700 dark:text-sky-400">{ex.title}</div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{ex.context}</p>
                  <ol className="space-y-2 rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 text-xs text-slate-700 dark:text-slate-300 list-none">
                    {ex.steps.map((step, sIdx) => (
                      <li key={sIdx} className="leading-relaxed">{step}</li>
                    ))}
                  </ol>
                  <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                    Kesimpulan: {ex.conclusion}
                  </div>
                </div>
              ))}
            </div>

            {/* Aktivitas Memahami & Mengaplikasi + Penerapan Kontekstual */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Aktivitas Belajar Aktif (4C & Numerasi)
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
                  <div className="text-xs font-bold text-sky-700 dark:text-sky-400">Aktivitas Memahami</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeModule.learningExperiences.memahami}
                  </p>
                </div>
                <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 space-y-1.5">
                  <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">Aktivitas Mengaplikasi</div>
                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {activeModule.learningExperiences.mengaplikasi}
                  </p>
                </div>
              </div>
              <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                <strong>Penerapan Kontekstual Nyata:</strong> {activeModule.contextualApplication}
              </div>
            </div>

            {/* Latihan Formatif Adaptif */}
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                    Latihan Formatif Adaptif ({formativeIdx + 1} / {activeModule.formativeItems.length})
                  </h3>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    Level {currentFormative.cognitive} · Tingkat {currentFormative.difficulty}
                    {typeof bestFormative === 'number' && ` · Skor terbaik: ${bestFormative}%`}
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  {activeModule.formativeItems.map((item, i) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setFormativeIdx(i);
                        setSelectedOption(null);
                      }}
                      className={`w-8 h-8 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                        i === formativeIdx
                          ? 'border-sky-600 bg-sky-600 text-white'
                          : checkedItems[item.id] === true
                          ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300'
                          : checkedItems[item.id] === false
                          ? 'border-rose-400 bg-rose-50 dark:bg-rose-950 text-rose-700 dark:text-rose-300'
                          : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {i + 1}
                    </button>
                  ))}
                </div>
              </div>

              <p className="text-sm font-medium text-slate-900 dark:text-slate-100 leading-relaxed">
                {currentFormative.question}
              </p>

              <div className="space-y-2">
                {currentFormative.options.map((opt, idx) => {
                  const answered = selectedOption !== null;
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentFormative.correctIndex;
                  let styleClass =
                    'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200';
                  if (answered) {
                    if (isCorrect) {
                      styleClass =
                        'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 font-semibold';
                    } else if (isSelected && !isCorrect) {
                      styleClass =
                        'border-rose-500 bg-rose-50 dark:bg-rose-950/60 text-rose-900 dark:text-rose-200';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleAnswerFormative(idx)}
                      className={`w-full text-left rounded-xl border px-4 py-3 text-sm transition-colors cursor-pointer ${styleClass}`}
                    >
                      <span className="font-mono font-bold mr-2.5">{String.fromCharCode(65 + idx)}.</span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div
                  className={`rounded-xl border p-4 text-xs leading-relaxed ${
                    selectedOption === currentFormative.correctIndex
                      ? 'border-emerald-300 dark:border-emerald-800 bg-emerald-50/80 dark:bg-emerald-950/40 text-emerald-900 dark:text-emerald-200'
                      : 'border-rose-300 dark:border-rose-800 bg-rose-50/80 dark:bg-rose-950/40 text-rose-900 dark:text-rose-200'
                  }`}
                >
                  <div className="font-bold mb-1">
                    {selectedOption === currentFormative.correctIndex ? '✓ Jawaban Benar' : '✕ Belum Tepat'}
                  </div>
                  <p>
                    {selectedOption === currentFormative.correctIndex
                      ? currentFormative.explanationCorrect
                      : currentFormative.explanationWrong}
                  </p>

                  {/* Adaptive routing prompt */}
                  {selectedOption !== currentFormative.correctIndex && formativeIdx > 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setFormativeIdx(0);
                        setSelectedOption(null);
                      }}
                      className="mt-2 inline-flex items-center gap-1 font-semibold underline cursor-pointer"
                    >
                      <RefreshCw className="w-3 h-3" />
                      Kembali ke soal fondasi untuk penguatan
                    </button>
                  )}
                </div>
              )}

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  disabled={formativeIdx === 0}
                  onClick={() => {
                    setFormativeIdx((i) => Math.max(0, i - 1));
                    setSelectedOption(null);
                  }}
                  className="px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 text-xs font-semibold disabled:opacity-40 cursor-pointer"
                >
                  Soal Sebelumnya
                </button>
                {formativeIdx < activeModule.formativeItems.length - 1 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setFormativeIdx((i) => i + 1);
                      setSelectedOption(null);
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-sky-600 text-white text-xs font-semibold hover:bg-sky-700 cursor-pointer"
                  >
                    Soal Berikutnya (Naik Level)
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setStageTab('merefleksi')}
                    className="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer"
                  >
                    Lanjut ke Refleksi & Rangkuman
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Stage 3: MEREFLEKSI */}
        {stageTab === 'merefleksi' && (
          <div className="space-y-6">
            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-sky-700 dark:text-sky-400">
                <HelpCircle className="w-4 h-4" aria-hidden="true" />
                Refleksi Belajar Murid (Disimpan ke Portofolio Lokal)
              </div>
              <p className="text-sm text-slate-700 dark:text-slate-300">
                {activeModule.learningExperiences.merefleksiPrompt}
              </p>
              <textarea
                rows={4}
                value={reflectionDraft}
                onChange={(e) => setReflectionDraft(e.target.value)}
                placeholder="Tuliskan pemahaman, strategi penyelesaian, atau hal yang masih perlu diperdalam..."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm text-slate-900 dark:text-slate-100 focus:border-sky-600 focus:outline-none"
              />
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs text-emerald-700 dark:text-emerald-400 font-medium">
                  {reflectionSaved ? '✓ Refleksi tersimpan pada perangkat ini.' : ''}
                </span>
                <button
                  type="button"
                  onClick={handleSaveReflectionClick}
                  className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition-colors cursor-pointer"
                >
                  Simpan Refleksi
                </button>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Rangkuman & Tindak Lanjut ({activeModule.codeLabel})
              </h3>
              <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-700 dark:text-slate-300">
                {activeModule.summary.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-slate-200 dark:border-slate-800">
                <div className="rounded-xl border border-amber-200 dark:border-amber-900/60 bg-amber-50/70 dark:bg-amber-950/30 p-4 space-y-1">
                  <div className="text-xs font-bold text-amber-800 dark:text-amber-300">
                    Jalur Remedial (Jika Skor Formatif &lt; 70%)
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {activeModule.followUp.remedial}
                  </p>
                </div>
                <div className="rounded-xl border border-emerald-200 dark:border-emerald-900/60 bg-emerald-50/70 dark:bg-emerald-950/30 p-4 space-y-1">
                  <div className="text-xs font-bold text-emerald-800 dark:text-emerald-300">
                    Jalur Pengayaan (Jika Skor Formatif ≥ 85%)
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    {activeModule.followUp.enrichment}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
