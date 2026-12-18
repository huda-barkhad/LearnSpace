# LearnSpace

**Online learning management SaaS**

Publish courses, study lessons and track each learner’s progress independently.

![Backend](https://github.com/huda-barkhad/LearnSpace/actions/workflows/backend-ci.yml/badge.svg) ![Frontend](https://github.com/huda-barkhad/LearnSpace/actions/workflows/frontend-ci.yml/badge.svg)

## Explore LearnSpace

[Frontend](frontend/src/features/lessons/) · [Backend](backend/app/) · [Controllers](backend/app/controllers/) · [Routes](backend/app/routes/) · [Models](backend/app/models/) · [Services](backend/app/services/) · [API reference](docs/api.md)

**Follow a request**

[routes/lessons.mjs](backend/app/routes/lessons.mjs) → [controllers/lessons.mjs](backend/app/controllers/lessons.mjs) → [services/lessons.mjs](backend/app/services/lessons.mjs) → [repositories/lessons.mjs](backend/app/repositories/lessons.mjs)

## What you can do

- Create courses with named instructors and ordered text lessons.
- Track study time and personal completion percentages.
- Ask a tutor about the selected course and check the cited lessons.

## Try it locally

Install Node.js 24+ with npm. In one terminal, run the following from the project root.

~~~sh
cd backend
npm run provision -- demo admin
npm run seed -- demo
npm start
~~~

Save the generated key privately. The optional seed imports three courses and twelve lessons once per workspace. In a second terminal, start the frontend from the project root.

~~~sh
cd frontend
npm ci
npm run dev
~~~

Open [localhost:3000](http://localhost:3000) and enter the key. Use a fresh workspace name instead of demo for an empty workspace. To add a learner, run npm run provision -- demo viewer inside backend.

## Walkthrough

Create a course and add two lessons. Sign in with a learner key and mark one lesson Completed. That learner sees 50% progress. A second learner starts at zero.

## How it works

| Layer | Implementation |
|---|---|
| UI | Next.js App Router, React, feature components |
| API | Node.js REST, controllers, role checks, validation |
| Storage | SQLite, tenant-scoped repositories, migrations |
| Assistant | Optional OpenRouter integration with scoped citations |
| Tests | Node test runner, Playwright, GitHub Actions |

Copy [backend/.env.example](backend/.env.example) to backend/.env for optional AI. Set OPENROUTER_API_KEY and AI_DEFAULT_MODEL. The server sends selected records and questions to OpenRouter only on request. Keep keys private and use fictional data.

## Checks

~~~sh
npm test --prefix backend
npm test --prefix frontend
npm run build --prefix frontend
npm install --no-save @playwright/test@1.66.1
npx playwright install chromium
npx playwright test
~~~

Stop local servers before browser tests and use a disposable database. CI builds and tests both layers.

## Sample scope

Lessons are text-based. A workspace key grants access to the entire course library. No video hosting, graded exams or certificates. This learning project uses operator-issued workspace keys. Add rate limits, credential rotation and backups before production use.

**Demo timeline · July – September 2026.** The [sample records](backend/fixtures/lessons.json) use fictional dates. Commits labeled Sample timeline have matching simulated author dates for the contribution calendar. Git retains the actual commit timestamps.

[Specification](docs/system-spec.md) · [Architecture](docs/architecture.md) · [Database](docs/database.md) · [API](docs/api.md) · [License](LICENSE)
