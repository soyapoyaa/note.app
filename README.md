# Note App — REST API + Interface

A to-do/task application: Express + MongoDB backend with full CRUD, a global error handler, and a built-in browser interface.

## Structure

```
note.app/
├── server/
│   ├── middleware/
│   │   ├── ApiError.js         # custom error class (statusCode + message)
│   │   ├── asyncHandler.js     # wraps routes, forwards errors to next(err)
│   │   └── errorHandler.js     # global error handler, registered last
│   ├── models/
│   │   └── Note.js             # schema: title, description, isCompleted, dueDate, timestamps
│   ├── routes/
│   │   └── NoteRoute.js        # all 5 REST endpoints + PATCH
│   ├── public/
│   │   └── index.html          # build interface — served at http://localhost:4000
│   ├── index.js                 # entry point: middleware, static hosting, DB connect, routes
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
├── postman/
│   └── note-app.postman_collection.json
├── api.http
└── DATABASE_SETUP.md
```

## Endpoints (`/api/tasks`)

| Method      | Path              | Description                             |
|-------------|-------------------|------------------------------------------|
| POST        | `/api/tasks`       | Create a task (400 if title missing)    |
| GET         | `/api/tasks`       | Get all tasks (`?completed=true/false`) |
| GET         | `/api/tasks/:id`   | Get one task (404 if not found)          |
| PUT / PATCH | `/api/tasks/:id`   | Update a task (404 if not found)         |
| DELETE      | `/api/tasks/:id`   | Delete a task (404 if not found)         |

## Quick Start

See `DATABASE_SETUP.md` for full setup. Short version:

```bash
cd server
npm install
cp .env.example .env   # then edit MONGO_URI if needed
node index.js
```

Then open `http://localhost:4000` for the interface, or use the Postman collection / `api.http` file to test the API directly.

## What changed from the uploaded version

- `MiddleWare/` renamed to `middleware/` (lowercase) — matches the `require('./middleware/...')` paths in the code exactly. The mismatch worked on Windows only by accident; it would have broken on Linux/Mac or once cloned from GitHub.
- Added `server/public/index.html` — a working browser interface, wired to your actual `/api/tasks` endpoint and `description`/`isCompleted` fields.
- Added `express.static` in `index.js` to serve that interface.
- Removed `Postman (x64).exe` (an installer, not source code) and the nested `.git` repo that was accidentally sitting inside `server/note.app/` — that would have broken `git add` when pushing to GitHub.
- Added `.gitignore`, `package.json` scripts, and the Postman/`.http`/setup docs to round out the assignment deliverables.
