# Campus ID Maker – Smart College ID Card Generator

A full-stack SaaS web application for colleges and students to design, customize, export (CR80 PNG, PDF, Print), manage, and QR-verify digital student identity cards.

## Tech Stack
- **Frontend:** React.js (Vite), Tailwind CSS, Lucide Icons, `qrcode.react`, `html-to-image`, `jspdf`
- **Backend:** Node.js, Express.js, JWT Authentication, Multer (secure image upload), Helmet
- **Database:** MongoDB (Mongoose)

## Project Structure
```
campus-id-maker/
├── server/   # Express API, MongoDB models, auth, uploads, verification, seeding
└── client/   # React + Tailwind SaaS UI, live 3D CR80 card studio, dashboards
```

## Running Locally
1. Ensure **MongoDB** is running on `mongodb://127.0.0.1:27017/campus_id_maker`.
2. Start the backend API:
   ```bash
   cd server
   npm install
   npm start
   ```
   The API starts on `http://localhost:5000` and seeds sample accounts and demo cards on first run.
3. Start the React frontend:
   ```bash
   cd client
   npm install
   npm run dev
   ```
   Open `http://localhost:5173`.

## Demo Credentials (Seeded)
- **Demo Student:** `aarav.sharma@student.edu` / `Student@123`
- **Demo Admin:** `admin@campusid.edu` / `Admin@123`

## Deployment
- **Static Live Demo (GitHub Pages):** Automatically deployed via `.github/workflows/deploy-pages.yml` (includes a persistent browser demo store when no external `VITE_API_URL` is set).
- **Full-Stack Production (Render + MongoDB Atlas):** Includes `render.yaml` to build the React client and serve both API + UI from Node.js/Express.

> **Notice:** Demo-generated cards and unverified student drafts are clearly labeled as sample/draft cards and are never presented as officially authorized institutional IDs.
