# SaaS Landing + Auth + Dashboard (Frontend Project)

A **modern SaaS web application** featuring a carefully implemented **Figma-based landing experience**, a **secure client-side authentication flow**, and a **dynamic dashboard powered by the JSONPlaceholder API.**

---

## Live Demo

[Live Demo (Coming Soon)](https://your-live-demo-link-here.com)

---

## Tech Stack

- **React (Vite)** _(can be adapted to Next.js architecture)_
- **Tailwind CSS**
- **LocalStorage** (auth session + user settings persistence)
- **JSONPlaceholder API** (users data)

---

## Setup Instructions

### 1) Clone

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

### 2) Install

```bash
npm install
```

### 3) Run (Development)

```bash
npm run dev
```

### 4) Build

```bash
npm run build
```

---

## Features Checklist

- ✅ **Landing Page**: Figma-oriented section flow, visual fidelity focus, hover/focus interactions
- ✅ **Auth**: fake auth using localStorage token + protected routes
- ✅ **Dashboard Summary**: key metrics derived from users data
- ✅ **Users Page**: search (name/email), sort (A–Z/Z–A), client-side pagination, detail modal
- ✅ **Settings**: profile settings + theme toggle + persistence in localStorage
- ✅ **Project Quality**: reusable UI primitives, structured layout system, loading/error/empty states, accessibility basics

---

## Screenshots

**Full Page Screenshots**

![Landing Page – Full Page](./screenshots/landing.png)
![Dashboard – Full Page](./screenshots/dashboard.png)
![Users – Full Page](./screenshots/users.png)
![Settings – Full Page](./screenshots/settings.png)

---

## Architecture & Tradeoffs

- **Why fake auth:**  
  Chosen to demonstrate route protection, login/signup UX, and auth state handling without requiring backend setup for shortlisting scope.

- **Why client-side pagination:**  
  API payload is small and ideal for frontend-only pagination logic, improving implementation speed and keeping UX responsive.

- **Why localStorage:**  
  Enables lightweight persistence for auth/session and user preferences across refreshes without server complexity.

- **Component structure:**  
  Organized by domain (`sections`, `layout`, `routing`, `ui`, `pages`, `hooks`, `utils`) to keep concerns separated and review-friendly.

- **UI primitives:**  
  Shared primitives (`Button`, `Input`, `Select`, `Card`, `Modal`, `Loading/Error/Empty`) enforce consistency and reduce duplication.

---

## Folder Structure

```text
.
├── public/
├── screenshots/
├── src/
│   ├── assets/
│   │   ├── icons/
│   │   └── images/
│   ├── components/
│   │   ├── auth/
│   │   ├── layout/
│   │   ├── routing/
│   │   ├── sections/
│   │   └── ui/
│   ├── hooks/
│   ├── pages/
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## Accessibility Notes

- Semantic page landmarks and section labeling are used where appropriate.
- Keyboard focus visibility is implemented for interactive controls.
- Form fields include labels and validation messaging.
- Modal supports keyboard close (`Escape`) and overlay dismissal.
- Status, loading, and error feedback use assistive-friendly roles/ARIA patterns.
