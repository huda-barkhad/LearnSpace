import { db } from "../database/connection.mjs";
export function list(user) {
  return db
    .prepare(
      "SELECT r.id,r.payload,r.created,r.course_id AS parentId,coalesce(p.status,r.status) AS status FROM lessons r LEFT JOIN progress p ON p.lesson=r.id AND p.member=? WHERE r.tenant=? ORDER BY r.id",
    )
    .all(user.digest, user.tenant)
    .map(({ payload, ...row }) => ({ ...JSON.parse(payload), ...row }));
}
export function insert(tenant, parentId, data, status) {
  return db
    .prepare(
      "INSERT INTO lessons(tenant,course_id,payload,status) VALUES(?,?,?,?)",
    )
    .run(tenant, parentId, JSON.stringify(data), status).lastInsertRowid;
}
export function setStatus(user, id, status) {
  db.prepare(
    "INSERT INTO progress VALUES(?,?,?) ON CONFLICT(member,lesson) DO UPDATE SET status=excluded.status",
  ).run(user.digest, id, status);
}
