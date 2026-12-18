export function forParent(rows, parentId) {
  return rows.filter((row) => row.parentId === parentId);
}
export function search(rows, query) {
  const needle = query.trim().toLowerCase();
  return rows.filter((row) =>
    [row.title, row.status, row.content, row.minutes]
      .join(" ")
      .toLowerCase()
      .includes(needle),
  );
}
