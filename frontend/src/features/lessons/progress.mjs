export function summarize(rows) {
  const pending = rows.filter((row) => row.status !== "Completed");
  const completed = rows.length - pending.length;
  return {
    completed,
    percent: rows.length ? Math.round((completed * 100) / rows.length) : 0,
    remainingMinutes: pending.reduce((sum, row) => sum + row.minutes, 0),
    nextLesson: pending[0]?.title ?? null,
  };
}
