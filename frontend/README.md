# Research AI Frontend

A simple, ChatGPT-inspired React interface for the LangGraph research assistant backend.

## Requirements
- Node.js 18+
- Your backend running on `http://localhost:8000` (or another configured port)

## Run locally

```bash
npm install
cp .env.example .env
npm run dev
```

On Windows PowerShell, copy the environment file with:

```powershell
Copy-Item .env.example .env
```

If your backend uses another port, update `.env`:

```env
VITE_API_URL=http://localhost:8000
```

## Backend API expected

- `GET /health`
- `POST /chat` with `{ "query": "..." }`

The chat service supports a string response and LangChain-style text block arrays, including the response shape shared in the project conversation.

## CORS
If the frontend (usually port 5173) cannot call the backend (port 8000), enable CORS in Express for the Vite origin. For local development, allow `http://localhost:5173`.

Do not put backend API keys in the frontend `.env` file. Keep them in the backend environment only.
