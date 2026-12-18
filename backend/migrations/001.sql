PRAGMA foreign_keys = ON;
CREATE TABLE IF NOT EXISTS members (digest TEXT PRIMARY KEY, tenant TEXT NOT NULL, role TEXT NOT NULL CHECK(role IN ('admin','viewer')));
CREATE TABLE IF NOT EXISTS history(tenant TEXT,member TEXT,question TEXT,answer TEXT,created TEXT DEFAULT CURRENT_TIMESTAMP);
CREATE TABLE IF NOT EXISTS courses (id INTEGER PRIMARY KEY, tenant TEXT NOT NULL, payload TEXT NOT NULL CHECK(json_valid(payload)), UNIQUE(tenant,id));
CREATE TABLE IF NOT EXISTS lessons (id INTEGER PRIMARY KEY, tenant TEXT NOT NULL, course_id INTEGER NOT NULL, payload TEXT NOT NULL CHECK(json_valid(payload)), status TEXT NOT NULL, created TEXT DEFAULT CURRENT_TIMESTAMP, FOREIGN KEY(tenant,course_id) REFERENCES courses(tenant,id));
CREATE INDEX IF NOT EXISTS lesson_lookup ON lessons(tenant,course_id,id);
CREATE TABLE IF NOT EXISTS progress (member TEXT REFERENCES members(digest), lesson INTEGER REFERENCES lessons(id), status TEXT NOT NULL, PRIMARY KEY(member,lesson));
CREATE TABLE IF NOT EXISTS seed_log(tenant TEXT PRIMARY KEY);
