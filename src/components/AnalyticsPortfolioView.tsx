import React from 'react';
import { Award, BarChart3, RotateCcw, Trophy, User } from 'lucide-react';
import { IKTP_MODULES, SCHOOL_IDENTITY } from '../data/curriculum';
import { IktpId, StudentProgress } from '../types';

interface AnalyticsPortfolioViewProps {
  progress: StudentProgress;
  onUpdateProgress: React.Dispatch<React.SetStateAction<StudentProgress>>;
  onResetProgress: () => void;
  onJumpToIktp: (id: IktpId) => void;
}

export const AnalyticsPortfolioView: React.FC<AnalyticsPortfolioViewProps> = ({
  progress,
  onUpdateProgress,
  onResetProgress,
  onJumpToIktp,
}) => {
  const latestEval = progress.evaluationHistory[0];

  return (
    <section aria-labelledby="portfolio-heading" className="space-y-6">
      {/* Student Profile (Local Only) */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-sky-100 dark:bg-sky-950 text-sky-700 dark:text-sky-400 flex items-center justify-center shrink-0">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h2 id="portfolio-heading" className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Analitik Hasil Belajar, Portofolio & Peringkat Lokal
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Seluruh progres disimpan secara lokal di browser/perangkat ini tanpa login atau server terpusat.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onResetProgress}
            className="inline-flex items-center gap-1.5 rounded-lg border border-rose-300 dark:border-rose-800 px-3 py-1.5 text-xs font-semibold text-rose-700 dark:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/40 cursor-pointer shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset Data Perangkat
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="prof-name" className="block text-xs font-semibold mb-1">Nama Siswa</label>
            <input
              id="prof-name"
              type="text"
              value={progress.studentName}
              onChange={(e) => onUpdateProgress((p) => ({ ...p, studentName: e.target.value }))}
              placeholder="Isi nama untuk portofolio & peringkat lokal"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="prof-class" className="block text-xs font-semibold mb-1">Kelas ({SCHOOL_IDENTITY.school})</label>
            <select
              id="prof-class"
              value={progress.studentClass}
              onChange={(e) =>
                onUpdateProgress((p) => ({
                  ...p,
                  studentClass: e.target.value as StudentProgress['studentClass'],
                }))
              }
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm"
            >
              {SCHOOL_IDENTITY.classes.map((cls) => (
                <option key={cls} value={cls}>
                  Kelas {cls}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Mastery Analytics per IKTP */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
            <BarChart3 className="w-4 h-4 text-sky-600" />
            Analitik Penguasaan 5 IKTP & Rekomendasi Tindak Lanjut
          </div>

          <div className="space-y-4">
            {IKTP_MODULES.map((mod) => {
              const formativePct = progress.formativeScores[mod.id] ?? 0;
              const evalItem = latestEval?.iktpBreakdown[mod.id];
              const evalPct =
                evalItem && evalItem.max > 0 ? Math.round((evalItem.earned / evalItem.max) * 100) : null;
              const mastery = evalPct !== null ? Math.round((formativePct + evalPct) / 2) : formativePct;
              const isDone = progress.completedIktps.includes(mod.id);

              let statusText = 'Belum Diuji';
              let barColor = 'bg-slate-400';
              if (mastery >= 85) {
                statusText = 'Siap Pengayaan';
                barColor = 'bg-emerald-600';
              } else if (mastery >= 70) {
                statusText = 'Tuntas';
                barColor = 'bg-sky-600';
              } else if (mastery > 0) {
                statusText = 'Perlu Remedial';
                barColor = 'bg-amber-500';
              }

              return (
                <div key={mod.id} className="space-y-1.5 pb-3 border-b border-slate-100 dark:border-slate-800 last:border-b-0 last:pb-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => onJumpToIktp(mod.id)}
                      className="font-semibold text-slate-900 dark:text-slate-100 hover:text-sky-600 dark:hover:text-sky-400 text-left cursor-pointer"
                    >
                      {mod.codeLabel}: {mod.title}
                    </button>
                    <span className="font-mono tabular-nums font-bold text-slate-700 dark:text-slate-300">
                      {mastery}% · {isDone ? 'Selesai' : statusText}
                    </span>
                  </div>
                  <div className="w-full h-2.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div className={`h-full ${barColor} transition-all`} style={{ width: `${mastery}%` }} />
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    Formatif: {formativePct}% {evalPct !== null ? `· Evaluasi Terakhir: ${evalPct}%` : ''}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Gamification Badges & Local Leaderboard */}
        <div className="lg:col-span-5 space-y-6">
          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
              <Award className="w-4 h-4 text-amber-500" />
              Lencana Pencapaian Game
            </div>
            {progress.gameBadges.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Belum ada lencana. Selesaikan tantangan di Game Misi Surveyor untuk membuka lencana!
              </p>
            ) : (
              <ul className="space-y-2">
                {progress.gameBadges.map((b) => (
                  <li key={b} className="text-xs font-semibold text-amber-700 dark:text-amber-300 flex items-center gap-2">
                    <Trophy className="w-3.5 h-3.5" />
                    {b}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
              <Trophy className="w-4 h-4 text-sky-600" />
              Papan Peringkat Lokal (Perangkat Ini)
            </div>
            {progress.leaderboard.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Belum ada skor tercatat. Selesaikan Evaluasi Akhir atau Game Surveyor untuk mencatat peringkat lokal.
              </p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono tabular-nums">
                  <thead className="text-slate-500 dark:text-slate-400 border-b border-slate-200 dark:border-slate-800">
                    <tr>
                      <th className="py-1.5 pr-2">#</th>
                      <th className="py-1.5 pr-2">Nama</th>
                      <th className="py-1.5 pr-2">Sumber</th>
                      <th className="py-1.5 text-right">Skor</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {progress.leaderboard.map((entry, idx) => (
                      <tr key={entry.id}>
                        <td className="py-2 pr-2 font-bold">{idx + 1}</td>
                        <td className="py-2 pr-2 font-sans font-medium">
                          {entry.name} ({entry.className})
                        </td>
                        <td className="py-2 pr-2 capitalize">{entry.source}</td>
                        <td className="py-2 text-right font-bold text-sky-700 dark:text-sky-400">
                          {entry.score}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Portfolio Reflections & Evaluation History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Catatan Refleksi Murid Tersimpan
          </h3>
          {Object.keys(progress.reflections).length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Belum ada refleksi yang disimpan. Isi refleksi di tab "3. Merefleksi & Tindak Lanjut" pada setiap materi IKTP.
            </p>
          ) : (
            <div className="space-y-3">
              {IKTP_MODULES.map((m) => {
                const txt = progress.reflections[m.id];
                if (!txt) return null;
                return (
                  <div key={m.id} className="rounded-xl border border-slate-200 dark:border-slate-800 p-3 text-xs space-y-1">
                    <div className="font-mono font-bold text-sky-700 dark:text-sky-400">{m.codeLabel}</div>
                    <p className="text-slate-700 dark:text-slate-300">{txt}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
            Riwayat Percobaan Evaluasi Akhir
          </h3>
          {progress.evaluationHistory.length === 0 ? (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Belum ada riwayat evaluasi akhir.
            </p>
          ) : (
            <div className="space-y-2">
              {progress.evaluationHistory.map((ev) => (
                <div
                  key={ev.id}
                  className="flex items-center justify-between rounded-xl border border-slate-200 dark:border-slate-800 px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <div className="font-semibold text-slate-900 dark:text-slate-100">
                      {ev.studentName} ({ev.studentClass})
                    </div>
                    <div className="text-slate-500 dark:text-slate-400">
                      {ev.timestamp} · {Math.ceil(ev.durationSeconds / 60)} mnt · Benar {ev.totalCorrect}/{ev.totalQuestions}
                    </div>
                  </div>
                  <div className="font-mono tabular-nums text-base font-bold text-sky-700 dark:text-sky-400">
                    {ev.score}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
