import React, { useEffect, useRef, useState } from 'react';
import {
  Award,
  Code2,
  GitBranch,
  Pause,
  Play,
  RotateCcw,
  Terminal,
  Trophy,
  Video,
  Volume2,
  VolumeX,
} from 'lucide-react';

interface InteractiveToolsProps {
  studentName: string;
  studentClass: string;
  gameBestScore: number;
  onSaveGameResult: (score: number, badges: string[]) => void;
}

type ToolTab = 'flowchart' | 'video' | 'game' | 'coding';

interface GameChallenge {
  id: string;
  level: string;
  iktp: string;
  prompt: string;
  options: string[];
  correctIdx: number;
  reason: string;
}

const GAME_CHALLENGES: GameChallenge[] = [
  {
    id: 'G1',
    level: 'Level 1 · Orientasi Sisi',
    iktp: 'IKTP 1.1.1',
    prompt:
      'Sebuah segitiga siku-siku XYZ siku-siku di Z. Jika pengamat berdiri di sudut Y, manakah sisi samping dan sisi miringnya?',
    options: [
      'Samping: YZ, Miring: XY',
      'Samping: XZ, Miring: XY',
      'Samping: XY, Miring: YZ',
      'Samping: YZ, Miring: XZ',
    ],
    correctIdx: 0,
    reason: 'Sudut 90° berada di Z sehingga sisi di hadapannya yaitu XY adalah sisi miring, dan YZ menempel pada sudut Y sebagai sisi samping.',
  },
  {
    id: 'G2',
    level: 'Level 1 · Kesebangunan Tangen',
    iktp: 'IKTP 1.1.2',
    prompt:
      'Diketahui tan α = 0,75 pada segitiga kecil. Jika segitiga diperbesar 4 kali dengan sudut α tetap, nilai tan α menjadi...',
    options: ['3,00', '0,75', '1,50', '0,1875'],
    correctIdx: 1,
    reason: 'Pembesaran sebangun mengalikan sisi depan dan sisi samping dengan faktor yang sama sehingga perbandingan tan α tetap 0,75.',
  },
  {
    id: 'G3',
    level: 'Level 2 · Misi Klinometer',
    iktp: 'IKTP 1.1.3',
    prompt:
      'Siswa (tinggi mata 1,6 m) berdiri 10 m dari tiang bendera dan mengukur sudut elevasi 45°. Tinggi tiang bendera adalah...',
    options: ['10,0 m', '11,6 m', '8,4 m', '14,1 m'],
    correctIdx: 1,
    reason: 'h₁ = 10 × tan 45° = 10 × 1 = 10 m, ditambah tinggi mata 1,6 m = 11,6 m.',
  },
  {
    id: 'G4',
    level: 'Level 2 · Tangga Keselamatan',
    iktp: 'IKTP 1.2.1',
    prompt:
      'Tangga panjang 8 m bersudut 30° terhadap tanah. Ketinggian dinding yang dicapai ujung tangga adalah...',
    options: ['4 m', '4√3 m', '4√2 m', '8 m'],
    correctIdx: 0,
    reason: 'Tinggi adalah sisi depan sudut 30° dan panjang tangga adalah miring: 8 × sin 30° = 8 × ½ = 4 m.',
  },
  {
    id: 'G5',
    level: 'Level 3 · Duel Sudut Istimewa',
    iktp: 'IKTP 1.2.2',
    prompt:
      'Tanpa kalkulator, berapakah nilai eksak dari (tan 60°)² + (2 · sin 30°) ?',
    options: ['3', '4', '√3 + 1', '2'],
    correctIdx: 1,
    reason: '(√3)² + 2(½) = 3 + 1 = 4.',
  },
  {
    id: 'G6',
    level: 'Level 3 · Tantangan Dua Pengamat',
    iktp: 'IKTP 1.1.3 & 1.2.2',
    prompt:
      'Sudut elevasi ke puncak menara dari titik A adalah 30°, lalu setelah maju 10 m ke titik B menjadi 60°. Tinggi menara di atas garis mata adalah...',
    options: ['5 m', '5√3 m', '10 m', '10√3 m'],
    correctIdx: 1,
    reason: 'h = x√3 dan h = (x+10)/√3 ⇒ 3x = x+10 ⇒ x = 5 m, maka h = 5√3 m.',
  },
];

