# QuickFix

QuickFix is a starter MERN application for a customer complaint management system. This Phase 1 scaffold includes a Vite/React landing page, an Express API, and optional MongoDB Atlas connectivity. Complaint workflows and authentication are not included.

## Requirements

- Node.js 20.19 or newer
- npm
- A MongoDB Atlas connection string (optional for the API health endpoint)

## Setup

Install dependencies separately:

```powershell
npm install --prefix client
npm install --prefix server
```

Create the local environment file from the example, then replace `your_mongodb_connection_string` with your own MongoDB Atlas connection string:

```powershell
Copy-Item server/.env.example server/.env
```

Do not commit `server/.env`; it is ignored by Git. `CLIENT_URL` should match the frontend origin.

Start the backend and frontend in separate terminals from the project root:

```powershell
npm run dev:server
npm run dev:client
```

The API listens on port 5000 and the Vite app on port 5173. The landing page requests `http://localhost:5000/`. The backend does not listen until MongoDB connects successfully; MongoDB connection errors are logged by the backend.

## Phase 2 backend validation

The backend uses CommonJS for server, models, controllers, routes, and middleware. It starts only after `MONGODB_URI` connects successfully.

Run the schema and route smoke tests:

```powershell
npm run test:phase2 --prefix server
```
