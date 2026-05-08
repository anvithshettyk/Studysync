# 📚 StudySync — AI-Powered Study Planner

> A full-stack MERN web application that helps college students manage their academic schedules efficiently with smart study plan generation, progress tracking, and productivity tools.

![StudySync](https://img.shields.io/badge/StudySync-v2.0-7c6aff?style=for-the-badge)
![React](https://img.shields.io/badge/React-18-61DAFB?style=for-the-badge&logo=react)
![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=for-the-badge&logo=node.js)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?style=for-the-badge&logo=bootstrap)

---

## ✨ Features

- 🔐 **JWT Authentication** — Secure login and registration with bcrypt password hashing
- 📅 **Smart Study Planner** — AI-generated day-by-day study schedules based on subjects and exam dates
- 📊 **Progress Tracking** — Chart.js line and bar charts showing study hours and days
- 🔥 **Study Streak Tracker** — Daily check-ins with milestone rewards
- ⏱️ **Pomodoro Timer** — 25-minute focus sessions with break reminders
- 🌙 **Dark/Light Mode** — Theme toggle for comfortable studying
- 🔔 **Browser Notifications** — Alerts when study sessions end
- ☁️ **Cloud Storage** — MongoDB Atlas for reliable data persistence
- 📱 **Responsive Design** — Works on all screen sizes with Bootstrap 5

---

## 🖥️ Pages

| Page | Description |
|------|-------------|
| Home | Landing page with features overview |
| Register | New user registration |
| Login | Secure JWT login |
| Dashboard | Stats overview and recent plans |
| Planner | Create a new study plan |
| Schedule | View generated day-by-day schedule |
| Progress | Charts and analytics |
| Pomodoro | Focus timer with sessions counter |
| Streak | Daily check-in and milestones |
| Settings | Profile and password management |

---

## 🛠️ Tech Stack

### Frontend
- **React.js** (Vite) — Component-based UI
- **Bootstrap 5** — Responsive styling
- **Chart.js** + react-chartjs-2 — Data visualization
- **Axios** — HTTP requests
- **React Router DOM** — Client-side navigation

### Backend
- **Node.js** + **Express.js** — REST API
- **bcryptjs** — Password hashing
- **jsonwebtoken (JWT)** — Authentication
- **nodemon** — Auto-restart in development

### Database
- **MongoDB Atlas** — Cloud NoSQL database
- **Mongoose** — ODM for MongoDB

---

## 🚀 Getting Started

### Prerequisites
- Node.js v18+
- MongoDB Atlas account
- Git

### Installation

**1. Clone the repository**
git clone https://github.com/yourusername/studysync.git
cd studysync

**2. Setup the Backend**
cd server
npm install

Create a .env file inside server/:
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_secret_key

Run the backend:
npm run dev

**3. Setup the Frontend**
cd ../client
npm install
npm run dev

**4. Open in browser**
http://localhost:5173

---

## 📁 Project Structure

studysync/
├── client/                  # React frontend
│   ├── src/
│   │   ├── components/      # Navbar
│   │   ├── context/         # ThemeContext
│   │   ├── pages/           # All pages
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── server/                  # Node.js backend
    ├── models/              # Mongoose schemas
    │   ├── User.js
    │   └── Plan.js
    ├── routes/              # Express routes
    │   ├── auth.js
    │   └── plan.js
    ├── index.js
    └── package.json

---

## 🔗 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/register | Register new user |
| POST | /api/auth/login | Login and get JWT token |
| PUT | /api/auth/update | Update profile/password |
| POST | /api/plan | Generate and save study plan |
| GET | /api/plan | Fetch all plans |

---

## 👨‍💻 Author

**Anvith Shetty K**
- College: Sahyadri College of Engineering & Management, Mangaluru
- Department: Computer Science & Engineering
- Course: Web Development (BCS408A4)
- University: Visvesvaraya Technological University, Belagavi

---

## 📄 License

This project is built for academic purposes as part of the IV Semester Mini Project.

---

⭐ If you found this helpful, give it a star on GitHub!