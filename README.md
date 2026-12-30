# FS-02 — Internship Registration & Tracking Portal

A functional full-stack internship application built with React, Node.js, Express, and MySQL.

## Features
- Student registration with Full Stack, Data Analytics, and AI/ML domains
- Academic details and PDF resume upload (max 5 MB)
- Unique application IDs (`INT-YYYY-XXXXXXXX`)
- Public application status tracking
- Admin login and dashboard
- Admin status updates: Pending, Shortlisted, Selected, Rejected
- MySQL persistence and basic input validation

## Requirements
- Node.js 18+
- MySQL 8+
- npm

## 1. Database setup
Create a MySQL database and tables by running `database/schema.sql` in MySQL Workbench or the MySQL CLI.

## 2. Backend setup
```bash
cd backend
copy .env.example .env
```
Edit `.env` with your MySQL credentials and set a private admin password.
Then:
```bash
npm install
npm run dev
```
Backend runs at `http://localhost:5000`.

Default local admin username is `admin`. Change `ADMIN_PASSWORD` in `.env` before use.
The backend creates the admin account on startup if it does not exist.

## 3. Frontend setup
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Open the Vite URL shown in the terminal (normally `http://localhost:5173`).

## Admin
Open the **Admin** page and sign in with:
- Username: `admin`
- Password: the value of `ADMIN_PASSWORD` in `backend/.env`

## Student workflow
1. Register from the Home page and upload a PDF resume.
2. Copy the generated application ID.
3. Use **Track Application** and enter the application ID to see the current status.

## Notes
- Uploaded resumes are stored in `backend/uploads/` and are served only through a download endpoint.
- This is an internship assignment/demo project. For production, add HTTPS, stronger deployment secrets, rate limiting, audit logs, malware scanning, and a more robust admin user-management process.