const VIDEO_SCENES = [
  {
    title: 'Adegan 1: Mengapa Sudut Referensi Menentukan Nama Sisi?',
    iktp: 'IKTP 1.1.1',
    durationSec: 12,
    narration:
      'Pada segitiga siku-siku, sisi miring selalu berada di hadapan sudut 90 derajat. Namun sisi depan dan sisi samping bertukar tempat bergantung sudut θ yang diamati.',
    formula: 'Miring = hadapan 90° | Depan = seberang θ | Samping = pengapit θ',
    highlight: 'naming' as const,
  },
  {
    title: 'Adegan 2: Tangen & Rahasia Kesebangunan Segitiga',
    iktp: 'IKTP 1.1.2',
    durationSec: 14,
    narration:
      'Tangen θ membandingkan sisi depan terhadap sisi samping. Bila segitiga diperbesar k kali tanpa mengubah sudut θ, faktor k saling menghapus sehingga nilai tan θ tetap konstan.',
    formula: 'tan θ = (k · Depan) / (k · Samping) = Depan / Samping',
    highlight: 'tangent' as const,
  },
  {
    title: 'Adegan 3: Aplikasi Klinometer Mengukur Tinggi Tiang',
    iktp: 'IKTP 1.1.3',
    durationSec: 15,
    narration:
      'Dengan klinometer, kita mengukur sudut elevasi θ dari garis horizontal mata. Tinggi bagian atas dihitung lewat jarak kali tan θ, lalu ditambahkan tinggi mata pengamat.',
    formula: 'Tinggi Total = (Jarak × tan θ) + Tinggi Mata Pengamat',
    highlight: 'clinometer' as const,
  },
  {
    title: 'Adegan 4: Sinus, Cosinus, dan Pola Sudut Istimewa',
    iktp: 'IKTP 1.2.1 & 1.2.2',
    durationSec: 15,
    narration:
      'Saat panjang tangga atau tali diketahui sebagai sisi miring, gunakan sinus untuk sisi depan dan cosinus untuk sisi samping. Sudut 0, 30, 45, 60, 90 derajat memiliki nilai akar eksak.',
    formula: 'sin θ = Depan / Miring | cos θ = Samping / Miring | sin 30° = 1/2',
    highlight: 'special' as const,
  },
];

const CODE_PRESETS: Record<string, { label: string; code: string }> = {
  segitiga: {
    label: 'Hitung Sin, Cos, Tan & Gambar Segitiga',
    code: `// Ubah sudut (derajat) dan panjang sisi samping (cm)
const sudutDeg = 37;
const samping = 12;

const rad = (sudutDeg * Math.PI) / 180;
const depan = samping * Math.tan(rad);
const miring = Math.hypot(samping, depan);

log("Sudut θ = " + sudutDeg + "°");
log("Sisi Depan = " + depan.toFixed(2) + " cm");
log("Sisi Samping = " + samping.toFixed(2) + " cm");
log("Sisi Miring = " + miring.toFixed(2) + " cm");
log("sin θ = " + (depan / miring).toFixed(3));
log("cos θ = " + (samping / miring).toFixed(3));
log("tan θ = " + (depan / samping).toFixed(3));

gambarSegitiga(samping, depan, sudutDeg);`,
  },
  klinometer: {
    label: 'Simulasi Klinometer Tinggi Menara',
    code: `// Simulasi pengukuran tinggi menara dengan klinometer
const jarakMeter = 18;
const sudutElevasi = 45;
const tinggiMata = 1.6;

const rad = (sudutElevasi * Math.PI) / 180;
const tinggiAtas = jarakMeter * Math.tan(rad);
const tinggiTotal = tinggiAtas + tinggiMata;

log("Jarak mendatar = " + jarakMeter + " m");
log("Sudut elevasi = " + sudutElevasi + "°");
log("h di atas mata = " + tinggiAtas.toFixed(2) + " m");
log("Tinggi total = " + tinggiTotal.toFixed(2) + " m");

gambarSegitiga(jarakMeter, tinggiAtas, sudutElevasi);`,
  },
  istimewa: {
    label: 'Tabel Sudut Istimewa Programatis',
    code: `// Cetak rasio sin, cos, tan untuk sudut istimewa
const sudutIstimewa = [0, 30, 45, 60, 90];

for (let i = 0; i < sudutIstimewa.length; i++) {
  const deg = sudutIstimewa[i];
  const r = (deg * Math.PI) / 180;
  const s = Math.sin(r).toFixed(3);
  const c = Math.cos(r).toFixed(3);
  const t = deg === 90 ? "Tak terdefinisi" : Math.tan(r).toFixed(3);
  log(deg + "° -> sin=" + s + ", cos=" + c + ", tan=" + t);
}

gambarSegitiga(10, 10 * Math.sqrt(3), 60);`,
  },
};

