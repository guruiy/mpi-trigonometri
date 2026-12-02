import React, { useState } from 'react';
import { CheckCircle2, Download, FileText, Printer } from 'lucide-react';
import { SCHOOL_IDENTITY } from '../data/curriculum';
import { StudentProgress } from '../types';

interface ELKPDViewProps {
  progress: StudentProgress;
  onUpdateProgress: React.Dispatch<React.SetStateAction<StudentProgress>>;
}

export const ELKPDView: React.FC<ELKPDViewProps> = ({ progress, onUpdateProgress }) => {
  const [feedbackMsg, setFeedbackMsg] = useState<string | null>(null);
  const { elkpdData } = progress;

  const updateElkpd = (field: keyof StudentProgress['elkpdData'], value: string) => {
    onUpdateProgress((prev) => ({
      ...prev,
      elkpdData: {
        ...prev.elkpdData,
        [field]: value,
      },
    }));
  };

  // Auto calculation check for Activity 2
  const angleNum = parseFloat(elkpdData.activity2Angle) || 0;
  const distNum = parseFloat(elkpdData.activity2Distance) || 0;
  const eyeNum = parseFloat(elkpdData.activity2EyeHeight) || 0;
  const expectedTowerHeight = +(distNum * Math.tan((angleNum * Math.PI) / 180) + eyeNum).toFixed(2);

  const checkAllActivities = () => {
    const a1Front = elkpdData.activity1SideFront.trim().toUpperCase() === 'QR';
    const a1Adj = elkpdData.activity1SideAdjacent.trim().toUpperCase() === 'PQ';
    const a1Hyp = elkpdData.activity1SideHypotenuse.trim().toUpperCase() === 'PR';

    const userAct2 = parseFloat(elkpdData.activity2Result.replace(',', '.'));
    const a2Ok = !Number.isNaN(userAct2) && Math.abs(userAct2 - expectedTowerHeight) <= 0.35;

    const userAct3 = parseFloat(elkpdData.activity3LadderResult.replace(',', '.'));
    // 8 * sin(60°) ≈ 6.93 m
    const a3Ok = !Number.isNaN(userAct3) && Math.abs(userAct3 - 6.93) <= 0.25;

    const parts: string[] = [];
    parts.push(
      a1Front && a1Adj && a1Hyp
        ? 'Aktivitas 1 (IKTP 1.1.1): Tepat!'
        : 'Aktivitas 1: Periksa kembali sisi segitiga PQR (siku-siku di Q, sudut P).'
    );
    parts.push(
      a2Ok
        ? `Aktivitas 2 (IKTP 1.1.2–1.1.3): Tepat! (≈ ${expectedTowerHeight} m)`
        : `Aktivitas 2: Seharusnya ${distNum} × tan(${angleNum}°) + ${eyeNum} ≈ ${expectedTowerHeight} m.`
    );
    parts.push(
      a3Ok
        ? 'Aktivitas 3 (IKTP 1.2.1–1.2.2): Tepat! (8 × sin 60° = 4√3 ≈ 6,93 m)'
        : 'Aktivitas 3: Gunakan 8 × sin 60° = 8 × ½√3 ≈ 6,93 m.'
    );
    setFeedbackMsg(parts.join(' | '));
  };

  const handleDownloadMarkdown = () => {
    const content = `# E-LKPD TRIGONOMETRI KELAS X — ${SCHOOL_IDENTITY.school}
Nama Siswa : ${progress.studentName || '-'}
Kelas      : ${progress.studentClass}
Guru       : ${SCHOOL_IDENTITY.teacher}

## Aktivitas 1 (IKTP 1.1.1): Penamaan Sisi Segitiga PQR (Siku-Siku di Q, Sudut P)
- Sisi Depan: ${elkpdData.activity1SideFront}
- Sisi Samping: ${elkpdData.activity1SideAdjacent}
- Sisi Miring: ${elkpdData.activity1SideHypotenuse}
- Catatan: ${elkpdData.activity1Notes}

## Aktivitas 2 (IKTP 1.1.2 & 1.1.3): Klinometer Lapangan
- Jarak Mendatar: ${elkpdData.activity2Distance} m
- Sudut Elevasi: ${elkpdData.activity2Angle}°
- Tinggi Mata: ${elkpdData.activity2EyeHeight} m
- Hasil Hitung Siswa: ${elkpdData.activity2Result} m (Referensi: ${expectedTowerHeight} m)

## Aktivitas 3 (IKTP 1.2.1 & 1.2.2): Tangga 8 m Bersudut 60°
- Tinggi Dicapai: ${elkpdData.activity3LadderResult} m
- Kesimpulan Siswa: ${elkpdData.activity3Conclusion}
`;
    const blob = new Blob([content], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ELKPD-Trigonometri-${progress.studentClass}-${(progress.studentName || 'Siswa').replace(/\s+/g, '_')}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section aria-labelledby="elkpd-heading" className="max-w-4xl mx-auto space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
          <div>
            <div className="text-xs font-mono font-semibold text-sky-700 dark:text-sky-400">
              E-LKPD INTERAKTIF · {SCHOOL_IDENTITY.school.toUpperCase()}
            </div>
            <h2 id="elkpd-heading" className="text-2xl font-bold text-slate-900 dark:text-slate-100 mt-0.5">
              Lembar Kerja Penemuan Terbimbing Trigonometri
            </h2>
          </div>

          <div className="flex flex-wrap gap-2 no-print">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              Cetak / PDF
            </button>
            <button
              type="button"
              onClick={handleDownloadMarkdown}
              className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              Unduh Hasil (.md)
            </button>
          </div>
        </div>

        {/* Identitas Siswa */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="elkpd-name" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Nama Lengkap Siswa
            </label>
            <input
              id="elkpd-name"
              type="text"
              value={progress.studentName}
              onChange={(e) => onUpdateProgress((p) => ({ ...p, studentName: e.target.value }))}
              placeholder="Contoh: Nadia Putri"
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3.5 py-2 text-sm"
            />
          </div>
          <div>
            <label htmlFor="elkpd-class" className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Kelas
            </label>
            <select
              id="elkpd-class"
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

      {/* Aktivitas 1 */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-sky-700 dark:text-sky-400">
          <FileText className="w-4 h-4" />
          AKTIVITAS 1 · IKTP 1.1.1 (PENAMAAN SISI SEGITIGA SIKU-SIKU)
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          Diketahui segitiga PQR siku-siku di <strong>Q</strong> dengan sudut referensi adalah <strong>∠P</strong>. Tuliskan nama ruas garisnya (ketik <code>PQ</code>, <code>QR</code>, atau <code>PR</code>):
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="a1-front" className="block text-xs font-semibold mb-1">Sisi Depan ∠P</label>
            <input
              id="a1-front"
              type="text"
              value={elkpdData.activity1SideFront}
              onChange={(e) => updateElkpd('activity1SideFront', e.target.value)}
              placeholder="Contoh: QR"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 font-mono text-sm"
            />
          </div>
          <div>
            <label htmlFor="a1-adj" className="block text-xs font-semibold mb-1">Sisi Samping ∠P</label>
            <input
              id="a1-adj"
              type="text"
              value={elkpdData.activity1SideAdjacent}
              onChange={(e) => updateElkpd('activity1SideAdjacent', e.target.value)}
              placeholder="Contoh: PQ"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 font-mono text-sm"
            />
          </div>
          <div>
            <label htmlFor="a1-hyp" className="block text-xs font-semibold mb-1">Sisi Miring (Hipotenusa)</label>
            <input
              id="a1-hyp"
              type="text"
              value={elkpdData.activity1SideHypotenuse}
              onChange={(e) => updateElkpd('activity1SideHypotenuse', e.target.value)}
              placeholder="Contoh: PR"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 font-mono text-sm"
            />
          </div>
        </div>
        <div>
          <label htmlFor="a1-notes" className="block text-xs font-semibold mb-1">
            Penjelasan singkat mengapa sisi tersebut dipilih:
          </label>
          <textarea
            id="a1-notes"
            rows={2}
            value={elkpdData.activity1Notes}
            onChange={(e) => updateElkpd('activity1Notes', e.target.value)}
            placeholder="Jelaskan posisi sudut 90° dan sudut referensi ∠P..."
            className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3 text-sm"
          />
        </div>
      </div>

      {/* Aktivitas 2 */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="text-xs font-mono font-bold text-sky-700 dark:text-sky-400">
          AKTIVITAS 2 · IKTP 1.1.2 & 1.1.3 (INVESTIGASI KLINOMETER)
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          Masukkan hasil pengukuran jarak mendatar, sudut elevasi, dan tinggi mata pengamat, lalu hitung perkiraan tinggi total objek!
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <label htmlFor="a2-dist" className="block text-xs font-semibold mb-1">Jarak d (m)</label>
            <input
              id="a2-dist"
              type="number"
              value={elkpdData.activity2Distance}
              onChange={(e) => updateElkpd('activity2Distance', e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 font-mono text-sm"
            />
          </div>
          <div>
            <label htmlFor="a2-ang" className="block text-xs font-semibold mb-1">Sudut Elevasi (°)</label>
            <input
              id="a2-ang"
              type="number"
              value={elkpdData.activity2Angle}
              onChange={(e) => updateElkpd('activity2Angle', e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 font-mono text-sm"
            />
          </div>
          <div>
            <label htmlFor="a2-eye" className="block text-xs font-semibold mb-1">Tinggi Mata (m)</label>
            <input
              id="a2-eye"
              type="number"
              step="0.05"
              value={elkpdData.activity2EyeHeight}
              onChange={(e) => updateElkpd('activity2EyeHeight', e.target.value)}
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 font-mono text-sm"
            />
          </div>
          <div>
            <label htmlFor="a2-res" className="block text-xs font-semibold mb-1">Hasil Hitungmu (m)</label>
            <input
              id="a2-res"
              type="text"
              value={elkpdData.activity2Result}
              onChange={(e) => updateElkpd('activity2Result', e.target.value)}
              placeholder="Misal: 12.40"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 font-mono text-sm"
            />
          </div>
        </div>
      </div>

      {/* Aktivitas 3 */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-4">
        <div className="text-xs font-mono font-bold text-sky-700 dark:text-sky-400">
          AKTIVITAS 3 · IKTP 1.2.1 & 1.2.2 (SINUS, COSINUS & SUDUT ISTIMEWA)
        </div>
        <p className="text-sm text-slate-700 dark:text-slate-300">
          Sebuah tangga sepanjang <strong>8 meter</strong> disandarkan ke tembok membentuk sudut <strong>60°</strong> terhadap tanah datar. Hitung ketinggian ujung tangga dari tanah (dalam desimal 2 angka di belakang koma, gunakan √3 ≈ 1,732) dan tuliskan kesimpulanmu:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label htmlFor="a3-res" className="block text-xs font-semibold mb-1">Tinggi Dicapai (m)</label>
            <input
              id="a3-res"
              type="text"
              value={elkpdData.activity3LadderResult}
              onChange={(e) => updateElkpd('activity3LadderResult', e.target.value)}
              placeholder="Misal: 6.93"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 font-mono text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="a3-conc" className="block text-xs font-semibold mb-1">Alasan Pemilihan Rasio & Kesimpulan</label>
            <input
              id="a3-conc"
              type="text"
              value={elkpdData.activity3Conclusion}
              onChange={(e) => updateElkpd('activity3Conclusion', e.target.value)}
              placeholder="Mengapa memakai sinus bukan tangen pada kasus tangga ini?"
              className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 no-print">
          <button
            type="button"
            onClick={checkAllActivities}
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
          >
            <CheckCircle2 className="w-4 h-4" />
            Periksa Isian E-LKPD
          </button>
          <span className="text-xs text-slate-500 dark:text-slate-400">
            Seluruh jawaban tersimpan otomatis di perangkat ini.
          </span>
        </div>

        {feedbackMsg && (
          <div className="rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50 dark:bg-sky-950/40 p-4 text-xs text-sky-900 dark:text-sky-200 leading-relaxed">
            {feedbackMsg}
          </div>
        )}
      </div>
    </section>
  );
};
