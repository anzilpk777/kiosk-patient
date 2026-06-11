# Smart Patient Registration & Kiosk App

A modern, self-check-in kiosk application designed for hospitals and clinics. Patients can register their details (name, age, gender, mobile, optional address, and target department) on a self-service kiosk to receive a unique queue token. Administrators can securely log in to access a premium, real-time dashboard to monitor, search, and manage the patient queue.

---

## 🚀 Quick Start & Execution

### 1. Backend Server Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables (see [Environment Variables](#-environment-variables) below).
4. Start the server:
   ```bash
   npm start
   ```
   *The server runs by default on `http://localhost:5000`.*

### 2. Frontend Application Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure environment variables (see [Environment Variables](#-environment-variables) below).
4. Start the development server:
   ```bash
   npm run dev
   ```
   *The client runs by default on `http://localhost:5173`.*

---

## ⚙️ Environment Variables

Create `.env` configuration files in their respective folders to run the application correctly.

### Backend Configuration (`/backend/.env`)
Create a `.env` file inside the `backend` folder:
```env
PORT=5000
ADMIN_EMAIL=admin@hospital.com
ADMIN_PASSWORD=admin123
JWT_SECRET=your_jwt_secret_key_here
```

### Frontend Configuration (`/frontend/.env`)
Create a `.env` file inside the `frontend` folder:
```env
VITE_API_URL=http://localhost:5000/api
```

---

## 🛠️ Tech Stack Breakdown

### Frontend
- **React (Vite)**: Fast build tool and rendering library.
- **React Router DOM**: Client-side routing for seamless page navigation.
- **Axios**: HTTP client for calling backend REST APIs with JWT auth interceptors.
- **Lucide React**: Clean, modern iconography.
- **Sonner**: Sleek toast notifications for user interactions and success/error feedback.
- **Vanilla CSS**: Premium customized stylesheets with CSS variables, smooth gradients, responsive layouts, and CSS keyframe animations.

### Backend
- **Node.js & Express**: Fast, unopinionated, minimalist web framework.
- **SQLite3**: Lightweight, zero-configuration SQL database engine.
- **JSONWebToken (JWT)**: Secure stateless authentication for the admin dashboard.
- **Cors**: Cross-Origin Resource Sharing middleware.
- **Dotenv**: Environment variable loader.

---

## 📂 Project Structure Overview

```
patient-kiosk/
├── backend/
│   ├── controllers/
│   │   ├── adminController.js       # Admin login and token verification
│   │   └── patientController.js     # Patient registration & queue fetch operations
│   ├── database/
│   │   └── db.js                    # Database driver instantiation
│   ├── middleware/
│   │   └── validation.js            # JWT verification & admin route guards
│   ├── models/
│   │   └── patient.js               # SQLite table definitions & database schema
│   ├── routes/
│   │   ├── adminRoutes.js           # Routes for Admin Auth
│   │   └── patientRoutes.js         # Routes for Patient registration/fetching
│   ├── src/
│   │   ├── constants.js             # Shared system constants & error messages
│   │   ├── database.js              # SQLite initialization & FK configurations
│   │   └── validation.js            # Input data validations (server-side)
│   ├── hospital.db                  # Local SQLite database file (created on runtime)
│   ├── server.js                    # Entry point of the Express server
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx           # Global hospital top bar with live clock
│   │   │   └── ProtectedRoute.jsx   # Client-side router guard for dashboard auth
│   │   ├── pages/
│   │   │   ├── WelcomePage.jsx      # Landing screen for patient check-in
│   │   │   ├── RegistrationPage.jsx # Registration form with validations
│   │   │   ├── ConfirmationPage.jsx # Success screen with receipt print option
│   │   │   ├── AdminLoginPage.jsx   # Admin authentication interface
│   │   │   └── AdminDashboard.jsx   # Live dashboard with statistics & pagination
│   │   ├── services/
│   │   │   └── api.js               # Centralized Axios client & API handlers
│   │   ├── styles/
│   │   │   └── global.css           # Core styling system and design tokens
│   │   ├── App.jsx                  # Main route configuration
│   │   ├── main.jsx                 # Client entry point
│   │   └── package.json
│
├── README.md                        # Documentation
├── RESTRUCTURE_GUIDE.md             # Developer reorganization reference
└── RESTRUCTURING_CHANGES.md         # History of structural adjustments
```

---

## 📡 API Endpoints Documentation

### Patient Endpoints
- **`POST /api/patients`**
  - Registers a new patient.
  - *Request Body:* `name`, `age`, `gender`, `mobile`, `address`, `department`.
  - *Response:* Returns registered patient info including a generated queue `token` (e.g., `GEN-001`).
- **`GET /api/patients/:id`**
  - Fetches details of a registered patient by their ID (for the token confirmation screen).
- **`GET /api/patients`**
  - Fetches all registered patients.
  - *Query Parameter:* `?search=name` (filters results by patient name).
  - *Header Requirements:* `Authorization: Bearer <JWT_TOKEN>` (requires administrator authentication).

### Admin Endpoints
- **`POST /api/admin/login`**
  - Authenticates administrator.
  - *Request Body:* `email`, `password`.
  - *Response:* Returns admin email and a signed `token` (valid for 1 hour).
