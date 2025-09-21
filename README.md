# 📊 Assessment Management System

A **full-stack web application** to manage assessments, track student performance, and generate reports.  
Built with **React (frontend)** and **Node.js + Express (backend)**.

---

## ✨ Features
- 🔐 User authentication (Signup/Login)
- 📝 Create & manage assessments
- 📈 Track student performance & vitals
- 📄 Generate PDF reports
- ⚡ REST API with token-based authentication
- 🎨 Responsive UI with React & Tailwind

---

## 🛠️ Tech Stack
**Frontend:**
- React.js
- Axios
- Tailwind CSS
- Vite

**Backend:**
- Node.js
- Express.js
- CORS
- Nodemon (dev)
- PDF generation module

---

## 📂 Project Structure
assessment-management-system/
│
├── backend/ # Node.js backend
│ ├── server.js # Main backend server
│ ├── routes/ # API routes
│ ├── controllers/ # Business logic
│ ├── config.json # Config (e.g., port)
│ └── package.json
│
├── frontend/ # React frontend
│ ├── src/
│ │ ├── pages/ # Page components
│ │ ├── components/ # UI components
│ │ └── App.jsx
│ └── package.json
│
└── README.md # Project documentation

---

## ⚙️ Installation & Setup

### 1. Clone the repository
```bash
git clone https://github.com/mkmanishaakumari-web/Assessment-management-system.git
###SetUp Backend
cd Assessment-management-system
cd backend
npm install
npm run dev
cd frontend
npm install
npm run dev
🚀 Usage

Start backend first (npm run dev inside backend folder).

Then start frontend (npm run dev inside frontend folder).

Open browser and visit: http://localhost:5173

Try signing up / logging in.

Use Generate Report feature to create PDF reports.