export const InteractiveTools: React.FC<InteractiveToolsProps> = ({
  gameBestScore,
  onSaveGameResult,
}) => {
  const [toolTab, setToolTab] = useState<ToolTab>('flowchart');

  // Flowchart state
  const [flowStep, setFlowStep] = useState<'start' | 'hasHypotenuse' | 'noHypotenuse' | 'sinResult' | 'cosResult'>('start');

  // Video player state
  const [sceneIdx, setSceneIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [ttsEnabled, setTtsEnabled] = useState(false);

  // Game state
  const [gameIdx, setGameIdx] = useState(0);
  const [gameScore, setGameScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [gamePicked, setGamePicked] = useState<number | null>(null);
  const [gameFinished, setGameFinished] = useState(false);

  // Coding playground state
  const [selectedPreset, setSelectedPreset] = useState<string>('segitiga');
  const [codeText, setCodeText] = useState<string>(CODE_PRESETS.segitiga.code);
  const [consoleLines, setConsoleLines] = useState<string[]>([]);
  const [codeError, setCodeError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Animated Video Timer
  useEffect(() => {
    if (!isPlaying || toolTab !== 'video') return;
    const currentScene = VIDEO_SCENES[sceneIdx];
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => {
        if (prev + 1 >= currentScene.durationSec) {
          if (sceneIdx < VIDEO_SCENES.length - 1) {
            setSceneIdx((s) => s + 1);
            return 0;
          } else {
            setIsPlaying(false);
            return currentScene.durationSec;
          }
        }
        return prev + 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, sceneIdx, toolTab]);

  // Optional browser Indonesian TTS for video narration
  useEffect(() => {
    if (!ttsEnabled || !isPlaying || toolTab !== 'video' || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(VIDEO_SCENES[sceneIdx].narration);
    utter.lang = 'id-ID';
    utter.rate = 1.0;
    window.speechSynthesis.speak(utter);
    return () => {
      window.speechSynthesis.cancel();
    };
  }, [sceneIdx, isPlaying, ttsEnabled, toolTab]);

  // Run playground code safely
  const runPlaygroundCode = (source: string) => {
    setCodeError(null);
    const logs: string[] = [];
    const log = (msg: unknown) => logs.push(String(msg));

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx && canvas) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }

    const gambarSegitiga = (alas: number, tinggi: number, sudutDeg: number) => {
      if (!ctx || !canvas) return;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const safeAlas = Math.max(1, Number(alas) || 1);
      const safeTinggi = Math.max(1, Number(tinggi) || 1);
      const scale = Math.min((w - 90) / safeAlas, (h - 70) / safeTinggi);
      const drawW = safeAlas * scale;
      const drawH = safeTinggi * scale;

      const x0 = (w - drawW) / 2;
      const y0 = h - 35;
      const x1 = x0 + drawW;
      const y1 = y0 - drawH;

      // Grid backdrop
      ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 25) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, h);
        ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 25) {
        ctx.beginPath();
        ctx.moveTo(0, gy);
        ctx.lineTo(w, gy);
        ctx.stroke();
      }

      // Fill triangle
      ctx.fillStyle = 'rgba(2, 132, 199, 0.14)';
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y0);
      ctx.lineTo(x1, y1);
      ctx.closePath();
      ctx.fill();

      // Draw edges
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#059669'; // Samping
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y0);
      ctx.stroke();

      ctx.strokeStyle = '#D97706'; // Depan
      ctx.beginPath();
      ctx.moveTo(x1, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();

      ctx.strokeStyle = '#0284C7'; // Miring
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();

      // Right angle mark
      ctx.strokeStyle = '#64748B';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x1 - 12, y0 - 12, 12, 12);

      // Labels
      ctx.fillStyle = '#0284C7';
      ctx.font = 'bold 12px monospace';
      ctx.fillText(`θ = ${sudutDeg}°`, x0 + 18, y0 - 8);
      ctx.fillStyle = '#059669';
      ctx.fillText(`Samping: ${safeAlas.toFixed(1)}`, x0 + drawW / 2 - 36, y0 + 18);
      ctx.fillStyle = '#D97706';
      ctx.fillText(`Depan: ${safeTinggi.toFixed(1)}`, Math.min(w - 95, x1 + 6), (y0 + y1) / 2);
    };

    try {
      // Prevent dangerous global keywords in student sandbox
      if (/\b(window|document|fetch|XMLHttpRequest|localStorage|eval|Function)\b/.test(source)) {
        throw new Error('Kode sandbox hanya mendukung perhitungan matematika dan fungsi log() / gambarSegitiga().');
      }
      const fn = new Function('log', 'gambarSegitiga', 'Math', `"use strict";\n${source}`);
      fn(log, gambarSegitiga, Math);
      setConsoleLines(logs);
    } catch (err) {
      setCodeError(err instanceof Error ? err.message : 'Terjadi kesalahan sintaks kode.');
    }
  };

  useEffect(() => {
    if (toolTab === 'coding') {
      runPlaygroundCode(codeText);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [toolTab]);

  // Game handlers
  const handleGameSelect = (idx: number) => {
    if (gamePicked !== null) return;
    setGamePicked(idx);
    const challenge = GAME_CHALLENGES[gameIdx];
    if (idx === challenge.correctIdx) {
      const gained = 15 + streak * 5;
      setGameScore((s) => s + gained);
      setStreak((st) => st + 1);
    } else {
      setStreak(0);
    }
  };

  const handleGameNext = () => {
    if (gameIdx + 1 < GAME_CHALLENGES.length) {
      setGameIdx((i) => i + 1);
      setGamePicked(null);
    } else {
      setGameFinished(true);
      const earnedBadges: string[] = [];
      if (gameScore >= 45) earnedBadges.push('Penjelajah Sudut');
      if (gameScore >= 80) earnedBadges.push('Surveyor Pagerbarang');
      if (gameScore >= 100) earnedBadges.push('Master Trigonometri X');
      onSaveGameResult(gameScore, earnedBadges);
    }
  };

  const resetGame = () => {
    setGameIdx(0);
    setGameScore(0);
    setStreak(0);
    setGamePicked(null);
    setGameFinished(false);
  };

  const currentScene = VIDEO_SCENES[sceneIdx];

  return (
    <section aria-labelledby="tools-heading" className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-4">
        <div>
          <h2 id="tools-heading" className="text-2xl font-bold text-slate-900 dark:text-slate-100">
            Wahana Interaktif: Flowchart, Video Animasi, Game & Coding
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
            Eksplorasi pengambilan keputusan rumus, animasi konsep terbimbing, misi tantangan, dan simulasi kode geometri.
          </p>
        </div>

        <div className="inline-flex flex-wrap gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
          {(
            [
              { id: 'flowchart', label: 'Flowchart Rumus', icon: GitBranch },
              { id: 'video', label: 'Video Animasi', icon: Video },
              { id: 'game', label: 'Game Surveyor', icon: Trophy },
              { id: 'coding', label: 'Coding Playground', icon: Code2 },
            ] as const
          ).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setToolTab(t.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  toolTab === t.id
                    ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-400 shadow-sm'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                {t.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. FLOWCHART INTERAKTIF */}
      {toolTab === 'flowchart' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900 dark:text-slate-100">
                Diagram Alur Keputusan: Pilih sin, cos, atau tan?
              </h3>
              <button
                type="button"
                onClick={() => setFlowStep('start')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 dark:text-sky-400 hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Ulangi Alur
              </button>
            </div>

            {flowStep === 'start' && (
              <div className="rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/40 p-5 space-y-4">
                <div className="text-xs font-mono font-bold text-sky-700 dark:text-sky-400">
                  LANGKAH 1 · CEK SISI MIRING (HIPOTENUSA)
                </div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Dalam permasalahan segitiga siku-siku yang kamu hadapi, apakah panjang <strong>sisi miring</strong> diketahui atau sedang ditanyakan?
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setFlowStep('hasHypotenuse')}
                    className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
                  >
                    Ya, sisi miring terlibat (misal panjang tangga / tali)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFlowStep('noHypotenuse')}
                    className="rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-4 py-2 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    Tidak, hanya melibatkan sisi depan & samping
                  </button>
                </div>
              </div>
            )}

            {flowStep === 'noHypotenuse' && (
              <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-5 space-y-3">
                <div className="text-xs font-mono font-bold text-amber-800 dark:text-amber-300">
                  KEPUTUSAN AKHIR · GUNAKAN TANGEN (tan θ)
                </div>
                <div className="text-lg font-bold font-mono text-slate-900 dark:text-slate-100">
                  tan θ = Sisi Depan / Sisi Samping
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  Cocok untuk masalah mengukur tinggi tiang/gedung dengan klinometer dari jarak mendatar, panjang bayangan, atau gradien tanjakan.
                </p>
              </div>
            )}

            {flowStep === 'hasHypotenuse' && (
              <div className="rounded-xl border border-sky-200 dark:border-sky-800 bg-sky-50/70 dark:bg-sky-950/40 p-5 space-y-4">
                <div className="text-xs font-mono font-bold text-sky-700 dark:text-sky-400">
                  LANGKAH 2 · CEK SISI PENYIKU TERHADAP SUDUT θ
                </div>
                <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                  Selain sisi miring, sisi penyiku mana yang diketahui atau ditanyakan terhadap sudut referensi θ?
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => setFlowStep('sinResult')}
                    className="rounded-lg bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-700 cursor-pointer"
                  >
                    Sisi Depan (di seberang θ)
                  </button>
                  <button
                    type="button"
                    onClick={() => setFlowStep('cosResult')}
                    className="rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                  >
                    Sisi Samping (menempel θ)
                  </button>
                </div>
              </div>
            )}

            {flowStep === 'sinResult' && (
              <div className="rounded-xl border border-amber-300 dark:border-amber-800 bg-amber-50/70 dark:bg-amber-950/30 p-5 space-y-3">
                <div className="text-xs font-mono font-bold text-amber-800 dark:text-amber-300">
                  KEPUTUSAN AKHIR · GUNAKAN SINUS (sin θ)
                </div>
                <div className="text-lg font-bold font-mono text-slate-900 dark:text-slate-100">
                  sin θ = Sisi Depan / Sisi Miring
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  Cocok untuk menghitung ketinggian layang-layang dari panjang benang, atau tinggi ujung tangga yang bersandar ke dinding.
                </p>
              </div>
            )}

            {flowStep === 'cosResult' && (
              <div className="rounded-xl border border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-5 space-y-3">
                <div className="text-xs font-mono font-bold text-emerald-800 dark:text-emerald-300">
                  KEPUTUSAN AKHIR · GUNAKAN COSINUS (cos θ)
                </div>
                <div className="text-lg font-bold font-mono text-slate-900 dark:text-slate-100">
                  cos θ = Sisi Samping / Sisi Miring
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  Cocok untuk mencari jarak mendatar kaki tangga ke tembok atau komponen horizontal lintasan pesawat.
                </p>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-3">
            <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">Peta Ringkas Keputusan</h4>
            <div className="space-y-2.5 text-xs font-mono">
              <div className={`rounded-lg border p-3 ${flowStep === 'sinResult' ? 'border-amber-500 bg-amber-50 dark:bg-amber-950/40' : 'border-slate-200 dark:border-slate-800'}`}>
                <strong>sin θ</strong> = Depan / Miring (De-Mi)
              </div>
              <div className={`rounded-lg border p-3 ${flowStep === 'cosResult' ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40' : 'border-slate-200 dark:border-slate-800'}`}>
                <strong>cos θ</strong> = Samping / Miring (Sa-Mi)
              </div>
              <div className={`rounded-lg border p-3 ${flowStep === 'noHypotenuse' ? 'border-sky-500 bg-sky-50 dark:bg-sky-950/40' : 'border-slate-200 dark:border-slate-800'}`}>
                <strong>tan θ</strong> = Depan / Samping (De-Sa)
              </div>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed pt-2">
              Jembatan ingatan populer: <strong>Sin-De-Mi</strong>, <strong>Cos-Sa-Mi</strong>, <strong>Tan-De-Sa</strong>. Pastikan selalu menentukan letak sudut referensi θ terlebih dahulu!
            </p>
          </div>
        </div>
      )}

      {/* 2. VIDEO PEMBELAJARAN ANIMASI INTERAKTIF */}
      {toolTab === 'video' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="text-xs font-mono font-semibold text-sky-700 dark:text-sky-400">
                {currentScene.iktp} · Adegan {sceneIdx + 1} dari {VIDEO_SCENES.length}
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 mt-0.5">
                {currentScene.title}
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setTtsEnabled((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-300 dark:border-slate-700 px-3 py-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              {ttsEnabled ? <Volume2 className="w-3.5 h-3.5 text-sky-600" /> : <VolumeX className="w-3.5 h-3.5" />}
              {ttsEnabled ? 'Suara Narasi Aktif' : 'Aktifkan Suara Narasi'}
            </button>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950 text-white p-6 space-y-5">
            {/* Animated SVG Canvas */}
            <div className="flex flex-col md:flex-row items-center gap-6">
              <div className="w-full md:w-1/2 flex justify-center">
                <svg viewBox="0 0 300 190" className="w-full max-w-xs" role="img" aria-label={currentScene.title}>
                  <rect width="300" height="190" rx="12" fill="#0F172A" stroke="#1E293B" />
                  <polygon points="45,155 245,155 245,40" fill="rgba(56,189,248,0.12)" stroke="#38BDF8" strokeWidth="2.5" />
                  <polyline points="230,155 230,140 245,140" fill="none" stroke="#94A3B8" strokeWidth="1.5" />
                  {currentScene.highlight === 'naming' && (
                    <>
                      <line x1="245" y1="155" x2="245" y2="40" stroke="#F59E0B" strokeWidth="4" />
                      <line x1="45" y1="155" x2="245" y2="155" stroke="#10B981" strokeWidth="4" />
                      <text x="85" y="145" fill="#38BDF8" fontSize="13" fontWeight="bold">θ</text>
                      <text x="252" y="100" fill="#F59E0B" fontSize="11">Depan</text>
                      <text x="145" y="172" textAnchor="middle" fill="#10B981" fontSize="11">Samping</text>
                    </>
                  )}
                  {currentScene.highlight === 'tangent' && (
                    <>
                      <polygon points="45,155 145,155 145,97.5" fill="rgba(245,158,11,0.18)" stroke="#F59E0B" strokeWidth="2" />
                      <text x="150" y="128" fill="#F59E0B" fontSize="11">d₁</text>
                      <text x="252" y="100" fill="#38BDF8" fontSize="11">d₂</text>
                    </>
                  )}
                  {currentScene.highlight === 'clinometer' && (
                    <>
                      <line x1="45" y1="155" x2="245" y2="40" stroke="#F59E0B" strokeDasharray="5 3" strokeWidth="3" />
                      <circle cx="45" cy="155" r="5" fill="#F59E0B" />
                      <text x="85" y="145" fill="#F59E0B" fontSize="11">Elevasi θ</text>
                    </>
                  )}
                  {currentScene.highlight === 'special' && (
                    <>
                      <text x="135" y="92" textAnchor="end" fill="#38BDF8" fontSize="12" fontWeight="bold">2</text>
                      <text x="145" y="172" textAnchor="middle" fill="#10B981" fontSize="12">√3</text>
                      <text x="254" y="102" fill="#F59E0B" fontSize="12">1</text>
                      <text x="82" y="145" fill="#F59E0B" fontSize="11">30°</text>
                    </>
                  )}
                </svg>
              </div>

              <div className="w-full md:w-1/2 space-y-3">
                <div className="rounded-lg bg-slate-900 border border-slate-800 px-3.5 py-2.5 font-mono text-xs text-sky-300">
                  {currentScene.formula}
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">{currentScene.narration}</p>
              </div>
            </div>

            {/* Scrubber & Controls */}
            <div className="space-y-3 pt-2 border-t border-slate-800">
              <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-sky-500 transition-all duration-300"
                  style={{ width: `${Math.min(100, (elapsedSec / currentScene.durationSec) * 100)}%` }}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsPlaying((p) => !p)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {isPlaying ? 'Jeda' : 'Putar Animasi'}
                  </button>
                  <span className="text-xs font-mono tabular-nums text-slate-400">
                    {elapsedSec}d / {currentScene.durationSec}d
                  </span>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {VIDEO_SCENES.map((sc, idx) => (
                    <button
                      key={sc.title}
                      type="button"
                      onClick={() => {
                        setSceneIdx(idx);
                        setElapsedSec(0);
                      }}
                      className={`px-2.5 py-1 rounded-md text-xs font-mono font-semibold cursor-pointer ${
                        idx === sceneIdx
                          ? 'bg-sky-500 text-white'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      {idx + 1}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 dark:text-slate-400">
            Catatan teknis: Pemutar animasi interaktif ini berjalan sepenuhnya offline di browser tanpa streaming video eksternal, mendukung narasi suara Bahasa Indonesia (jika browser mendukung Web Speech API).
          </p>
        </div>
      )}

      {/* 3. GAME EDUKASI: MISI SURVEYOR PAGERBARANG */}
      {toolTab === 'game' && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Misi Surveyor Pagerbarang
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Skor Terbaik Lokal: <strong className="font-mono tabular-nums">{gameBestScore}</strong>
              </p>
            </div>
            <div className="flex items-center gap-4 text-xs font-mono tabular-nums">
              <span>Skor Sesi: <strong className="text-sky-700 dark:text-sky-400">{gameScore}</strong></span>
              <span>Streak: <strong className="text-amber-600 dark:text-amber-400">{streak}×</strong></span>
            </div>
          </div>

          {!gameFinished ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-sky-700 dark:text-sky-400">
                  {GAME_CHALLENGES[gameIdx].level} · {GAME_CHALLENGES[gameIdx].iktp}
                </span>
                <span className="font-mono">Tantangan {gameIdx + 1} / {GAME_CHALLENGES.length}</span>
              </div>

              <p className="text-base font-semibold text-slate-900 dark:text-slate-100 leading-relaxed">
                {GAME_CHALLENGES[gameIdx].prompt}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {GAME_CHALLENGES[gameIdx].options.map((opt, idx) => {
                  const answered = gamePicked !== null;
                  const isCorrect = idx === GAME_CHALLENGES[gameIdx].correctIdx;
                  const isPicked = idx === gamePicked;
                  let cls =
                    'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800';
                  if (answered) {
                    if (isCorrect) cls = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/60 font-semibold';
                    else if (isPicked) cls = 'border-rose-500 bg-rose-50 dark:bg-rose-950/60';
                  }
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleGameSelect(idx)}
                      className={`text-left rounded-xl border p-4 text-sm transition-colors cursor-pointer ${cls}`}
                    >
                      <span className="font-mono font-bold mr-2">{String.fromCharCode(65 + idx)}.</span>
                      {opt}
                    </button>
                  );
                })}
              </div>

              {gamePicked !== null && (
                <div className="rounded-xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                    <strong>Pembahasan:</strong> {GAME_CHALLENGES[gameIdx].reason}
                  </div>
                  <button
                    type="button"
                    onClick={handleGameNext}
                    className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 shrink-0 cursor-pointer"
                  >
                    {gameIdx + 1 < GAME_CHALLENGES.length ? 'Misi Berikutnya' : 'Lihat Hasil Misi'}
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-6 space-y-4">
              <Award className="w-12 h-12 text-amber-500 mx-auto" />
              <h4 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                Misi Selesai! Skor Akhir: <span className="font-mono text-sky-600">{gameScore}</span>
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
                Skor dan lencana pencapaian telah disimpan pada perangkat ini serta dicatat di Papan Peringkat Lokal.
              </p>
              <button
                type="button"
                onClick={resetGame}
                className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Mainkan Ulang Misi
              </button>
            </div>
          )}
        </div>
      )}

      {/* 4. CODING PLAYGROUND TRIGONOMETRI */}
      {toolTab === 'coding' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="preset-select" className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Editor Kode Trigonometri (JS)
              </label>
              <select
                id="preset-select"
                value={selectedPreset}
                onChange={(e) => {
                  const key = e.target.value;
                  setSelectedPreset(key);
                  setCodeText(CODE_PRESETS[key].code);
                  runPlaygroundCode(CODE_PRESETS[key].code);
                }}
                className="rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-slate-800 dark:text-slate-200"
              >
                {Object.entries(CODE_PRESETS).map(([k, v]) => (
                  <option key={k} value={k}>
                    {v.label}
                  </option>
                ))}
              </select>
            </div>

            <textarea
              aria-label="Editor kode JavaScript trigonometri"
              rows={13}
              spellCheck={false}
              value={codeText}
              onChange={(e) => setCodeText(e.target.value)}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-950 text-slate-100 p-3.5 font-mono text-xs leading-relaxed focus:border-sky-500 focus:outline-none"
            />

            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] text-slate-500 dark:text-slate-400">
                Fungsi tersedia: <code>log(teks)</code> & <code>gambarSegitiga(alas, tinggi, sudut)</code>
              </span>
              <button
                type="button"
                onClick={() => runPlaygroundCode(codeText)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                Jalankan Kode
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
            <div className="text-sm font-bold text-slate-900 dark:text-slate-100">
              Visualisasi Kanvas & Keluaran Konsol
            </div>

            <canvas
              ref={canvasRef}
              width={420}
              height={220}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950"
            />

            {codeError ? (
              <div className="rounded-xl border border-rose-300 dark:border-rose-800 bg-rose-50 dark:bg-rose-950/40 p-3 text-xs font-mono text-rose-700 dark:text-rose-300">
                Error: {codeError}
              </div>
            ) : (
              <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-950 text-slate-100 p-3.5 font-mono text-xs space-y-1 max-h-44 overflow-y-auto">
                <div className="flex items-center gap-1.5 text-slate-400 pb-1 border-b border-slate-800">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Output Perhitungan</span>
                </div>
                {consoleLines.length === 0 ? (
                  <div className="text-slate-500">Klik "Jalankan Kode" untuk melihat keluaran.</div>
                ) : (
                  consoleLines.map((line, i) => <div key={i}>{line}</div>)
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
};
