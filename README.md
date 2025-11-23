# Vapi Portal

Vapi Portal is a full-stack reference application that showcases how to provision and manage AI voice agents built on top of [Vapi](https://vapi.ai/). The project contains:

- A **customer-facing portal** that lets end users initiate calls with an AI assistant directly in the browser.
- An **admin dashboard** for operations teams to monitor activity, manage phone numbers, upload knowledge-base files, and configure agents.

> **Directory layout**
>
> ```text
> vapi-portal/
> ├── client/   # React + Vite frontend
> └── server/   # Express REST API that proxies Vapi
> ```

## Requirements

- Node.js 18+ (LTS recommended)
- npm 9+
- Separate terminal windows for the frontend and backend (or use a process manager like `concurrently`).

## Installation

1. **Clone the repository** (or download the project sources).
2. **Install backend dependencies**:
   ```powershell
   cd vapi-portal/server
   npm install
   ```
3. **Install frontend dependencies**:
   ```powershell
   cd vapi-portal/client
   npm install
   ```

## Configuration

All configuration lives in the `.env` files inside each app folder so that parameters remain centralized per tier.

### Backend (`vapi-portal/server/.env`)
```env
PORT=5000
VAPI_BASE_URL=https://api.vapi.ai
VAPI_API_KEY=your_vapi_secret_key
```
- `PORT` controls the Express listener.
- `VAPI_BASE_URL` and `VAPI_API_KEY` are passed to the Axios client defined in `server/services/vapiService.js` to make authenticated calls to Vapi.

### Frontend (`vapi-portal/client/.env`)
```env
VITE_VAPI_PUBLIC_KEY=your_vapi_public_key
VITE_VAPI_ASSISTANT_ID=assistant_id_from_vapi
```
- `VITE_VAPI_PUBLIC_KEY` initializes the `@vapi-ai/web` SDK in `CustomerPortal.jsx`.
- `VITE_VAPI_ASSISTANT_ID` tells the customer widget which assistant to start.

> **Security note:** The `.env` files are gitignored. Create them locally and inject the real values through your deployment platform or secrets manager in production.

## Running locally

1. **Start the backend** (from `vapi-portal/server`):
   ```powershell
   npm run dev
   ```
   This launches Express with Nodemon on `http://localhost:5000` and makes the admin API available under `/api/admin`.

2. **Start the frontend** (from `vapi-portal/client`):
   ```powershell
   npm run dev
   ```
   Vite serves the React app on `http://localhost:5173` by default. The Vite dev server proxies any `/api/*` requests to the backend, so no extra CORS configuration is required in development.

## Available npm scripts

| Location | Script | Description |
|----------|--------|-------------|
| `vapi-portal/server` | `npm start` | Run Express without file watching. |
|  | `npm run dev` | Run Express with Nodemon for hot reloads. |
| `vapi-portal/client` | `npm run dev` | Start Vite in development mode. |
|  | `npm run build` | Generate a production build of the React app. |
|  | `npm run preview` | Preview the production build locally. |

## API surface (server)

| Method | Endpoint | Purpose |
|--------|----------|---------|
| `GET` | `/api/admin/dashboard` | Returns mock dashboard metrics (`activeCalls`, `totalMinutes`, `totalCost`). |
| `GET` | `/api/admin/phones` | Lists available phone numbers (mock data until Vapi integration is enabled). |
| `POST` | `/api/admin/phones` | Provisions a new phone number (stubbed response for now). |
| `POST` | `/api/admin/upload-kb` | Accepts a multipart upload for knowledge-base files (uses in-memory `multer`). |
| `POST` | `/api/admin/agent` | Placeholder for creating agents via Vapi. |

All endpoints live under `server/routes/adminRoutes.js` and are handled by `server/controllers/adminController.js`, which in turn call helpers in `server/services/vapiService.js` to communicate with the Vapi REST API.

## Frontend modules

- **`CustomerPortal.jsx`** – Polished landing page where users can toggle a live call with the configured assistant.
- **`Dashboard.jsx`** – Displays high-level KPIs using data from `/dashboard`.
- **`PhoneNumbers.jsx`** – Manage provisioned numbers and trigger new purchases.
- **`KnowledgeBase.jsx`** – Upload files that will later feed the assistant knowledge base.
- **`VoiceAgent.jsx`** – Configure assistant parameters (UI scaffold ready for deeper integration).

Routing is handled in `src/App.jsx` via React Router, with an `AdminLayout` that encapsulates the sidebar navigation and main content area.

## Deployment notes

- Keep `.env` values out of source control; use platform-specific secrets stores instead.
- Update the Vite proxy (`client/vite.config.js`) or reverse proxy rules to point `/api` traffic to your deployed backend URL.
- Consider adding HTTPS termination and authentication before exposing the admin panel publicly.

## Contributing

1. Fork and clone the repo.
2. Create a feature branch (`git checkout -b feature/my-change`).
3. Commit with clear messages and open a Pull Request when ready.

---

Questions or improvements? Please open an issue or start a discussion to keep the documentation up to date.
