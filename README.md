# TaskFlow — MERN To-Do App

Full MERN stack to-do app: multiple lists, add/edit/delete tasks, mark complete, and set due date + time.

## Structure
```
todo-app/
  backend/    Express + Mongoose API
  frontend/   React (Vite) client
```

## Backend setup
```bash
cd backend
npm install
cp .env.example .env      # edit MONGO_URI if needed
npm run dev                # nodemon, http://localhost:5000
```

Requires a running MongoDB instance (local `mongod` or Atlas connection string in `.env`).

## Frontend setup
```bash
cd frontend
npm install
npm run dev                 # http://localhost:5173
```

If your backend runs on a different URL, create `frontend/.env` with:
```
VITE_API_URL=http://localhost:5000/api
```

## API summary

**Lists**
| Method | Route | Description |
|---|---|---|
| GET | /api/lists | Get all lists |
| POST | /api/lists | Create list `{ name, color }` |
| PUT | /api/lists/:id | Update list |
| DELETE | /api/lists/:id | Delete list + its tasks |

**Tasks**
| Method | Route | Description |
|---|---|---|
| GET | /api/tasks?listId= | Get tasks (optionally by list) |
| POST | /api/tasks | Create task `{ list, title, notes, dueDate, priority }` |
| PUT | /api/tasks/:id | Edit task |
| PATCH | /api/tasks/:id/toggle | Toggle completed |
| DELETE | /api/tasks/:id | Delete task |

`dueDate` is a single ISO datetime string — the frontend splits it into separate date/time inputs and recombines on save.

## Features
- Multiple lists (sidebar), "All Tasks" view across lists
- Add / edit / delete tasks
- Mark complete (toggle)
- Due date + time with overdue highlighting
- Priority levels (low/medium/high)
- Optimistic UI update on toggle

## Notes for extending
- Add auth (JWT) by adding a `user` field to `List`/`Task` and a `users` route, matching the pattern from your Kodera project's auth setup.
- Add drag-and-drop reordering with `@dnd-kit/core` if needed.
- Add recurring tasks by storing a `recurrence` rule and generating instances server-side.
