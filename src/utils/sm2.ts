import { SM2Record, SM2Store } from '../types/course';

const STORAGE_KEY = 'crypto_course_sm2_v1';

export function loadSM2Store(): SM2Store {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null ? parsed : {};
  } catch {
    return {};
  }
}

export function saveSM2Store(store: SM2Store): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

/**
 * Simplified SM-2 scheduler tailored for passive concept-card spaced revision.
 * Zero quizzes — the learner rates their own familiarity after reviewing a concept summary.
 */
export function scheduleSM2Card(
  existing: SM2Record | undefined,
  cardId: string,
  rating: 'again' | 'good' | 'mastered',
  now: number = Date.now(),
): SM2Record {
  const prevRep = existing?.repetition ?? 0;
  const prevInterval = existing?.intervalDays ?? 0;
  const prevEase = existing?.easeFactor ?? 2.5;

  let repetition = prevRep;
  let intervalDays = prevInterval;
  let easeFactor = prevEase;

  if (rating === 'again') {
    repetition = 0;
    intervalDays = 1;
    easeFactor = Math.max(1.3, prevEase - 0.2);
  } else if (rating === 'good') {
    repetition = prevRep + 1;
    if (repetition === 1) intervalDays = 3;
    else if (repetition === 2) intervalDays = 6;
    else intervalDays = Math.round(prevInterval * easeFactor);
    easeFactor = Math.max(1.3, prevEase - 0.02);
  } else {
    // mastered
    repetition = prevRep + 1;
    if (repetition === 1) intervalDays = 7;
    else if (repetition === 2) intervalDays = 14;
    else intervalDays = Math.min(90, Math.round(prevInterval * (easeFactor + 0.15)));
    easeFactor = Math.min(3.0, prevEase + 0.1);
  }

  const nextReviewAt = now + intervalDays * 24 * 60 * 60 * 1000;

  return {
    cardId,
    repetition,
    intervalDays,
    easeFactor,
    nextReviewAt,
    lastReviewedAt: now,
    lastQuality: rating,
  };
}

export function isCardDue(record: SM2Record | undefined, now: number = Date.now()): boolean {
  if (!record) return true;
  return record.nextReviewAt <= now;
}

export function formatNextReviewFr(record: SM2Record | undefined): string {
  if (!record) return 'À découvrir aujourd’hui';
  const daysLeft = Math.ceil((record.nextReviewAt - Date.now()) / (24 * 60 * 60 * 1000));
  if (daysLeft <= 0) return 'À réviser aujourd’hui';
  if (daysLeft === 1) return 'Prochaine révision : J+1';
  return `Prochaine révision : J+${daysLeft}`;
}

export function formatNextReviewAr(record: SM2Record | undefined): string {
  if (!record) return 'للمراجعة اليوم';
  const daysLeft = Math.ceil((record.nextReviewAt - Date.now()) / (24 * 60 * 60 * 1000));
  if (daysLeft <= 0) return 'حان وقت المراجعة';
  if (daysLeft === 1) return 'المراجعة القادمة: بعد يوم';
  return `المراجعة القادمة: بعد ${daysLeft} أيام`;
}
