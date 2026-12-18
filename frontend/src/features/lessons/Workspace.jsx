"use client";
import { useState } from "react";
import Editor from "../../components/Editor";
import Record from "./Record";
import config from "./config.mjs";
import { request } from "../../lib/api.mjs";
import { matches, dollars } from "../../lib/display.mjs";
const { name, heading, blurb, groupFields, fields, question } = config;
export default function Workspace() {
  const [key, setKey] = useState(""),
    [data, setData] = useState(null),
    [id, setId] = useState(null),
    [error, setError] = useState(""),
    [busy, setBusy] = useState(false),
    [filter, setFilter] = useState(""),
    [answer, setAnswer] = useState(null),
    [query, setQuery] = useState(""),
    [draft, setDraft] = useState({});
  const active = data?.groups.find((g) => g.id === id) || data?.groups[0];
  const admin = data?.role === "admin";
  const rows =
    data?.rows.filter((r) => r.parentId === active?.id && matches(r, filter)) ||
    [];
  async function run(fn) {
    setBusy(true);
    setError("");
    try {
      await fn();
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    } finally {
      setBusy(false);
    }
  }
  function select(id) {
    setId(id);
    setAnswer(null);
    setFilter("");
    setQuery("");
    setDraft({});
  }
  function save(path, input, method = "POST") {
    return run(async () => {
      const result = await request(key, path, method, input);
      setData(result);
      setAnswer(null);
      if (path === "courses") select(result.createdId);
      if (method === "POST") {
        setFilter("");
        setDraft({});
      }
    });
  }
  return (
    <main>
      <nav>
        <strong>
          <i>{name[0]}</i>
          {name}
        </strong>
        {data ? (
          <>
            <span>
              {data.workspace} · {data.role}
            </span>
            <button className="quiet" onClick={() => location.reload()}>
              Sign out
            </button>
          </>
        ) : (
          <span>Workspace access</span>
        )}
      </nav>
      <header>
        <small>Online learning management</small>
        <h1>{heading}</h1>
        <p>{blurb}</p>
      </header>
      {error && <p role="alert">{error}</p>}
      {!data ? (
        <form
          className="login panel"
          onSubmit={(e) => {
            e.preventDefault();
            run(async () => setData(await request(key, "workspace")));
          }}
        >
          <h2>Open your workspace</h2>
          <label>
            Workspace key
            <input
              type="password"
              required
              value={key}
              onChange={(e) => setKey(e.target.value)}
            />
          </label>
          <button disabled={busy}>Continue</button>
          <p>Use the key issued by your workspace administrator.</p>
        </form>
      ) : (
        <>
          <div className="tabs">
            {data.groups.map((g) => (
              <button
                key={g.id}
                disabled={busy}
                aria-pressed={active.id === g.id}
                onClick={() => select(g.id)}
              >
                {g.title}
              </button>
            ))}
          </div>
          {active && (
            <section className="stats">
              {Object.entries(active.metrics).map(([k, v]) => (
                <article key={k}>
                  <small>{k}</small>
                  <b>{v}</b>
                </article>
              ))}
            </section>
          )}
          <section className="grid">
            <div>
              {active ? (
                <>
                  <section className="panel">
                    <div className="bar" />
                    <h2>{active.title}</h2>
                    <p>Instructor · {active.instructor}</p>
                    <progress
                      max="100"
                      value={parseInt(active.metrics.progress)}
                    />
                    <input
                      aria-label="Filter lessons"
                      placeholder="Filter lessons…"
                      value={filter}
                      onChange={(e) => setFilter(e.target.value)}
                    />
                    {rows.length === 0 && <p>No matching lessons.</p>}
                    {rows.map((r) => (
                      <Record
                        key={r.id}
                        row={r}
                        busy={busy}
                        canEdit={true}
                        update={(input) => save("lessons", input, "PATCH")}
                      />
                    ))}
                  </section>
                  <section className="panel">
                    <h2>Course tutor</h2>
                    <p>
                      Questions and selected lessons are shared with OpenRouter.
                      Check the sources before acting.
                    </p>
                    <textarea
                      aria-label="Question"
                      value={query}
                      placeholder={question}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                    <button
                      disabled={!query.trim() || busy}
                      onClick={() =>
                        run(async () =>
                          setAnswer(
                            await request(key, "ask", "POST", {
                              parentId: active.id,
                              question: query,
                            }),
                          ),
                        )
                      }
                    >
                      Ask assistant
                    </button>
                    {answer && (
                      <div aria-live="polite">
                        <p>{answer.answer}</p>
                        {answer.sources?.map((s) => (
                          <blockquote key={s.ref}>
                            [{s.ref}] {s.label}
                          </blockquote>
                        ))}
                      </div>
                    )}
                  </section>
                </>
              ) : (
                <section className="panel">
                  <h2>No courses yet</h2>
                  <p>
                    {admin
                      ? "Create your first course to get started."
                      : "Ask an administrator to add a course."}
                  </p>
                </section>
              )}
            </div>
            {admin && (
              <aside>
                {active && (
                  <Editor
                    key={active.id + JSON.stringify(draft)}
                    draft={draft}
                    fields={fields}
                    label="Add lesson"
                    busy={busy}
                    onSave={(input) =>
                      save("lessons", { ...input, parentId: active.id })
                    }
                  />
                )}
                <Editor
                  fields={groupFields}
                  label="Create course"
                  busy={busy}
                  onSave={(input) => save("courses", input)}
                />
              </aside>
            )}
          </section>
        </>
      )}
    </main>
  );
}
