export function summarize(rows, today = new Date().toISOString().slice(0, 10)) {
  const done = rows.filter((r) => r.status === "Completed");
  return {
    lessons: rows.length,
    minutes: rows.reduce((n, r) => n + r.minutes, 0),
    completed: done.length,
    progress: rows.length
      ? Math.round((100 * done.length) / rows.length) + "%"
      : "0%",
  };
}
