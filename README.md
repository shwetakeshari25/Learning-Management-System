# Next-Gen Learning Management System (LMS)

A state-of-the-art, gamified **Learning Management System** built with **HTML, CSS, JavaScript, and the MERN stack** (MongoDB, Express, React, Node.js). 

This project incorporates a **Hybrid Demo Mode**: the frontend can run completely offline using `localStorage` as a mock client-side database, allowing immediate demonstrations on any device without database setups. Toggling the connection switch in the sidebar syncs the app to a live Mongoose Express backend API.

---

## 🚀 Key Features

1. **Role-Based Auth Gates**: Student, Teacher, and Administrator login options, including simulated Google and GitHub OAuth interfaces.
2. **Daily Consistency Streaks**: Leetcode-style streak calendars and daily puzzle links to reward consistency and build learning habits.
3. **Face Biometric Attendance Scanner**: Webcam scanner interface with holographic grid scan lines overlays, matching faces to register attendance and pay coin bonuses daily.
4. **Gamification Ecosystem (Coins Balance)**: Earn consistency gold coins by passing assessment tests, checking-in daily, or completing biometric scans. Redeem coins in the profile shop.
5. **Interactive Lecture Theater**: Integrated video player with an active classroom discussion chatroom feed and a **Scribble Notepad Whiteboard** to sketch key concepts.
6. **AI Study Buddy Assistant**: Conversational AI tutor using keyword-matching loops to return structured study sheets, code blocks, and topic explanations.
7. **Learning Timeline Replay Map**: Graphical metrics logging:
   - *Kitna topic padha* (Topics completed)
   - *Kitna na aaya* (Topics flagged as difficult/needing review)
   - *Kitne baar revision* (Revision cycle counts per module)
8. **Digital Certificate Generator**: Grade final quiz evaluations to 100% to generate print/PDF graduation certificates featuring digital instructor signatures and secure serial IDs.
9. **Curriculum Publisher (Admin Console)**: Manage, draft, and publish new courses or track class submissions.

---

## 🛠️ Tech Stack

- **Frontend**: Vite + React, Lucide Icons, Vanilla CSS Design System (Custom variables, glassmorphism, responsive dashboard grids, scanning keyframe animations).
- **Backend**: Node.js, Express.js (REST routes for auth, catalog, assignments, biometrics, and quizzes).
- **Database**: MongoDB (via Mongoose schemas).

---

## 📂 Project Structure

```
LMS/
├── backend/
│   ├── config/db.js          # Graceful MongoDB connection handler
│   ├── middleware/auth.js    # JWT authorization validator
│   ├── models/               # User, Course, Quiz, Assignment schemas
│   ├── routes/               # API endpoints
│   ├── server.js             # Express entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/       # FaceScanner, AIAssistant, VideoPlayer, Certs
│   │   ├── context/
│   │   │   └── AppContext.jsx # Global State Coordinator (MOCK / API sync)
│   │   ├── pages/            # Login, Dashboard, Courses, Assignments
│   │   ├── styles/
│   │   │   ├── variables.css # Core color variables and tokens
│   │   │   └── app.css       # Main stylesheet
│   │   ├── mockData.js       # Seed study materials, quizzes, and calendars
│   │   └── App.jsx           # Routing & Navbar layout
│   ├── package.json
│   └── index.html
└── README.md
```

---

## ⚡ Quick Start Instructions

### Option A: Run in Offline Mock Mode (Recommended for instant HR demo)
1. Navigate to the `frontend/` directory.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the Vite development server:
   ```bash
   npm run dev
   ```
4. Open the browser link (usually `http://localhost:5173`).
5. **Log in instantly** with the following preset credentials:
   - Student view: **`student@lms.com`**
   - Teacher grading board: **`teacher@lms.com`**
   - System Admin console: **`admin@lms.com`**
   *(Use any password to enter).*

---

### Option B: Run in MERN Connected Mode (Full Stack)
1. **Start MongoDB**: Make sure MongoDB is active on your local machine (`mongodb://localhost:27017/lms`) or configure an environment variable `MONGO_URI`.
2. **Start Backend Server**:
   ```bash
   cd backend
   npm install
   npm run dev
   ```
   *(Server starts on `http://localhost:5000`)*.
3. **Start Frontend Client**:
   ```bash
   cd ../frontend
   npm install
   npm run dev
   ```
4. In the application sidebar dashboard, toggle the **Database Switch** to `MERN API Mode`. The app will now communicate directly with your Express MongoDB endpoints!
