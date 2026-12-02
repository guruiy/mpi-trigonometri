import React, { useEffect, useMemo, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Play,
  RefreshCw,
  Shuffle,
  XCircle,
} from 'lucide-react';
import { EVALUATION_QUESTIONS } from '../data/evaluationQuestions';
import {
  EvaluationAttempt,
  EvaluationQuestion,
  IktpId,
  QuestionType,
} from '../types';

interface EvaluationViewProps {
  studentName: string;
  studentClass: string;
  onSaveAttempt: (attempt: EvaluationAttempt) => void;
}

type AnswerMap = Record<string, unknown>;
type EssayRubricMap = Record<string, Record<string, boolean>>;

const TYPE_LABEL: Record<QuestionType, string> = {
  single: 'Pilihan Ganda Tunggal',
  complex: 'Pilihan Ganda Kompleks',
  true_false: 'Benar / Salah',
  matching: 'Menjodohkan',
  short_answer: 'Isian Singkat',
  essay: 'Uraian Analitik',
};

function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function normalizeAnswer(val: string): string {
  return val.trim().toLowerCase().replace(',', '.').replace(/\s+/g, ' ');
}

function scoreQuestion(
  q: EvaluationQuestion,
  ans: unknown,
  essayChecks: Record<string, boolean> | undefined
): { earned: number; isFullCorrect: boolean } {
  if (q.type === 'single') {
    const ok = typeof ans === 'number' && ans === q.correctIndex;
    return { earned: ok ? q.maxScore : 0, isFullCorrect: ok };
  }

  if (q.type === 'complex') {
    const selected = Array.isArray(ans) ? (ans as number[]) : [];
    const correctSet = new Set(q.correctIndices ?? []);
    if (selected.length === 0) return { earned: 0, isFullCorrect: false };
    let correctPicked = 0;
    let wrongPicked = 0;
    selected.forEach((idx) => {
      if (correctSet.has(idx)) correctPicked++;
      else wrongPicked++;
    });
    const exactMatch =
      correctPicked === correctSet.size && wrongPicked === 0;
    const rawRatio = Math.max(0, (correctPicked - wrongPicked) / Math.max(1, correctSet.size));
    const earned = exactMatch ? q.maxScore : Math.round(rawRatio * q.maxScore * 10) / 10;
    return { earned, isFullCorrect: exactMatch };
  }

  if (q.type === 'true_false') {
    const ok = typeof ans === 'boolean' && ans === q.correctBoolean;
    return { earned: ok ? q.maxScore : 0, isFullCorrect: ok };
  }

  if (q.type === 'matching') {
    const userPairs = (ans && typeof ans === 'object' ? ans : {}) as Record<string, string>;
    const pairs = q.pairs ?? [];
    let matched = 0;
    pairs.forEach((p) => {
      if (userPairs[p.id] === p.right) matched++;
    });
    const earned = Math.round((matched / Math.max(1, pairs.length)) * q.maxScore * 10) / 10;
    return { earned, isFullCorrect: matched === pairs.length };
  }

  if (q.type === 'short_answer') {
    const text = typeof ans === 'string' ? normalizeAnswer(ans) : '';
    const accepted = (q.acceptedAnswers ?? []).map(normalizeAnswer);
    const ok = text.length > 0 && accepted.includes(text);
    return { earned: ok ? q.maxScore : 0, isFullCorrect: ok };
  }

  // essay
  const rubric = q.rubric ?? [];
  const text = typeof ans === 'string' ? ans.trim() : '';
  if (text.length === 0) return { earned: 0, isFullCorrect: false };

  let pts = 0;
  rubric.forEach((r) => {
    if (essayChecks?.[r.id]) {
      pts += r.maxPoints;
    }
  });
  // If user didn't check rubric boxes manually yet but wrote a substantial answer, award baseline attempt score only after self-check;
  // default when submitted before self-check: prompt student to verify rubric on result screen.
  return { earned: Math.min(q.maxScore, pts), isFullCorrect: pts === q.maxScore };
}

