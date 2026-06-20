# AI & Robotics Summer Workshop — Landing Page

A submission for the GEMA Education Tech "Workshop Landing Page" assignment: a
responsive React + TypeScript + Tailwind landing page for Kidrove's *AI & Robotics
Summer Workshop*, plus a small Express.js API that accepts registrations.

```
workshop-landing/
├── frontend/   React + TypeScript + Tailwind (Vite)
├── backend/    Express.js API (POST /api/enquiry)
└── SUBMISSION_NOTE.md   draft of the 100–150 word note the assignment asks for
```

## 1. Run it locally

### Backend (start this first)
```bash
cd backend
cp .env.example .env   # optionally paste a MongoDB URI into MONGODB_URI
npm install
npm run dev             # http://localhost:5000
```
Without a `MONGODB_URI`, the API still works — it just stores submissions in memory
instead of a database (MongoDB is "optional but preferred" per the brief).

### Frontend
```bash
cd frontend
npm install
npm run dev              # http://localhost:5173
```
The dev server proxies `/api/*` to `http://localhost:5000`, so the registration form
works out of the box against your local backend.

## 2. Push to GitHub

```bash
cd workshop-landing
git init
git add .
git commit -m "Initial commit: AI & Robotics workshop landing page"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```
Keep commits clean/atomic if you have time, e.g. separate commits for
`frontend scaffold`, `hero + details sections`, `FAQ + registration form`,
`backend API`.

## 3. Deploy

**Frontend → Vercel (recommended) or Netlify**
- Import the GitHub repo, set the project root to `frontend`.
- Build command: `npm run build` · Output directory: `dist`.
- Add an environment variable `VITE_API_URL` pointing at your deployed backend,
  e.g. `https://your-backend.onrender.com/api/enquiry`.

**Backend → Render, Railway, or Cyclic** (Express needs a long-running Node host;
Vercel/Netlify are best for the static frontend)
- Root directory: `backend` · Build command: `npm install` · Start command: `npm start`.
- Set `MONGODB_URI` (e.g. a free MongoDB Atlas cluster) and `CORS_ORIGIN` to your
  deployed frontend URL.

Once both are live, update `VITE_API_URL` on the frontend host to the live backend
URL and redeploy the frontend.

## What's included (per the assignment brief)

- **Hero section** — workshop title, short description, "Enroll Now" CTA
- **Workshop details** — age group, duration, mode, fee, start date
- **Learning outcomes** — 6 points (brief asked for a minimum of 5)
- **FAQ section** — 5 questions (brief asked for a minimum of 3)
- **Registration form** — name, email, phone, with validation + loading state
- **Backend** — `POST /api/enquiry`, validates required fields, returns a success/
  error JSON response, optional MongoDB persistence via Mongoose
- Built with TypeScript and Tailwind CSS (both listed as bonus points)
- Fully responsive, tested down to small mobile widths
