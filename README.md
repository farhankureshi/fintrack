# FinTrack - Personal Finance Tracker

| Layer      | Tech                                              |
|------------|---------------------------------------------------|
| Frontend   | React 18 (Vite) + Tailwind CSS + Context API      |
| Backend    | Java 17, Spring Boot 3 REST API, JWT auth         |
| Database   | MongoDB (local or Atlas)                          |
| Charts     | Recharts (pie + bar)                              |
| Extras     | Axios, react-hot-toast, React Router, lucide icons |
| Deployment | Vercel (client) + Render/Railway (server)         |

```
fintrack/
  client/   React + Tailwind app   (npm)
  server/   Spring Boot API        (Maven, imports into Eclipse)
```

## Features
Register/login (JWT, BCrypt), protected routes, add/list/delete transactions (optimistic delete),
filters by type/category/date, pie + bar charts, Income/Expense/Balance cards, toasts,
loading states, responsive Tailwind UI, dark mode, CSV export.

## Run locally

### 1. Database
Install MongoDB Community (localhost:27017) or use a MongoDB Atlas URI.

### 2. Backend in Eclipse
1. File > Import > Maven > Existing Maven Projects > select the `server` folder.
2. Wait for dependencies; if errors show: right-click project > Maven > Update Project.
3. Run `FinanceTrackerApplication.java` > Run As > Java Application. API: http://localhost:8080
   (Atlas: Run Configurations > Environment > `MONGODB_URI`, `JWT_SECRET`.)

### 3. Frontend
Install Node.js 18+ (20 LTS recommended). In a terminal (Eclipse: Window > Show View > Terminal, or any shell):
```
cd client
npm install
npm run dev
```
Open http://localhost:5173. Vite proxies `/api` to the Spring Boot server, so no extra config.

## REST API (all /api/transactions routes need `Authorization: Bearer <token>`)
| Method | Endpoint                  | Description                              |
|--------|---------------------------|------------------------------------------|
| POST   | /api/auth/register        | Create account, returns JWT              |
| POST   | /api/auth/login           | Login, returns JWT                       |
| GET    | /api/transactions         | List (filters: type, category, from, to) |
| GET    | /api/transactions/summary | Totals + chart data (same filters)       |
| POST   | /api/transactions         | Add transaction                          |
| DELETE | /api/transactions/{id}    | Delete own transaction                   |

## Deployment
**Backend (Render):** New Web Service > connect repo > Root Directory `server` > Runtime Docker.
Environment variables: `MONGODB_URI` (Atlas), `JWT_SECRET` (long random text),
`CORS_ORIGINS` (your Vercel URL, e.g. https://fintrack.vercel.app).

**Frontend (Vercel):** Import repo > Root Directory `client` > Framework Vite.
Environment variable: `VITE_API_URL` = `https://<your-render-app>.onrender.com/api`.
`vercel.json` already handles React Router page refreshes.

Secrets (JWT secret, DB URI) live only in environment variables, never in the repo.
