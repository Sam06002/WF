# WhisperFeed

WhisperFeed is a pseudonymous workplace timeline for one office. The current prototype uses fictional aliases and in-memory posts. You can post, like and reply inline. Refreshing the page resets the feed.

## Run the local preview

Use Node.js 22.13 or newer and npm. From the repository root, run:

```sh
npm ci
npm run dev
```

Open [the local home feed](http://localhost:3000/home). The root redirects there. The preview requires no database or environment variables. Legacy login and signup screens use demonstration logic. The database schema and migration are implemented; the preview is not connected to persistent data yet. Real employee authentication is planned work.

## Verify the project

```sh
npm ci && npm run build && npm run lint && npm test
```

The app uses Next.js App Router, React, TypeScript and Tailwind CSS. ESLint checks the source and Vitest runs the tests. The production build deliberately returns 404 for the development-only home feed.

GitHub Actions runs the same checks on pushes to `main`, using Node 22 and a disposable PostgreSQL 17 instance. No production credentials are needed. Development uses one branch (`main`); see [status](tasks/STATUS.md) for current progress.

See the [architecture](docs/ARCHITECTURE.md) and [task list](tasks/todo.md) for the pilot scope.
