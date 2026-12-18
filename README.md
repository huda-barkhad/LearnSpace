# LearnSpace

**Online learning management SaaS · JavaScript code samples**

![Client tests](https://github.com/huda-barkhad/LearnSpace/actions/workflows/frontend-ci.yml/badge.svg) ![Backend tests](https://github.com/huda-barkhad/LearnSpace/actions/workflows/backend-ci.yml/badge.svg)

Publish courses with short text lessons and keep study progress separate for every learner key. The sample distinguishes the percentage of lessons completed from the estimated study time still required.

This repository contains a headless JavaScript client and a Node.js REST API. The examples run from the command line. There are no web pages, CSS files or visual components.

[Client source](frontend/src/) · [Examples](frontend/examples/) · [Backend](backend/app/) · [Controllers](backend/app/controllers/) · [Routes](backend/app/routes/) · [OpenAPI](backend/openapi.json)

## Run the sample

Use Node.js 24 or later. Run the following from the repository root. The sample uses only built-in modules and fictional data. It does not require an install step, account, API key or server.

~~~sh
npm run sample --prefix frontend
~~~

The [offline script](frontend/examples/offline.mjs) reads twelve records across three courses. It validates the data, groups records by parent ID and prints a JSON array. Here is the first object from that output.

~~~json
{
  "course": "Accessible interfaces",
  "completed": 0,
  "percent": 0,
  "remainingMinutes": 38,
  "nextLesson": "Semantic markup"
}
~~~

Each report belongs to one course. The first unfinished lesson follows fixture order. Set all lesson states to Completed in a local copy to see nextLesson become null.

## Business rules

1. A course has an instructor. Each lesson contains a title, text and an estimated duration between 1 and 999 minutes.
2. The API stores progress by member digest and lesson ID. A second key for the same workspace gets an independent learning history.
3. The report returns the next unfinished lesson, the percentage completed and how many estimated minutes remain.

> Example: finishing a five-minute introduction before a fifteen-minute exercise gives 50% completion with fifteen minutes left.

Allowed lesson states are **Not started**, **Studying**, **Completed**. The sample accepts any listed destination. The server validates each change and checks the caller’s workspace.

## Follow a complete example

An instructor creates a course and publishes a lesson. The example marks it complete under the current key. Use a second key to test how progress stays isolated.

The [client-to-API test](tests/client-api.test.mjs) runs this sequence against an in-memory database. It opens a temporary port and closes it when the test ends.

~~~sh
node --test tests/client-api.test.mjs
~~~

To issue real writes against a local test workspace, start the backend as described below. Set WORKSPACE_KEY in your process environment and save this snippet as a local .mjs file in the repository root. Every execution creates new records.

~~~js
import { connect } from "./frontend/src/index.mjs";

const api = connect({ key: process.env.WORKSPACE_KEY });
const parent = await api.createCourse({
  "title": "Accessible interfaces",
  "instructor": "Amina"
});
const record = await api.addLesson({
  parentId: parent.createdId,
  ...{
    "title": "Semantic markup",
    "minutes": "5",
    "content": "Use headings in order so readers can navigate a page by section."
  }
});
const result = await api.changeStatus({
  id: record.createdId,
  status: "Completed"
});
console.log(result.groups.find(g => g.id === parent.createdId).metrics);
~~~

## Where to read the code

| Question | Start here |
| --- | --- |
| How is a course validated? | [Client validator](frontend/src/features/courses/validate.mjs) and [API model](backend/app/models/course.mjs) |
| How are lessons selected? | [Selectors](frontend/src/features/lessons/selectors.mjs) |
| Where is the progress report calculated? | [Client report](frontend/src/features/lessons/progress.mjs) and [server metrics](backend/app/services/analytics.mjs) |
| What happens after an API call? | [Client service](frontend/src/services/lessons.mjs) and [workspace store](frontend/src/stores/workspace.mjs) |
| How are database reads scoped? | [Repository](backend/app/repositories/lessons.mjs) and [schema](backend/migrations/001.sql) |

### Request path

[Lesson service](frontend/src/services/lessons.mjs) → [router](backend/app/routes/index.mjs) → [controller](backend/app/controllers/lessons.mjs) → [business service](backend/app/services/lessons.mjs) → [SQLite repository](backend/app/repositories/lessons.mjs)

The API derives the workspace from the bearer key. A request body cannot select another workspace. Successful writes return a new snapshot. A failed write leaves the previous client snapshot untouched.

## Run the API locally

From the repository root, use a terminal to provision a disposable administrator key, seed the workspace and start the server.

~~~sh
cd backend
npm run provision -- demo admin
npm run seed -- demo
npm start
~~~

Keep the generated key private. The seed runs once per workspace and can be skipped to start empty. The default database is learnspace.sqlite in the backend working directory. The server binds to 127.0.0.1 on port 4000.

In another terminal at the repository root, supply the key as WORKSPACE_KEY and run the read-only example.

~~~sh
npm run live --prefix frontend
~~~

| Role | Permissions |
| --- | --- |
| Admin | Create courses, add lessons and change lesson status. |
| Viewer | Read courses and lessons and change personal progress only. |

Create a second key with npm run provision -- demo viewer from the backend directory. Each key has its own completion history.

## REST endpoints

| Method | Path | Purpose |
| --- | --- | --- |
| GET | /health | Check the server without credentials. |
| GET | /api/v1/workspace | Read the current workspace and calculated metrics. |
| POST | /api/v1/courses | Create a course and return its ID. |
| POST | /api/v1/lessons | Add a lesson using parentId. |
| PATCH | /api/v1/lessons | Change a status using id and status. |
| POST | /api/v1/ask | Ask a question about one course. |

### Optional assistant

The ordinary report, state transitions and tests require no model. For an assistant request, copy [backend/.env.example](backend/.env.example) to backend/.env and configure OPENROUTER_API_KEY and AI_DEFAULT_MODEL. The backend sends selected workspace records and a question to OpenRouter. It validates returned reference IDs and stores the exchange locally. Use fictional records and never commit credentials.

## Verify the project

~~~sh
npm test --prefix frontend
npm test --prefix backend
node --test tests/client-api.test.mjs
~~~

The client suite covers validation, reporting, denied requests and snapshot isolation. The API suite checks role boundaries, malformed inputs and workspace isolation. The integration test uses a real local HTTP server. [Client CI](.github/workflows/frontend-ci.yml) and [backend CI](.github/workflows/backend-ci.yml) run on pushes and pull requests.

## Troubleshooting

| Symptom | Check |
| --- | --- |
| Missing workspace key | Run the offline sample, or provide WORKSPACE_KEY to the live script. |
| Connection refused | Start the API and check API_URL and PORT. |
| HTTP 401 or 403 | Verify the key belongs to this database and has the required role. |
| HTTP 404 on a record | Check the ID against the current workspace snapshot. |
| Empty report | Seed the same workspace that issued the key, or add lessons manually. |

## Scope and sample data

Lessons are text-based. A workspace key grants access to the entire course library. No video hosting, graded exams or certificates. The sample uses operator-issued keys. Production use would require key rotation, rate limiting, backups and a retention policy.

**Demo timeline · July – September 2026.** The [sample records](backend/fixtures/lessons.json) use fictional dates. Commits labeled Sample timeline have matching simulated author dates for the contribution calendar. Git retains the actual commit timestamps.

[Specification](docs/system-spec.md) · [Architecture](docs/architecture.md) · [Database](docs/database.md) · [API](docs/api.md) · [License](LICENSE)
