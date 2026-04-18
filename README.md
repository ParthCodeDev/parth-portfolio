# Parth Nayak Portfolio

Full-stack personal portfolio built with React, Vite, Express, and MongoDB.

## Stack

- React 19 + Vite 8
- MUI + Tailwind CSS
- Redux Toolkit + Axios
- Node.js + Express + MongoDB (Mongoose)

## Scripts

```bash
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`.
Backend runs on `http://localhost:5000`.

## Environment

Copy `.env.example` into `.env` and adjust the values if needed.

If `MONGODB_URI` is not set, the backend serves the default portfolio content from in-memory seed data so the site still works locally. Once MongoDB is configured, updates become persistent.
