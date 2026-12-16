const KEY = 'sortquest_v2';

const DEFAULT = {
  xp: 0,
  done: {},
  streak: { count: 0, last: null },
  sound: true,
  races: 0,
};

export function loadProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return saved ? { ...DEFAULT, ...saved } : { ...DEFAULT };
  } catch {
    return { ...DEFAULT };
  }
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(KEY, JSON.stringify(progress));
  } catch {
    return;
  }
}

function dayString(date) {
  return date.toISOString().slice(0, 10);
}

export function bumpStreak(streak) {
  const today = dayString(new Date());
  if (streak.last === today) return streak;
  const yesterday = dayString(new Date(Date.now() - 86400000));
  return {
    count: streak.last === yesterday ? streak.count + 1 : 1,
    last: today,
  };
}
