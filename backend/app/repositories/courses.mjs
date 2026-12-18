import { db } from "../database/connection.mjs";
export function list(tenant) {
  return db
    .prepare("SELECT id,payload FROM courses WHERE tenant=? ORDER BY id")
    .all(tenant)
    .map((r) => ({ ...JSON.parse(r.payload), id: r.id }));
}
export function insert(tenant, data) {
  return db
    .prepare("INSERT INTO courses(tenant,payload) VALUES(?,?)")
    .run(tenant, JSON.stringify(data)).lastInsertRowid;
}
