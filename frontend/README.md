# StudyNotes AI Frontend

This is a React + Vite + TailwindCSS single-page application for the StudyNotes AI project.

## Setup

```bash
cd frontend
npm install
npm run dev
```

The development server runs on `http://localhost:3000` and proxies requests to the backend at `http://127.0.0.1:8000`.

## Features

- Paste your lesson or transcript
- Generate structured notes via `/api/generate-notes`
- Generate a quiz (QCM) via `/api/generate-quiz`
- Tabs to switch between Notes, Quiz, Flashcards, Plan, Questions (other tabs stubbed)
- Quiz interface with selectable answers and explanations
- Responsive, clean UI inspired by Apple/Notion
- Loading spinners and error handling

## Build

To build for production:

```bash
npm run build
```