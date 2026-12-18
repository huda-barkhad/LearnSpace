import { db } from "../../database/connection.mjs";
const decode = (r) => ({
  ...JSON.parse(r.payload),
  id: r.id,
  created: r.created,
});
export const list = (tenant) =>
  db
    .prepare("SELECT * FROM documents WHERE tenant=? ORDER BY id DESC")
    .all(tenant)
    .map(decode);
export function insert(tenant, data) {
  const { lastInsertRowid: id } = db
    .prepare("INSERT INTO documents(tenant,payload) VALUES(?,?)")
    .run(tenant, JSON.stringify(data));
  const save = db.prepare("INSERT INTO chunks VALUES(?,?,?,?)");
  data.text
    .match(/[\s\S]{1,650}/gu)
    .forEach((chunk, i) => save.run(tenant, id, i + 1, chunk));
  return id;
}
export const passages = (tenant) =>
  db
    .prepare("SELECT source,part,passage FROM chunks WHERE tenant=?")
    .all(tenant);
