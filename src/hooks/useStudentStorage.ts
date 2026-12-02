import { useEffect, useState } from 'react';
import { AccessibilitySettings, IktpId, LeaderboardEntry, StudentProgress } from '../types';

const PROGRESS_KEY = 'mpi_trig_x_progress_v1';
const A11Y_KEY = 'mpi_trig_x_a11y_v1';

const DEFAULT_PROGRESS: StudentProgress = {
  studentName: '',
  studentClass: 'X.5',
  completedIktps: [],
  formativeScores: {},
  reflections: {},
  elkpdData: {
    activity1Notes: '',
    activity1SideFront: '',
    activity1SideAdjacent: '',
    activity1SideHypotenuse: '',
    activity2Angle: '42',
    activity2Distance: '12',
    activity2EyeHeight: '1.6',
    activity2Result: '',
    activity3LadderResult: '',
    activity3Conclusion: '',
  },
  gameBestScore: 0,
  gameBadges: [],
  evaluationHistory: [],
  leaderboard: [],
};

const DEFAULT_A11Y: AccessibilitySettings = {
  theme: 'light',
  textScale: 'normal',
  highContrast: false,
  dyslexiaSpacing: false,
  reduceMotion: false,
};

export function useStudentStorage() {
  const [progress, setProgress] = useState<StudentProgress>(() => {
    try {
      const saved = localStorage.getItem(PROGRESS_KEY);
      if (saved) {
        return { ...DEFAULT_PROGRESS, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_PROGRESS;
  });

  const [a11y, setA11y] = useState<AccessibilitySettings>(() => {
    try {
      const saved = localStorage.getItem(A11Y_KEY);
      if (saved) {
        return { ...DEFAULT_A11Y, ...JSON.parse(saved) };
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_A11Y;
  });

  useEffect(() => {
    try {
      localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
    } catch {
      // ignore quota errors
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(A11Y_KEY, JSON.stringify(a11y));
    } catch {
      // ignore quota errors
    }

    const root = document.documentElement;
    if (a11y.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }

    root.classList.remove('text-scale-lg', 'text-scale-xl');
    if (a11y.textScale === 'lg') root.classList.add('text-scale-lg');
    if (a11y.textScale === 'xl') root.classList.add('text-scale-xl');

    root.classList.toggle('high-contrast', a11y.highContrast);
    root.classList.toggle('dyslexia-spacing', a11y.dyslexiaSpacing);
    root.classList.toggle('reduce-motion', a11y.reduceMotion);
  }, [a11y]);

  const toggleIktpCompleted = (id: IktpId) => {
    setProgress((prev) => {
      const exists = prev.completedIktps.includes(id);
      return {
        ...prev,
        completedIktps: exists
          ? prev.completedIktps.filter((item) => item !== id)
          : [...prev.completedIktps, id],
      };
    });
  };

  const saveFormativeScore = (id: IktpId, percent: number) => {
    setProgress((prev) => {
      const prevBest = prev.formativeScores[id] ?? 0;
      const shouldComplete = percent >= 70 && !prev.completedIktps.includes(id);
      return {
        ...prev,
        formativeScores: {
          ...prev.formativeScores,
          [id]: Math.max(prevBest, percent),
        },
        completedIktps: shouldComplete ? [...prev.completedIktps, id] : prev.completedIktps,
      };
    });
  };

  const saveReflection = (id: IktpId, text: string) => {
    setProgress((prev) => ({
      ...prev,
      reflections: {
        ...prev.reflections,
        [id]: text,
      },
    }));
  };

  const addLeaderboardEntry = (entry: Omit<LeaderboardEntry, 'id' | 'date'>) => {
    setProgress((prev) => {
      const newEntry: LeaderboardEntry = {
        ...entry,
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        date: new Date().toLocaleDateString('id-ID'),
      };
      const updated = [newEntry, ...prev.leaderboard]
        .sort((a, b) => b.score - a.score)
        .slice(0, 15);
      return {
        ...prev,
        leaderboard: updated,
      };
    });
  };

  const resetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    try {
      localStorage.removeItem(PROGRESS_KEY);
    } catch {
      // ignore
    }
  };

  return {
    progress,
    setProgress,
    a11y,
    setA11y,
    toggleIktpCompleted,
    saveFormativeScore,
    saveReflection,
    addLeaderboardEntry,
    resetProgress,
  };
}
