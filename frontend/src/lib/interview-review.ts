/**
 * Self-graded spaced repetition for interview questions (per browser, like other progress).
 * Each grade sets the next review date; the city view turns that into a house's look.
 */

export type ReviewGrade = 0 | 1 | 2 | 3; // missed, partly, got it, nailed it

export type ReviewRecord = {
  grade: ReviewGrade;
  /** Consecutive successful reviews (grade ≥ 2). Drives the house height. */
  streak: number;
  intervalDays: number;
  reviewedAt: number;
  dueAt: number;
};

export type HouseStatus = "new" | "due" | "learning" | "learned";

const STORAGE_KEY = "qaquest.interviewReview.v1";
export const INTERVIEW_REVIEW_EVENT = "qaquest-interview-review-update";
const DAY = 24 * 60 * 60 * 1000;
const MAX_INTERVAL_DAYS = 120;

type Store = Record<string, ReviewRecord>;

function read(): Store {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? (JSON.parse(raw) as Store) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

function write(store: Store) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
    window.dispatchEvent(new CustomEvent(INTERVIEW_REVIEW_EVENT));
  } catch {
    // quota / private mode
  }
}

export function getReviewMap(): Store {
  return read();
}

export function getReview(id: number): ReviewRecord | undefined {
  return read()[String(id)];
}

/** Next interval: missed → today, partly → tomorrow, got it ×2, nailed it ×3. */
export function nextInterval(prev: ReviewRecord | undefined, grade: ReviewGrade): { intervalDays: number; streak: number } {
  if (grade === 0) return { intervalDays: 0, streak: 0 };
  if (grade === 1) return { intervalDays: 1, streak: 0 };
  const streak = (prev && prev.grade >= 2 ? prev.streak : 0) + 1;
  const base = prev && prev.grade >= 2 ? Math.max(prev.intervalDays, 1) : 0;
  const intervalDays =
    grade === 2 ? (base ? base * 2 : 2) : base ? base * 3 : 4;
  return { intervalDays: Math.min(intervalDays, MAX_INTERVAL_DAYS), streak };
}

export function recordReview(id: number, grade: ReviewGrade, now = Date.now()): ReviewRecord {
  const store = read();
  const prev = store[String(id)];
  const { intervalDays, streak } = nextInterval(prev, grade);
  const rec: ReviewRecord = { grade, streak, intervalDays, reviewedAt: now, dueAt: now + intervalDays * DAY };
  store[String(id)] = rec;
  write(store);
  return rec;
}

export function houseStatus(rec: ReviewRecord | undefined, now = Date.now()): HouseStatus {
  if (!rec) return "new";
  if (now >= rec.dueAt) return "due";
  return rec.grade >= 2 ? "learned" : "learning";
}

/** 1–4 floors: grows with consecutive successful reviews. */
export function houseFloors(rec: ReviewRecord | undefined): number {
  if (!rec) return 1;
  return Math.max(1, Math.min(4, rec.streak + 1));
}

export function formatDue(rec: ReviewRecord | undefined, lang: "en" | "ru", now = Date.now()): string {
  if (!rec) return lang === "ru" ? "ещё не отвечала" : "not answered yet";
  const days = Math.ceil((rec.dueAt - now) / DAY);
  if (days <= 0) return lang === "ru" ? "пора повторить" : "due now";
  if (days === 1) return lang === "ru" ? "повтор завтра" : "review tomorrow";
  return lang === "ru" ? `повтор через ${days} дн.` : `review in ${days} days`;
}
