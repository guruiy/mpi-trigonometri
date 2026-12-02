import React from 'react';
import { BookCheck, CheckSquare, FileWarning, Globe, Layers } from 'lucide-react';
import {
  BAB_DATA,
  IKTP_MODULES,
  SCHOOL_IDENTITY,
  SOURCE_POLICY_STATUS,
} from '../data/curriculum';

export const CurriculumAndGuideView: React.FC = () => {
  return (
    <section aria-labelledby="guide-heading" className="space-y-6">
      {/* Source Accuracy & Transparency */}
      <div className="rounded-2xl border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-6 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-amber-900 dark:text-amber-300">
          <FileWarning className="w-4 h-4 shrink-0" />
          Status Sumber Materi & Akurasi Kurikulum
        </div>
        <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed">
          <strong>Status Lampiran:</strong> {SOURCE_POLICY_STATUS.attachedSourceStatus}{' '}
          {SOURCE_POLICY_STATUS.standardReferenceNote}
        </p>
        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
          <strong>Tindak Lanjut Guru ({SCHOOL_IDENTITY.teacher}):</strong>{' '}
          {SOURCE_POLICY_STATUS.teacherActionRequired}
        </p>
      </div>

      {/* Traceability Matrix */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div>
          <div className="flex items-center gap-2 text-sm font-bold text-sky-700 dark:text-sky-400">
            <BookCheck className="w-4 h-4" />
            Matriks Keterlacakan Instruksional (CP → TP → IKTP → Aktivitas → Asesmen)
          </div>
          <h2 id="guide-heading" className="text-xl font-bold text-slate-900 dark:text-slate-100 mt-1">
            {BAB_DATA.codeLabel}: {BAB_DATA.title}
          </h2>
        </div>

        <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
          <table className="w-full text-left text-xs border-collapse min-w-[960px]">
            <thead className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
              <tr>
                <th className="p-3 border-b border-slate-200 dark:border-slate-700">TP / IKTP</th>
                <th className="p-3 border-b border-slate-200 dark:border-slate-700">Prasyarat & Materi Inti</th>
                <th className="p-3 border-b border-slate-200 dark:border-slate-700">Pengalaman 3M (Memahami, Mengaplikasi, Merefleksi)</th>
                <th className="p-3 border-b border-slate-200 dark:border-slate-700">Asesmen & Label Soal</th>
                <th className="p-3 border-b border-slate-200 dark:border-slate-700">Kriteria, Remedial & Pengayaan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 dark:divide-slate-800 align-top">
              {IKTP_MODULES.map((m) => {
                const t = m.traceability;
                return (
                  <tr key={m.id} className="hover:bg-slate-50/70 dark:hover:bg-slate-800/30">
                    <td className="p-3 space-y-1">
                      <div className="font-mono font-bold text-sky-700 dark:text-sky-400">{m.codeLabel}</div>
                      <div className="font-semibold text-slate-900 dark:text-slate-100">{t.iktpStatement}</div>
                      <div className="text-[11px] text-slate-500">{t.tpParent}</div>
                    </td>
                    <td className="p-3 space-y-1.5 text-slate-700 dark:text-slate-300">
                      <div><strong>Prasyarat:</strong> {t.prerequisites}</div>
                      <div><strong>Materi:</strong> {t.coreMaterial}</div>
                      <div><strong>Konteks:</strong> {t.exampleContext}</div>
                    </td>
                    <td className="p-3 space-y-1.5 text-slate-700 dark:text-slate-300">
                      <div><strong>Memahami:</strong> {t.activityMemahami}</div>
                      <div><strong>Mengaplikasi:</strong> {t.activityMengaplikasi}</div>
                      <div><strong>Merefleksi:</strong> {t.activityMerefleksi}</div>
                    </td>
                    <td className="p-3 space-y-1 text-slate-700 dark:text-slate-300 font-mono">
                      <div className="font-sans">{t.assessmentForm}</div>
                      <div className="text-sky-700 dark:text-sky-400 font-semibold">
                        Soal: {t.linkedQuestionIds.join(', ')}
                      </div>
                    </td>
                    <td className="p-3 space-y-1.5 text-slate-700 dark:text-slate-300">
                      <div><strong>Kriteria:</strong> {t.successCriteria}</div>
                      <div><strong>Remedial:</strong> {t.remedialPlan}</div>
                      <div><strong>Pengayaan:</strong> {t.enrichmentPlan}</div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Multi-Platform Portability & Static Hosting Architecture */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
            <Globe className="w-4 h-4 text-sky-600" />
            Varian Implementasi Multi-Platform (Universal)
          </div>
          <ul className="space-y-2 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
            <li>
              <strong>Google AI Studio / Vite SPA (Aktif):</strong> Arsitektur penuh React + TypeScript + Tailwind + PWA Service Worker (`vite-plugin-pwa`). Cocok untuk build statis ke GitHub Pages.
            </li>
            <li>
              <strong>Gemini Canvas / ChatGPT Canvas:</strong> Dapat diekspor sebagai bundel single-file React/JSX atau HTML+Tailwind CDN tanpa `localStorage` lintas domain; fitur PWA Service Worker tidak berjalan di sandbox iframe Canvas sehingga fallback ke penyimpanan sesi memori.
            </li>
            <li>
              <strong>Canva Code:</strong> Mendukung komponen interaktif HTML/React tunggal untuk simulasi dan kuis, tetapi membatasi multi-file routing dan Service Worker offline; E-LKPD cetak menggunakan ekspor teks/salin manual.
            </li>
            <li>
              <strong>Catatan Keamanan & Penyimpanan:</strong> Aplikasi statis murni tanpa backend atau API key; seluruh skor, refleksi, E-LKPD, dan papan peringkat tersimpan lokal di browser (`localStorage`), bukan sinkronisasi antar-perangkat terpusat.
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900 dark:text-slate-100">
            <Layers className="w-4 h-4 text-sky-600" />
            Panduan Publikasi Statis (GitHub Pages) & Checklist Kualitas
          </div>
          <div className="rounded-xl bg-slate-950 text-slate-100 p-3.5 font-mono text-[11px] space-y-1">
            <div># Workflow otomatis tersedia di .github/workflows/deploy.yml</div>
            <div># Di GitHub: Settings → Pages → Source: GitHub Actions</div>
            <div>VITE_BASE_PATH=/nama-repo npm run build</div>
          </div>
          <div className="text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 pt-1">
            <CheckSquare className="w-4 h-4 text-emerald-600" />
            Checklist Penerimaan & Keterbatasan Uji
          </div>
          <ul className="list-disc pl-5 space-y-1 text-xs text-slate-600 dark:text-slate-400">
            <li>Struktur persis 1 Bab/CP, 2 Subbab/TP, 5 IKTP dengan keterlacakan 27 soal (skor total = 100).</li>
            <li>Timer 30 menit, acak soal, mode terang/gelap, aksesibilitas teks/disleksia, dan penyimpanan `localStorage` aktif.</li>
            <li>PWA offline siap dipasang via `vite-plugin-pwa`; logo eksternal memiliki fallback SVG bila offline.</li>
            <li>Belum diuji di perangkat fisik iOS Safari standalone maupun dengan dokumen PDF Buku Siswa asli karena belum dilampirkan.</li>
          </ul>
        </div>
      </div>
    </section>
  );
};
