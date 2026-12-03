import { QuizAttempt, UserProgress } from '../types/quiz';

const STORAGE_KEY = 'plant_genetics_quiz_master_v1';
const THEME_KEY = 'plant_genetics_theme';

const DEFAULT_PROGRESS: UserProgress = {
  answeredHistory: {},
  wrongQuestions: {},
  bookmarkedIds: [],
  attempts: [],
};

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      answeredHistory: parsed.answeredHistory ?? {},
      wrongQuestions: parsed.wrongQuestions ?? {},
      bookmarkedIds: parsed.bookmarkedIds ?? [],
      attempts: parsed.attempts ?? [],
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error('Failed to save progress to localStorage:', e);
  }
}

export function recordAnswer(
  progress: UserProgress,
  questionId: string,
  selected: string,
  isCorrect: boolean
): UserProgress {
  const now = new Date().toISOString();
  const next: UserProgress = {
    ...progress,
    answeredHistory: {
      ...progress.answeredHistory,
      [questionId]: { selected, isCorrect, answeredAt: now },
    },
    wrongQuestions: { ...progress.wrongQuestions },
  };

  if (!isCorrect) {
    const existing = next.wrongQuestions[questionId];
    next.wrongQuestions[questionId] = {
      questionId,
      wrongCount: (existing?.wrongCount ?? 0) + 1,
      correctAfterWrongCount: existing?.correctAfterWrongCount ?? 0,
      lastWrongAt: now,
    };
  } else if (next.wrongQuestions[questionId]) {
    next.wrongQuestions[questionId] = {
      ...next.wrongQuestions[questionId],
      correctAfterWrongCount: next.wrongQuestions[questionId].correctAfterWrongCount + 1,
    };
  }

  saveProgress(next);
  return next;
}

export function removeWrongQuestion(progress: UserProgress, questionId: string): UserProgress {
  const nextWrong = { ...progress.wrongQuestions };
  delete nextWrong[questionId];
  const next = { ...progress, wrongQuestions: nextWrong };
  saveProgress(next);
  return next;
}

export function toggleBookmark(progress: UserProgress, questionId: string): UserProgress {
  const exists = progress.bookmarkedIds.includes(questionId);
  const bookmarkedIds = exists
    ? progress.bookmarkedIds.filter((id) => id !== questionId)
    : [...progress.bookmarkedIds, questionId];
  const next = { ...progress, bookmarkedIds };
  saveProgress(next);
  return next;
}

export function saveAttempt(progress: UserProgress, attempt: QuizAttempt): UserProgress {
  const next = {
    ...progress,
    attempts: [attempt, ...progress.attempts].slice(0, 50),
  };
  saveProgress(next);
  return next;
}

export function resetAllProgress(): UserProgress {
  saveProgress(DEFAULT_PROGRESS);
  return DEFAULT_PROGRESS;
}

export function loadTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore
  }
  return 'light';
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
}
