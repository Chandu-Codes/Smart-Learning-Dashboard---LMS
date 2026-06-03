# 🎓 Smart Learning Dashboard - LMS (MERN Stack)

[![MERN Stack](https://img.shields.io/badge/MERN-Stack-blue.svg)](https://mongodb.com)
[![React 19](https://img.shields.io/badge/React-19.0-61DAFB.svg?style=flat&logo=react)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-18.x-339933.svg?style=flat&logo=node.js)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express.js-4.x-000000.svg?style=flat)](https://expressjs.com)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248.svg?style=flat&logo=mongodb)](https://mongodb.com)
[![Vite](https://img.shields.io/badge/Vite-Fast-646CFF.svg?style=flat&logo=vite)](https://vitejs.dev)
[![JWT](https://img.shields.io/badge/Auth-JWT-orange.svg?style=flat&logo=json-web-tokens)](https://jwt.io)

An immersive, full-featured Learning Management System (LMS) designed with a premium, dark-themed glassmorphism interface. Built on the MERN stack, the platform bridges the gap between students and educators by providing an interactive learning workspace, custom video players, dynamic dashboards, progress tracking, automatic certificates, and comprehensive course management.

---

## ✨ Core Features

### 👨‍🎓 Student Learning Hub
- **Interactive Workspace:** Stream videos and track completed lessons side-by-side using the responsive custom video learning player.
- **Dynamic Student Dashboard:** Real-time learning analytics, enrolled course tracking, progress metrics, and recent notifications.
- **Interactive Quiz Engine:** Multiple-choice assessments with immediate feedback to test knowledge retention.
- **Automated Certifications:** Dynamically generates and displays verifiable course completion certificates once progress reaches 100%.
- **Reviews & Ratings:** Share course feedback and view ratings from other learners.

### 🛡️ Admin Control Center
- **Dynamic Admin Dashboard:** Overview of total students, courses, enrollments, and system activities.
- **Course Lifecycle Management:** Intuitive CRUD console to publish, update, and manage courses, chapters, and lessons.
- **Content Creation:** Easily embed video lessons, attach quizzes, and push learning materials.

---

## 🛠️ Tech Stack & Architecture

| Layer | Technologies | Key Role |
| :--- | :--- | :--- |
| **Frontend** | React 19, Vite, React Router 7, Axios, Glassmorphic CSS | High-performance SPA, modern UI/UX, responsive layouts |
| **Backend** | Node.js, Express.js | Robust RESTful API architecture, controllers, and middleware |
| **Database** | MongoDB Atlas, Mongoose | Flexible NoSQL document schema design with index optimization |
| **Auth** | JSON Web Tokens (JWT), Bcrypt.js | Secure user authentication and role-based route protection |

### 📂 Directory Layout
```text
Smart-Learning-Dashboard-LMS/
├── backend/                  # RESTful API Service (Node/Express)
│   ├── config/               # Database connection & configurations
│   ├── controllers/          # Business logic handlers
│   ├── middleware/           # Auth guard & role validation
│   ├── models/               # MongoDB Mongoose schemas
│   ├── routes/               # Express API endpoints
│   └── server.js             # Server startup entry point
└── frontend/                 # Interactive SPA (React/Vite)
    ├── src/
    │   ├── components/       # Reusable layout & interactive UI elements
    │   ├── context/          # Global application state (Auth, UI)
    │   ├── pages/            # View pages (Dashboard, Course Player, Admin)
    │   ├── services/         # API abstraction & client layer (Axios)
    │   ├── App.jsx           # App layout & routing table
    │   └── index.css         # Modern glassmorphism design tokens & styles
```

---

## ⚡ Quick Start Guide

### Prerequisites
- **Node.js** (v18 or higher)
- **MongoDB Atlas** database URI

### 1. Database & Backend Configuration
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install server-side dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the root of the `backend` folder and populate it:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_signing_secret
   NODE_ENV=development
   ```
4. Seed the database with sample courses and student profiles:
   ```bash
   node seed.js
   ```
5. Start the backend development server:
   ```bash
   npm run dev
   ```
   *(Backend starts on `http://localhost:5000`)*

### 2. Frontend Configuration
1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install client-side dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   *(Frontend starts on `http://localhost:5173`)*

---

## 🔐 Credentials for Demo Access

For quick testing, use the following pre-configured credentials (seeded via `seed.js`):

| Role | Username / Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@smartlearn.com` | `admin123` |
| **Student** | `student@smartlearn.com` | `student123` |

---

## 🌐 API Reference

### Authentication Endpoints
- `POST /api/auth/register` - Create a new student profile.
- `POST /api/auth/login` - Authenticate user and receive JWT.
- `GET /api/auth/me` - Retrieve current user session.

### Course Endpoints
- `GET /api/courses` - List all courses with search and filters.
- `GET /api/courses/:id` - Fetch detailed info of a single course.
- `POST /api/courses` *(Admin)* - Create a new course.
- `PUT /api/courses/:id` *(Admin)* - Update course details.
- `DELETE /api/courses/:id` *(Admin)* - Remove a course.

### Learning & Progress Endpoints
- `POST /api/courses/:id/enroll` - Enroll in a course.
- `GET /api/courses/enrolled` - Fetch all courses enrolled by the active user.
- `GET /api/progress/:courseId` - Retrieve active progress for a course.
- `POST /api/progress/update` - Update progress (e.g. marking a lesson completed).

---

## 🚀 Deployment Strategy

- **Frontend:** Hosted on **Vercel** with `VITE_API_URL` pointing to your backend endpoint.
- **Backend:** Hosted on **Render** or **Railway** as a Web Service.
- **Database:** Hosted on **MongoDB Atlas** shared cluster.
