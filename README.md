# TaskFlow - MERN Task Tracker

A full-stack Task Tracker web application built with the MERN stack for the **CollEdge Connect Full Stack Developer Internship** technical assignment.

## Live Demo

| Service  | URL |
|----------|-----|
| Frontend | _Deploy and add your URL here_ |
| Backend  | _Deploy and add your URL here_ |

## Features

### Mandatory
- **CRUD Operations** — Create, view, update, and delete tasks
- **Form Validation** — Client-side and server-side validation
- **REST APIs** — Full RESTful API with proper HTTP methods
- **MongoDB Integration** — Persistent storage with Mongoose ODM
- **Responsive UI** — Mobile-first design that works on all devices
- **Dynamic Updates** — No page refresh; instant UI updates via React state

### Bonus
- **Filtering** — Filter by status and priority
- **Sorting** — Sort by date, priority, title, or status
- **Search** — Search tasks by title or description
- **Notifications** — Toast notifications for all actions
- **Reusable Components** — Button, Input, Select, Modal, etc.
- **Environment Variables** — Configurable API URLs and database connection
- **Task Statistics Dashboard** — Overview cards with click-to-filter
- **Priority & Status Badges** — Visual task categorization
- **Due Date Tracking** — Overdue task highlighting

## Tech Stack

| Layer    | Technology |
|----------|------------|
| Frontend | React 18, Vite, Axios, React Hot Toast |
| Backend  | Node.js, Express.js, Mongoose |
| Database | MongoDB Atlas |
| Deployment | Vercel (Frontend), Render (Backend) |

## Project Structure

```
task-tracker/
├── backend/
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Validation middleware
│   ├── models/          # Mongoose schemas
│   ├── routes/          # API routes
│   ├── server.js        # Entry point
│   ├── .env.example     # Environment template
│   └── package.json
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/  # Reusable UI components
│   │   ├── hooks/       # Custom React hooks
│   │   ├── services/    # API service layer
│   │   ├── utils/       # Validation & helpers
│   │   ├── App.jsx      # Main app component
│   │   └── main.jsx     # Entry point
│   ├── .env.example
│   └── package.json
└── README.md
```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/tasks` | Get all tasks (with filters) |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |

### Query Parameters (GET /api/tasks)
- `status` — Filter by status (`todo`, `in-progress`, `completed`, `all`)
- `priority` — Filter by priority (`low`, `medium`, `high`, `all`)
- `sortBy` — Sort field (`createdAt`, `dueDate`, `priority`, `title`, `status`)
- `sortOrder` — Sort direction (`asc`, `desc`)
- `search` — Search in title and description

## Getting Started

### Prerequisites
- Node.js 18+ installed
- MongoDB Atlas account (free tier)

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/task-tracker.git
cd task-tracker
```

### 2. Set Up MongoDB Atlas
1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free account
2. Create a new cluster (free M0 tier)
3. Go to **Database Access** → Add a database user (remember username & password)
4. Go to **Network Access** → Add IP Address → Allow access from anywhere (`0.0.0.0/0`)
5. Go to **Database** → Connect → Get connection string
6. Replace `<password>` with your user password in the connection string

### 3. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env` with your MongoDB connection string:
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/tasktracker?retryWrites=true&w=majority
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

Start the backend:
```bash
npm run dev
```

### 4. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
```

The default `.env` works for local development:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:
```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## Deployment Guide

### Deploy Backend on Render (Free)

1. Push your code to GitHub
2. Go to [Render.com](https://render.com) → Sign up with GitHub
3. Click **New +** → **Web Service**
4. Connect your GitHub repo
5. Configure:
   - **Name:** `taskflow-api`
   - **Root Directory:** `backend`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
6. Add Environment Variables:
   - `MONGODB_URI` = your MongoDB Atlas connection string
   - `NODE_ENV` = `production`
   - `FRONTEND_URL` = your Vercel frontend URL (add after deploying frontend)
7. Click **Create Web Service**
8. Copy your backend URL (e.g., `https://taskflow-api.onrender.com`)

### Deploy Frontend on Vercel (Free)

1. Go to [Vercel.com](https://vercel.com) → Sign up with GitHub
2. Click **Add New Project** → Import your GitHub repo
3. Configure:
   - **Framework Preset:** Vite
   - **Root Directory:** `frontend`
4. Add Environment Variable:
   - `VITE_API_URL` = `https://taskflow-api.onrender.com/api` (your Render backend URL)
5. Click **Deploy**
6. Copy your frontend URL (e.g., `https://taskflow.vercel.app`)

### Update Backend CORS
After deploying frontend, go back to Render and update:
- `FRONTEND_URL` = your Vercel frontend URL

---

## Submission Checklist

- [ ] MongoDB Atlas database set up and connected
- [ ] Backend running locally (`npm run dev` in `/backend`)
- [ ] Frontend running locally (`npm run dev` in `/frontend`)
- [ ] All CRUD operations tested
- [ ] Backend deployed on Render
- [ ] Frontend deployed on Vercel
- [ ] Code pushed to GitHub
- [ ] Submit via [Google Form](https://forms.gle/DArr7s78iy7Pmj1v5):
  - Deployed Application Link (Vercel URL)
  - GitHub Repository Link

---

## Author

Built for CollEdge Connect Full Stack Developer Internship Assessment.
