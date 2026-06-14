# MERN Basic App — Item Tracker

A minimal starter project showing how a React frontend, an Express/Node
backend, and MongoDB connect together. It's a simple "Item Tracker" where
you can add, list, and delete items, with everything stored in MongoDB.

```
mern-basic-app/
├── backend/   → Node.js + Express API + Mongoose (MongoDB)
└── frontend/  → React app (Vite)
```

## 1. Prerequisites

- Node.js (v18 or later recommended) and npm installed
- A MongoDB database, either:
  - running locally (e.g. via `mongod`), or
  - a free cluster on MongoDB Atlas (https://www.mongodb.com/atlas)

## 2. Backend setup

Open a terminal in the `backend/` folder:

```bash
cd backend
npm install
```

Create your environment file from the example:

```bash
cp .env.example .env
```

Open `.env` and set `MONGO_URI` to your connection string, e.g.

```
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/mern-basic-app
PORT=5000
```

Start the backend:

```bash
npm run dev
```

If everything is correct you should see:

```
MongoDB connected
Server running on port 5000
```

Visit http://localhost:5000/api/items in your browser — it should return
`[]` (an empty array) the first time.

## 3. Frontend setup

Open a **second** terminal in the `frontend/` folder:

```bash
cd frontend
npm install
npm run dev
```

Vite will print a local URL, usually http://localhost:5173. Open that in
your browser — you should see the "Item Tracker" page.

The frontend dev server proxies any request to `/api/...` to
`http://localhost:5000` (see `vite.config.js`), so the backend must be
running for the app to load data.

## 4. Using the app

- Type a name and quantity, then click "Add item" — this sends a `POST` to
  `/api/items`, which saves a new document in MongoDB.
- The list below is loaded with a `GET` to `/api/items`.
- "Delete" sends a `DELETE` to `/api/items/:id`.

## 5. How the pieces connect

```
React (Vite, port 5173)
   │  axios.get/post/delete("/api/items")
   ▼
Vite dev proxy  →  Express server (port 5000)
                       │
                       ▼
                    Mongoose
                       │
                       ▼
                    MongoDB
```

- `backend/server.js` — creates the Express app, connects to MongoDB using
  `MONGO_URI`, and mounts the `/api/items` routes.
- `backend/models/Item.js` — defines the shape of an item document
  (`name`, `quantity`, timestamps).
- `backend/routes/items.js` — the CRUD endpoints (`GET`, `POST`, `DELETE`).
- `frontend/src/App.jsx` — fetches/adds/deletes items using `axios` and
  renders the list.

## 6. Building for production

```bash
cd frontend
npm run build
```

This creates `frontend/dist/`, a folder of static files you can serve with
any static host, or have Express serve directly (a common next step once
you're ready to deploy both together).

## 7. Next steps

- Add an "edit" endpoint (`PUT /api/items/:id`) and form.
- Add validation/error messages for empty or invalid input.
- Add user authentication (e.g. JWT) if items should belong to specific
  users.
- Deploy the backend (e.g. Render, Railway) and frontend (e.g. Vercel,
  Netlify), pointing the frontend's API calls at your deployed backend URL.
