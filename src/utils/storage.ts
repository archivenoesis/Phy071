import { IdentificationQuestion, UserProgress } from '../types/optics';

const PROGRESS_KEY = 'phy081_progress_v1';
const THEME_KEY = 'phy081_theme';

export const DEFAULT_PROGRESS: UserProgress = {
  reviewedLessons: [],
  quizAnswers: {},
  completedExamples: [],
  completedTables: [],
  mockAttempts: []
};

export function loadProgress(): UserProgress {
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return {
      reviewedLessons: Array.isArray(parsed.reviewedLessons) ? parsed.reviewedLessons : [],
      quizAnswers: parsed.quizAnswers && typeof parsed.quizAnswers === 'object' ? parsed.quizAnswers : {},
      completedExamples: Array.isArray(parsed.completedExamples) ? parsed.completedExamples : [],
      completedTables: Array.isArray(parsed.completedTables) ? parsed.completedTables : [],
      mockAttempts: Array.isArray(parsed.mockAttempts) ? parsed.mockAttempts : []
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

export function saveProgress(progress: UserProgress): void {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function loadTheme(): 'light' | 'dark' {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved === 'dark' || saved === 'light') return saved;
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Fallback
  }
  return 'light';
}

export function saveTheme(theme: 'light' | 'dark'): void {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // Ignore
  }
}

function normalizeAnswerText(raw: string): string {
  return raw
    .trim()
    .toLowerCase()
    .replace(/−/g, '-')
    .replace(/°/g, ' deg')
    .replace(/\s+/g, ' ');
}

function extractLeadingNumber(raw: string): number | null {
  const normalized = raw.trim().replace(/−/g, '-').replace(/^\+/, '');
  const fractionMatch = normalized.match(/^(-?\d+(?:\.\d+)?)\s*\/\s*(-?\d+(?:\.\d+)?)$/);
  if (fractionMatch) {
    const num = parseFloat(fractionMatch[1]);
    const den = parseFloat(fractionMatch[2]);
    if (!Number.isNaN(num) && !Number.isNaN(den) && den !== 0) {
      return num / den;
    }
  }
  const numMatch = normalized.match(/^(-?\d+(?:\.\d+)?)(?:\s*[a-z°/²³^0-9\s]*)?$/i);
  if (numMatch) {
    const val = parseFloat(numMatch[1]);
    return Number.isNaN(val) ? null : val;
  }
  return null;
}

export function gradeIdentificationAnswer(userInput: string, q: IdentificationQuestion): boolean {
  const cleanUser = normalizeAnswerText(userInput);
  if (!cleanUser) return false;

  // Direct text/synonym check (ignoring spaces/deg differences)
  const compactUser = cleanUser.replace(/\s*deg$/, '').replace(/\s+/g, ' ');
  for (const acc of q.acceptedAnswers) {
    const cleanAcc = normalizeAnswerText(acc);
    const compactAcc = cleanAcc.replace(/\s*deg$/, '').replace(/\s+/g, ' ');
    if (cleanUser === cleanAcc || compactUser === compactAcc) {
      return true;
    }
  }

  // Numeric tolerance check when question defines numericTolerance
  if (typeof q.numericTolerance === 'number') {
    const userNum = extractLeadingNumber(userInput);
    if (userNum !== null) {
      for (const acc of q.acceptedAnswers) {
        const targetNum = extractLeadingNumber(acc);
        if (targetNum !== null && Math.abs(userNum - targetNum) <= q.numericTolerance) {
          return true;
        }
      }
    }
  }

  return false;
}
