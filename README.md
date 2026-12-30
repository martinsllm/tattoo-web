# tattoo-web

Front-end em React (Vite + TypeScript) para consumir a API [`api_tattoo`](../api_tattoo).

## Stack (instalada)

- React 19 + Vite + TypeScript
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router
- TanStack Query

Router e Query ainda não estão configurados no app — só as dependências.

## Começar

```bash
cp .env.example .env
npm install
npm run dev
```

Abre em [http://localhost:5173](http://localhost:5173).

## CORS na API

No `.env` do Laravel, inclua o origin do Vite:

```env
CORS_ALLOWED_ORIGINS=http://localhost:5173
```

## Scripts

| Comando        | Uso              |
|----------------|------------------|
| `npm run dev`  | desenvolvimento  |
| `npm run build`| build produção   |
| `npm run preview` | preview do build |
| `npm run lint` | oxlint           |