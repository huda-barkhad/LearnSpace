# LearnSpace client samples

Plain JavaScript modules for working with courses and lessons. The folder contains source code, executable examples and tests. There is no browser entry point, rendering framework or build step.

## Start with a report

From this directory, run these commands with Node.js 24 or later.

~~~sh
npm run sample
npm test
~~~

[offline.mjs](examples/offline.mjs) reads fictional [lessons](../backend/fixtures/lessons.json) and returns a JSON report for each course. It does not need credentials, a database or a network connection.

## Read the source

~~~text
frontend/
├── examples/                  Offline report and read-only API script
├── src/
│   ├── config/                Versioned API resource names
│   ├── constants/             Accepted lesson states
│   ├── features/
│   │   ├── courses/         Course validation
│   │   └── lessons/         Filters, input checks and progress calculations
│   ├── services/              HTTP transport and domain operations
│   ├── stores/                In-memory workspace snapshots
│   ├── utils/                 Fixture conversion
│   ├── validators/            Shared input constraints
│   └── index.mjs              Public module exports
└── tests/                     Client and business-rule tests
~~~

| File | Responsibility |
| --- | --- |
| [Public exports](src/index.mjs) | Import the client, selectors, statuses and summary functions. |
| [Course checks](src/features/courses/validate.mjs) | Validate the parent fields before a request. |
| [Lesson checks](src/features/lessons/validate.mjs) | Check input and allowed state changes. |
| [Selectors](src/features/lessons/selectors.mjs) | Select one course by ID and search by text. |
| [Progress calculation](src/features/lessons/progress.mjs) | Derive the report from the selected records. |
| [Service](src/services/lessons.mjs) | Run REST operations and update local state after success. |
| [Store](src/stores/workspace.mjs) | Copy snapshots and unsubscribe listeners when no longer needed. |

## How the calculation works

- A course has an instructor. Each lesson contains a title, text and an estimated duration between 1 and 999 minutes.
- The API stores progress by member digest and lesson ID. A second key for the same workspace gets an independent learning history.
- The report returns the next unfinished lesson, the percentage completed and how many estimated minutes remain.
- Example: finishing a five-minute introduction before a fifteen-minute exercise gives 50% completion with fifteen minutes left.

## Read a running API

Start the [backend](../backend/README.md). Set WORKSPACE_KEY in the process environment and run npm run live. The script reads one workspace and prints reports. API_URL defaults to http://127.0.0.1:4000. Use HTTPS for remote endpoints. The client refuses redirects.

See the [main guide](../README.md) for a write example and the [integration test](../tests/client-api.test.mjs) for an isolated run.
