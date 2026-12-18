# LearnSpace frontend

Publish lessons and track progress separately for each learner.

[Next.js page](src/app/page.jsx) · [Workspace](src/features/lessons/Workspace.jsx) · [Record view](src/features/lessons/Record.jsx) · [Form fields](src/features/lessons/config.mjs) · [API client](src/lib/api.mjs)

Start the [backend](../backend/README.md) first. In this folder, run the following commands with Node.js 24 or later.

~~~sh
npm ci
npm run dev
~~~

Open [localhost:3000](http://localhost:3000) and enter the workspace key. Use [.env.example](.env.example) to configure a different API host.