export const EvaluationView: React.FC<EvaluationViewProps> = ({
  studentName,
  studentClass,
  onSaveAttempt,
}) => {
  const [phase, setPhase] = useState<'intro' | 'active' | 'result'>('intro');
  const [questions, setQuestions] = useState<EvaluationQuestion[]>(EVALUATION_QUESTIONS);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [essayRubricChecks, setEssayRubricChecks] = useState<EssayRubricMap>({});
  const [secondsLeft, setSecondsLeft] = useState(30 * 60);
  const [startTimestamp, setStartTimestamp] = useState<number>(Date.now());
  const [reviewFilter, setReviewFilter] = useState<'all' | 'wrong'>('all');

  // Shuffled matching options per question
  const matchingChoicesMap = useMemo(() => {
    const map: Record<string, string[]> = {};
    questions.forEach((q) => {
      if (q.type === 'matching' && q.pairs) {
        map[q.id] = shuffleArray(q.pairs.map((p) => p.right));
      }
    });
    return map;
  }, [questions]);

  useEffect(() => {
    if (phase !== 'active') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          handleSubmitEvaluation();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const startEvaluation = () => {
    const shuffled = shuffleArray(EVALUATION_QUESTIONS);
    setQuestions(shuffled);
    setAnswers({});
    setEssayRubricChecks({});
    setCurrentIdx(0);
    setSecondsLeft(30 * 60);
    setStartTimestamp(Date.now());
    setPhase('active');
  };

  const computeEvaluationStats = (
    customChecks: EssayRubricMap = essayRubricChecks
  ) => {
    let totalEarned = 0;
    let totalCorrect = 0;
    const iktpBreakdown: Record<IktpId, { earned: number; max: number }> = {
      '1.1.1': { earned: 0, max: 0 },
      '1.1.2': { earned: 0, max: 0 },
      '1.1.3': { earned: 0, max: 0 },
      '1.2.1': { earned: 0, max: 0 },
      '1.2.2': { earned: 0, max: 0 },
    };

    questions.forEach((q) => {
      const res = scoreQuestion(q, answers[q.id], customChecks[q.id]);
      totalEarned += res.earned;
      if (res.isFullCorrect) totalCorrect++;
      iktpBreakdown[q.iktpId].earned += res.earned;
      iktpBreakdown[q.iktpId].max += q.maxScore;
    });

    return {
      score: Math.round(totalEarned * 10) / 10,
      totalCorrect,
      iktpBreakdown,
    };
  };

  const handleSubmitEvaluation = () => {
    // Auto-initialize essay rubric checks to partial credit if user wrote a response and hasn't checked boxes yet
    const nextChecks: EssayRubricMap = { ...essayRubricChecks };
    questions.forEach((q) => {
      if (q.type === 'essay' && q.rubric) {
        const text = typeof answers[q.id] === 'string' ? (answers[q.id] as string).trim() : '';
        if (text.length > 10 && !nextChecks[q.id]) {
          // Give conservative initial check for first criterion so user can verify all 4 criteria in review
          nextChecks[q.id] = { [q.rubric[0].id]: true };
        }
      }
    });
    setEssayRubricChecks(nextChecks);

    const stats = computeEvaluationStats(nextChecks);
    const durationSeconds = Math.max(1, Math.round((Date.now() - startTimestamp) / 1000));
    onSaveAttempt({
      id: `eval-${Date.now()}`,
      timestamp: new Date().toLocaleString('id-ID'),
      studentName: studentName.trim() || 'Siswa Mandiri',
      studentClass,
      score: stats.score,
      durationSeconds,
      iktpBreakdown: stats.iktpBreakdown,
      totalCorrect: stats.totalCorrect,
      totalQuestions: questions.length,
    });
    setPhase('result');
  };

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const currentQ = questions[currentIdx];

  const isQuestionAnswered = (q: EvaluationQuestion): boolean => {
    const a = answers[q.id];
    if (q.type === 'single') return typeof a === 'number';
    if (q.type === 'complex') return Array.isArray(a) && a.length > 0;
    if (q.type === 'true_false') return typeof a === 'boolean';
    if (q.type === 'matching') {
      const obj = (a && typeof a === 'object' ? a : {}) as Record<string, string>;
      return (q.pairs ?? []).every((p) => Boolean(obj[p.id]));
    }
    if (q.type === 'short_answer' || q.type === 'essay') {
      return typeof a === 'string' && a.trim().length > 0;
    }
    return false;
  };

  const answeredCount = questions.filter(isQuestionAnswered).length;

  // INTRO SCREEN
  if (phase === 'intro') {
    return (
      <section aria-labelledby="eval-heading" className="max-w-4xl mx-auto space-y-6">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
          <div className="space-y-2">
            <div className="text-xs font-mono font-semibold text-sky-700 dark:text-sky-400">
              EVALUASI AKHIR BAB 1 · TRIGONOMETRI KELAS X
            </div>
            <h2 id="eval-heading" className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100">
              Asesmen Komprehensif 27 Soal (Skala 100)
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Soal disebar secara proporsional ke seluruh 5 IKTP dengan prioritas penalaran tingkat tinggi (C4–C6), diacak setiap sesi baru, dan disertai pembahasan untuk setiap jawaban benar maupun salah.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-3.5">
              <div className="text-slate-500 dark:text-slate-400">Pilihan Ganda Tunggal</div>
              <div className="font-mono font-bold text-slate-900 dark:text-slate-100 mt-1">10 soal × 3 poin = 30</div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-3.5">
              <div className="text-slate-500 dark:text-slate-400">Pilihan Ganda Kompleks</div>
              <div className="font-mono font-bold text-slate-900 dark:text-slate-100 mt-1">5 soal × 4 poin = 20</div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-3.5">
              <div className="text-slate-500 dark:text-slate-400">Benar / Salah</div>
              <div className="font-mono font-bold text-slate-900 dark:text-slate-100 mt-1">5 soal × 2 poin = 10</div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-3.5">
              <div className="text-slate-500 dark:text-slate-400">Menjodohkan (3 pasang)</div>
              <div className="font-mono font-bold text-slate-900 dark:text-slate-100 mt-1">3 soal × 6 poin = 18</div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-3.5">
              <div className="text-slate-500 dark:text-slate-400">Isian Singkat</div>
              <div className="font-mono font-bold text-slate-900 dark:text-slate-100 mt-1">2 soal × 4 poin = 8</div>
            </div>
            <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 p-3.5">
              <div className="text-slate-500 dark:text-slate-400">Uraian (Rubrik Analitik)</div>
              <div className="font-mono font-bold text-slate-900 dark:text-slate-100 mt-1">2 soal × 7 poin = 14</div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 dark:border-slate-800 p-4 text-xs text-slate-600 dark:text-slate-300 space-y-1.5">
            <div><strong>Aturan Penskoran & Mode Latihan:</strong></div>
            <ul className="list-disc pl-5 space-y-1">
              <li>Total skor maksimal tepat <strong>100 poin</strong> (tanpa konversi rumit).</li>
              <li>PG Kompleks memberi <strong>skor parsial</strong> sesuai ketepatan pilihan yang dicentang dan penalti jika memilih pengecoh salah.</li>
              <li>Soal Uraian dinilai menggunakan <strong>rubrik analitik terstruktur</strong> pada layar hasil setelah mencocokkan langkah dengan kunci model.</li>
              <li>Durasi pengerjaan: <strong>30 menit</strong> dengan kesempatan mengulang (soal diacak setiap percobaan).</li>
            </ul>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <div className="text-xs text-slate-500 dark:text-slate-400">
              Peserta: <strong>{studentName || 'Siswa Mandiri'}</strong> ({studentClass})
            </div>
            <button
              type="button"
              onClick={startEvaluation}
              className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white hover:bg-sky-700 transition-colors cursor-pointer"
            >
              <Play className="w-4 h-4" />
              Mulai Evaluasi (Acak 27 Soal)
            </button>
          </div>
        </div>
      </section>
    );
  }

  // ACTIVE QUIZ SCREEN
  if (phase === 'active') {
    return (
      <section aria-labelledby="eval-active-title" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Question Area */}
        <div className="lg:col-span-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 dark:border-slate-800 pb-4">
            <div>
              <div className="text-xs font-mono font-semibold text-sky-700 dark:text-sky-400">
                Soal {currentIdx + 1} dari {questions.length} · {currentQ.numberLabel} · IKTP {currentQ.iktpId}
              </div>
              <h2 id="eval-active-title" className="text-sm font-bold text-slate-800 dark:text-slate-200 mt-0.5">
                {TYPE_LABEL[currentQ.type]} · Level {currentQ.cognitive} · {currentQ.difficulty} · {currentQ.maxScore} Poin
              </h2>
            </div>

            <div
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 font-mono tabular-nums text-sm font-bold ${
                secondsLeft < 300
                  ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800 dark:bg-rose-950/50 dark:text-rose-300'
                  : 'border-slate-200 bg-slate-50 text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
              }`}
            >
              <Clock className="w-4 h-4" aria-hidden="true" />
              {formatTimer(secondsLeft)}
            </div>
          </div>

          <p className="text-base font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line leading-relaxed">
            {currentQ.prompt}
          </p>

          {/* SINGLE CHOICE */}
          {currentQ.type === 'single' && currentQ.options && (
            <div className="space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const picked = answers[currentQ.id] === idx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: idx }))}
                    className={`w-full text-left rounded-xl border px-4 py-3 text-sm transition-colors cursor-pointer ${
                      picked
                        ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/50 text-slate-900 dark:text-white font-semibold'
                        : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <span className="font-mono font-bold mr-2.5">{String.fromCharCode(65 + idx)}.</span>
                    {opt}
                  </button>
                );
              })}
            </div>
          )}

          {/* COMPLEX CHOICE */}
          {currentQ.type === 'complex' && currentQ.options && (
            <div className="space-y-2.5">
              <div className="text-xs text-slate-500 dark:text-slate-400">
                Pilih lebih dari satu pernyataan yang benar:
              </div>
              {currentQ.options.map((opt, idx) => {
                const currentArr = Array.isArray(answers[currentQ.id])
                  ? (answers[currentQ.id] as number[])
                  : [];
                const checked = currentArr.includes(idx);
                return (
                  <label
                    key={idx}
                    className={`flex items-start gap-3 rounded-xl border px-4 py-3 text-sm cursor-pointer transition-colors ${
                      checked
                        ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/50 text-slate-900 dark:text-white font-medium'
                        : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200'
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => {
                        const next = checked
                          ? currentArr.filter((i) => i !== idx)
                          : [...currentArr, idx];
                        setAnswers((prev) => ({ ...prev, [currentQ.id]: next }));
                      }}
                      className="mt-1 accent-sky-600"
                    />
                    <span>{opt}</span>
                  </label>
                );
              })}
            </div>
          )}

          {/* TRUE / FALSE */}
          {currentQ.type === 'true_false' && (
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'Benar', value: true },
                { label: 'Salah', value: false },
              ].map((choice) => {
                const picked = answers[currentQ.id] === choice.value;
                return (
                  <button
                    key={choice.label}
                    type="button"
                    onClick={() => setAnswers((prev) => ({ ...prev, [currentQ.id]: choice.value }))}
                    className={`rounded-xl border py-4 text-sm font-bold transition-colors cursor-pointer ${
                      picked
                        ? 'border-sky-600 bg-sky-50 dark:bg-sky-950/50 text-sky-800 dark:text-sky-300'
                        : 'border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {choice.label}
                  </button>
                );
              })}
            </div>
          )}

          {/* MATCHING */}
          {currentQ.type === 'matching' && currentQ.pairs && (
            <div className="space-y-3">
              {currentQ.pairs.map((pair) => {
                const currentMap = (answers[currentQ.id] && typeof answers[currentQ.id] === 'object'
                  ? answers[currentQ.id]
                  : {}) as Record<string, string>;
                const options = matchingChoicesMap[currentQ.id] ?? [];
                return (
                  <div
                    key={pair.id}
                    className="grid grid-cols-1 md:grid-cols-12 gap-3 items-center rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 bg-slate-50/70 dark:bg-slate-800/40"
                  >
                    <div className="md:col-span-6 text-xs font-semibold text-slate-800 dark:text-slate-200">
                      {pair.left}
                    </div>
                    <div className="md:col-span-6">
                      <select
                        aria-label={`Pilih pasangan untuk ${pair.left}`}
                        value={currentMap[pair.id] ?? ''}
                        onChange={(e) => {
                          setAnswers((prev) => ({
                            ...prev,
                            [currentQ.id]: {
                              ...currentMap,
                              [pair.id]: e.target.value,
                            },
                          }));
                        }}
                        className="w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-2 text-xs text-slate-900 dark:text-slate-100"
                      >
                        <option value="">-- Pilih pasangan yang sesuai --</option>
                        {options.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* SHORT ANSWER */}
          {currentQ.type === 'short_answer' && (
            <div className="space-y-2">
              <label htmlFor={`short-${currentQ.id}`} className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                Jawaban Singkat ({currentQ.answerHint})
              </label>
              <input
                id={`short-${currentQ.id}`}
                type="text"
                value={typeof answers[currentQ.id] === 'string' ? (answers[currentQ.id] as string) : ''}
                onChange={(e) => setAnswers((prev) => ({ ...prev, [currentQ.id]: e.target.value }))}
                placeholder="Ketik jawaban numerikmu di sini..."
                className="w-full max-w-sm rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 px-4 py-2.5 font-mono text-sm text-slate-900 dark:text-slate-100"
              />
            </div>
          )}

          {/* ESSAY */}
          {currentQ.type === 'essay' && (
            <div className="space-y-2">
              <label htmlFor={`essay-${currentQ.id}`} className="block text-xs font-semibold text-slate-600 dark:text-slate-400">
                Tuliskan langkah pemodelan, rumus, dan kesimpulanmu secara runtut:
              </label>
              <textarea
                id={`essay-${currentQ.id}`}
                rows={6}
                value={typeof answers[currentQ.id] === 'string' ? (answers[currentQ.id] as string) : ''}
                onChange={(e) => setAnswers((prev) => ({ ...prev, [currentQ.id]: e.target.value }))}
                placeholder="Langkah 1: ...&#10;Langkah 2: ...&#10;Kesimpulan: ..."
                className="w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 p-3.5 text-sm text-slate-900 dark:text-slate-100"
              />
            </div>
          )}

          {/* Bottom Nav */}
          <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-800">
            <button
              type="button"
              disabled={currentIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="rounded-lg border border-slate-300 dark:border-slate-700 px-4 py-2 text-xs font-semibold disabled:opacity-40 cursor-pointer"
            >
              Sebelumnya
            </button>
            <div className="flex items-center gap-2">
              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => setCurrentIdx((i) => Math.min(questions.length - 1, i + 1))}
                  className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
                >
                  Berikutnya
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSubmitEvaluation}
                  className="rounded-lg bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-700 cursor-pointer"
                >
                  Kumpulkan Evaluasi
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Question Navigator Sidebar */}
        <aside className="lg:col-span-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 space-y-4">
          <div className="flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
            <span>Navigasi 27 Soal</span>
            <span className="font-mono tabular-nums">{answeredCount} / {questions.length} terisi</span>
          </div>

          <div className="grid grid-cols-6 sm:grid-cols-9 lg:grid-cols-5 gap-1.5">
            {questions.map((q, i) => {
              const filled = isQuestionAnswered(q);
              const active = i === currentIdx;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setCurrentIdx(i)}
                  className={`h-9 rounded-lg text-xs font-mono font-bold border transition-colors cursor-pointer ${
                    active
                      ? 'border-sky-600 bg-sky-600 text-white'
                      : filled
                      ? 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  {i + 1}
                </button>
              );
            })}
          </div>

          <div className="border-t border-slate-200 dark:border-slate-800 pt-4 space-y-2">
            <button
              type="button"
              onClick={handleSubmitEvaluation}
              className="w-full rounded-xl bg-emerald-600 py-2.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors cursor-pointer"
            >
              Selesai & Periksa Nilai ({answeredCount}/27)
            </button>
            <button
              type="button"
              onClick={() => setPhase('intro')}
              className="w-full rounded-xl border border-slate-300 dark:border-slate-700 py-2 text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 cursor-pointer"
            >
              Batalkan Sesi
            </button>
          </div>
        </aside>
      </section>
    );
  }

  // RESULT SCREEN
  const stats = computeEvaluationStats();
  const displayQuestions =
    reviewFilter === 'wrong'
      ? questions.filter((q) => !scoreQuestion(q, answers[q.id], essayRubricChecks[q.id]).isFullCorrect)
      : questions;

  return (
    <section aria-labelledby="eval-result-title" className="space-y-6">
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 sm:p-8 space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
          <div>
            <div className="text-xs font-mono font-semibold text-sky-700 dark:text-sky-400">
              HASIL EVALUASI AKHIR · {studentName || 'Siswa Mandiri'} ({studentClass})
            </div>
            <h2 id="eval-result-title" className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-slate-100 mt-1">
              Skor Akhir: <span className="font-mono tabular-nums text-sky-600 dark:text-sky-400">{stats.score}</span> / 100
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Butir benar penuh: {stats.totalCorrect} dari {questions.length} soal · Ketuntasan KKTP ≥ 75
            </p>
          </div>

          <button
            type="button"
            onClick={startEvaluation}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer shrink-0"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Ulangi & Acak Soal Baru
          </button>
        </div>

        {/* IKTP Breakdown */}
        <div>
          <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100 mb-3">
            Capaian per Indikator Ketercapaian Tujuan Pembelajaran (IKTP)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
            {(['1.1.1', '1.1.2', '1.1.3', '1.2.1', '1.2.2'] as IktpId[]).map((id) => {
              const item = stats.iktpBreakdown[id];
              const pct = item.max > 0 ? Math.round((item.earned / item.max) * 100) : 0;
              return (
                <div key={id} className="rounded-xl border border-slate-200 dark:border-slate-800 p-3.5 bg-slate-50 dark:bg-slate-800/50">
                  <div className="text-xs font-mono font-bold text-sky-700 dark:text-sky-400">IKTP {id}</div>
                  <div className="text-lg font-mono tabular-nums font-bold text-slate-900 dark:text-slate-100 mt-1">
                    {pct}%
                  </div>
                  <div className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {item.earned.toFixed(1)} / {item.max} poin
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Detailed Pembahasan */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
            Pembahasan Lengkap Semua Butir Soal
          </h3>
          <div className="flex rounded-lg bg-slate-100 dark:bg-slate-800 p-1 text-xs">
            <button
              type="button"
              onClick={() => setReviewFilter('all')}
              className={`px-3 py-1.5 rounded-md font-semibold cursor-pointer ${
                reviewFilter === 'all' ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-400 shadow-sm' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Semua ({questions.length})
            </button>
            <button
              type="button"
              onClick={() => setReviewFilter('wrong')}
              className={`px-3 py-1.5 rounded-md font-semibold cursor-pointer ${
                reviewFilter === 'wrong' ? 'bg-white dark:bg-slate-900 text-sky-700 dark:text-sky-400 shadow-sm' : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              Perlu Perbaikan
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {displayQuestions.map((q) => {
            const res = scoreQuestion(q, answers[q.id], essayRubricChecks[q.id]);
            return (
              <div key={q.id} className="rounded-xl border border-slate-200 dark:border-slate-800 p-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <div className="font-mono font-semibold text-slate-600 dark:text-slate-400">
                    {q.numberLabel} · IKTP {q.iktpId} · {TYPE_LABEL[q.type]} · {q.cognitive} ({q.difficulty})
                  </div>
                  <div
                    className={`inline-flex items-center gap-1 font-mono font-bold ${
                      res.isFullCorrect
                        ? 'text-emerald-700 dark:text-emerald-400'
                        : res.earned > 0
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-rose-700 dark:text-rose-400'
                    }`}
                  >
                    {res.isFullCorrect ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                    {res.earned} / {q.maxScore} poin
                  </div>
                </div>

                <p className="text-sm font-medium text-slate-900 dark:text-slate-100 whitespace-pre-line">
                  {q.prompt}
                </p>

                {/* Essay Analytic Rubric Verification */}
                {q.type === 'essay' && q.rubric && (
                  <div className="rounded-xl bg-slate-50 dark:bg-slate-800/60 p-4 space-y-3 text-xs">
                    <div className="font-bold text-slate-800 dark:text-slate-200">
                      Jawabanmu:
                    </div>
                    <p className="font-mono text-slate-700 dark:text-slate-300 whitespace-pre-line">
                      {(answers[q.id] as string) || '(Tidak diisi)'}
                    </p>
                    <div className="font-bold text-sky-700 dark:text-sky-400 pt-2">
                      Kunci Penyelesaian Model:
                    </div>
                    <p className="whitespace-pre-line text-slate-700 dark:text-slate-300">
                      {q.modelAnswer}
                    </p>
                    <div className="font-bold text-slate-800 dark:text-slate-200 pt-2">
                      Verifikasi Rubrik Analitik (Centang kriteria yang terpenuhi pada jawabanmu):
                    </div>
                    <div className="space-y-1.5">
                      {q.rubric.map((r) => {
                        const checked = Boolean(essayRubricChecks[q.id]?.[r.id]);
                        return (
                          <label key={r.id} className="flex items-start gap-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={checked}
                              onChange={(e) => {
                                setEssayRubricChecks((prev) => ({
                                  ...prev,
                                  [q.id]: {
                                    ...(prev[q.id] ?? {}),
                                    [r.id]: e.target.checked,
                                  },
                                }));
                              }}
                              className="mt-0.5 accent-sky-600"
                            />
                            <span>
                              <strong>[{r.maxPoints} poin] {r.criterion}:</strong> {r.descriptor}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                <div
                  className={`rounded-xl p-3.5 text-xs leading-relaxed ${
                    res.isFullCorrect
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-900 dark:text-emerald-200'
                      : 'bg-slate-50 dark:bg-slate-800/70 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <strong>Pembahasan & Alasan:</strong>{' '}
                  {res.isFullCorrect ? q.explanationCorrect : q.explanationWrong}
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={startEvaluation}
            className="inline-flex items-center gap-2 rounded-xl bg-sky-600 px-5 py-2.5 text-xs font-semibold text-white hover:bg-sky-700 cursor-pointer"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            Kerjakan Ulang (Mode Latihan)
          </button>
        </div>
      </div>
    </section>
  );
};
