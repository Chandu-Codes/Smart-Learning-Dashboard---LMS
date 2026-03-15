# Smart E-Learning Platform (MERN Stack)

A modern, full-stack e-learning platform built with MongoDB, Express, React, and Node.js.

## 🚀 Features (Phase 1 MVP)

- **User Authentication** — JWT-based register/login with role-based access (Student/Admin)
- **Course Management** — Full CRUD for admin, browse/search/filter for students
- **Student Dashboard** — View enrolled courses, learning stats
- **Admin Dashboard** — Create, manage, and delete courses
- **Course Enrollment** — One-click enrollment system
- **Responsive Design** — Dark-themed glassmorphism UI, works on all devices

## 🛠️ Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 19, Vite, React Router, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Auth | JWT, bcryptjs |
| Deployment | Vercel (frontend), Render (backend) |

## 📁 Project Structure

```
mernstack/
├── backend/          # Node.js + Express API
│   ├── config/       # DB connection
│   ├── controllers/  # Route handlers
│   ├── middleware/    # Auth middleware
│   ├── models/       # Mongoose schemas
│   ├── routes/       # API routes
│   ├── server.js     # Entry point
│   └── seed.js       # Database seeder
└── frontend/         # React + Vite
    ├── src/
    │   ├── components/
    │   ├── context/
    │   ├── pages/
    │   └── services/
    └── index.html
```

## ⚡ Quick Start

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)

### Backend Setup
```bash
cd backend
npm install
# Edit .env with your MongoDB URI
node seed.js    # Seed sample data
npm run dev     # Start on port 5000
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev     # Start on port 5173
```

### Demo Credentials
| Role | Email | Password |
|------|-------|----------|
| Admin | admin@smartlearn.com | admin123 |
| Student | student@smartlearn.com | student123 |

## 🌐 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/register` | No | Register user |
| POST | `/api/auth/login` | No | Login user |
| GET | `/api/auth/me` | Yes | Get profile |
| GET | `/api/courses` | No | List courses |
| GET | `/api/courses/:id` | No | Get course |
| POST | `/api/courses` | Admin | Create course |
| PUT | `/api/courses/:id` | Admin | Update course |
| DELETE | `/api/courses/:id` | Admin | Delete course |
| POST | `/api/courses/:id/enroll` | Yes | Enroll in course |
| GET | `/api/courses/enrolled` | Yes | Get enrolled courses |

## 🚀 Deployment

### Frontend → Vercel
1. Push `frontend/` to GitHub
2. Import into Vercel
3. Set `VITE_API_URL` env var to your backend URL

### Backend → Render
1. Push `backend/` to GitHub
2. Create Web Service on Render
3. Set environment variables: `MONGO_URI`, `JWT_SECRET`, `NODE_ENV=production`

## 📋 Roadmap

- [ ] **Phase 2**: Video player, quizzes, progress tracking, certificates
- [ ] **Phase 3**: Reviews & ratings, notifications, optimization, security
