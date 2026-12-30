# CampusConnect

A full-stack campus portal built with **MongoDB**, **Express.js**, **React (Vite)**, and **Node.js** for college announcements, study resources, campus events, and tracked student service requests.

---

## Project Overview

CampusConnect provides a unified digital workspace for students and university administrators. Students can browse campus announcements, explore and register for upcoming events, access shared study materials, and submit or track service requests/complaints. Administrators can publish announcements, create events, upload study resources (PDF, DOC/DOCX, PPT/PPTX, TXT, or links), and update request statuses from **Pending** to **In Progress** to **Resolved**.

---

## Objectives

- Build a modular full-stack web application using **Express.js**, **MongoDB (Mongoose)**, and **React**.
- Implement secure user authentication and role-based access control (**Student** and **Administrator**) using **JWT** and **bcryptjs**.
- Expose clean RESTful API endpoints for announcements, events, study materials, complaints, and portal aggregation.
- Support file uploads on the backend using **Multer** with extension validation and size limits.
- Provide a persistent browser-based **demo mode** fallback when MongoDB is not configured.
- Maintain a clean repository structure with proper `.gitignore` rules and comprehensive documentation on GitHub.

---

## Technologies Used

### Frontend (`client/`)
- **React 18** — Component-based user interface
- **Vite 6** — Fast development server and build tool
- **Lucide React** — Clean vector icon library
- **CSS3** — Custom responsive design system (`styles.css`)

### Backend (`server/`)
- **Node.js (v18+)** — JavaScript runtime environment
- **Express.js 4** — Web framework and REST API routing
- **MongoDB & Mongoose 8** — NoSQL database and ODM schema modeling
- **JSON Web Token (JWT)** — Stateless authentication
- **bcryptjs** — Secure password hashing
- **Multer 2** — Multipart file upload middleware
- **CORS** — Cross-origin resource sharing
- **dotenv** — Environment variable management

### Tooling & Version Control
- **npm workspaces** — Unified dependency and script management
- **concurrently** — Run backend and frontend dev servers together
- **nodemon** — Auto-restart backend server during development
- **Git & GitHub** — Source control and remote repository hosting

---

## Dependencies

### Root (`package.json`)
- `concurrently` `^9.1.2` (devDependency)

### Backend (`server/package.json`)
- `express` `^4.21.2`
- `mongoose` `^8.9.5`
- `cors` `^2.8.5`
- `dotenv` `^16.4.7`
- `bcryptjs` `^2.4.3`
- `jsonwebtoken` `^9.0.2`
- `multer` `^2.0.2`
- `nodemon` `^3.1.7` (devDependency)

### Frontend (`client/package.json`)
- `react` `^18.3.1`
- `react-dom` `^18.3.1`
- `lucide-react` `^0.468.0`
- `vite` `^6.0.5` (devDependency)
- `@vitejs/plugin-react` `^4.3.4` (devDependency)

---

## Project Structure

```text
Campus-Connect/
├── client/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── api.js
│       ├── App.jsx
│       ├── data.js
│       ├── demoAuth.js
│       ├── main.jsx
│       ├── styles.css
│       ├── components/
│       │   ├── CreateDialog.jsx
│       │   ├── PageHeading.jsx
│       │   ├── Sidebar.jsx
│       │   ├── StatusBadge.jsx
│       │   └── Topbar.jsx
│       └── pages/
│           ├── AdminPage.jsx
│           ├── AnnouncementsPage.jsx
│           ├── ComplaintsPage.jsx
│           ├── DashboardPage.jsx
│           ├── EventsPage.jsx
│           ├── LoginPage.jsx
│           └── MaterialsPage.jsx
├── server/
│   ├── .env.example
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── server.js
│       ├── seed.js
│       ├── middleware/
│       │   └── auth.js
│       ├── models/
│       │   ├── Announcement.js
│       │   ├── Complaint.js
│       │   ├── Event.js
│       │   ├── Material.js
│       │   └── User.js
│       └── routes/
│           ├── announcementRoutes.js
│           ├── authRoutes.js
│           ├── complaintRoutes.js
│           ├── eventRoutes.js
│           ├── materialRoutes.js
│           └── portalRoutes.js
├── .gitignore
├── package.json
├── package-lock.json
└── README.md
```

---

## Installation Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/Utkarsh-abes-25/Campus-Connect.git
   cd Campus-Connect
   ```

2. **Install all dependencies** (requires **Node.js 18 or later**)
   ```bash
   npm install
   ```

3. **Configure environment variables** (required for MongoDB mode)
   Create `server/.env` based on `server/.env.example`:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/campusconnect
   JWT_SECRET=replace-this-with-a-long-random-secret
   CLIENT_ORIGIN=http://localhost:5173
   ```

4. **Seed starter data into MongoDB** *(optional, requires running MongoDB)*
   ```bash
   npm run seed
   ```

---

## Steps to Execute the Project

### Development Mode (Frontend + Backend)
```bash
npm run dev
```
- **Frontend (React + Vite):** `http://localhost:5173`
- **Backend API (Express):** `http://localhost:5000`
- **Health Check Endpoint:** `http://localhost:5000/api/health`

### Production Build & Server Start
```bash
npm run build
npm start
```

### Demo Mode (Without MongoDB)
If MongoDB is not configured, the app automatically falls back to persistent browser-based demo mode. Use **Explore as student** or **Explore as admin**, or create a student account on the sign-in screen.

### Seeded Accounts
- **Student:** `student@campusconnect.edu` / `student123`
- **Admin:** `admin@campusconnect.edu` / `admin123`

---

## REST API Endpoints

| Route | Description |
| --- | --- |
| `GET /api/health` | Service and MongoDB connection health status |
| `/api/auth` | Register (`POST /register`), Login (`POST /login`), Current User (`GET /me`) |
| `/api/portal` | Protected aggregated data endpoint for dashboard initialization |
| `/api/announcements` | List, create, update, and delete campus announcements |
| `/api/events` | List, create, and toggle student registration for events |
| `/api/materials` | List, upload (Multer file or URL), and delete study materials |
| `/api/complaints` | List, submit, and update status of student service requests |

---

## Repository Link

- **GitHub:** https://github.com/Utkarsh-abes-25/Campus-Connect.git

---

## License

Developed for academic purposes (Full Stack Development — Mini Project / Experiment No. 10).
