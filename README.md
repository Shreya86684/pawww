# pAWW - Street Dog Protection & Care Platform

pAWW is a premium, modern web application built using the MERN stack (MongoDB, Express, React, Node.js) with real-time Socket.IO alerts and interactive mapping to help communities locate, report, feed, treat, and adopt street dogs.

---

## 🚀 Quick Start Guide

### Prerequisites
- [Node.js](https://nodejs.org/) installed on your machine.
- [MongoDB](https://www.mongodb.com/) running locally on default port `27017` OR a MongoDB Atlas connection string.

---

### Step 1: Backend Setup & Seeding

1. Open your terminal and navigate to the backend folder:
   ```bash
   cd backend
   ```
2. The dependencies are already configured in `package.json` and have been installed.
3. Configure the environment by editing `backend/.env` (optional - defaults to local MongoDB on port 27017).
4. Run the database seed script to populate mock users, reports, feeding spots, and volunteer logs:
   ```bash
   npm run seed
   ```
5. Start the backend development server:
   ```bash
   npm run dev
   ```
   The backend runs on [http://localhost:5000](http://localhost:5000) and starts the Socket.IO event gateway.

---

### Step 2: Frontend Setup

1. Open a new terminal window and navigate to the frontend folder:
   ```bash
   cd frontend
   ```
2. The frontend dependencies (React, Leaflet, Socket.IO, Lucide Icons) are already installed.
3. Start the Vite React development server:
   ```bash
   npm run dev
   ```
4. Click the local server link shown in your terminal (usually [http://localhost:5173](http://localhost:5173)) to open pAWW.

---

## 🔑 Seeded Demo Accounts

You can log into the platform using any of the following pre-configured credentials (all accounts use the password `password123`):

| Role | Email | Password | Features / Actions |
|------|-------|----------|-------------------|
| **Public User** | `public@paww.com` | `password123` | Report street dogs (anonymous or registered), view adoption catalog, view maps. |
| **Volunteer** | `volunteer@paww.com` | `password123` | Log feeding station check-ins (+20 XP), log care tasks (+10 XP), claim rescue reports, view XP leaderboard. |
| **NGO Shelter** | `ngo@paww.com` | `password123` | Claim injured dog reports, update vaccination/sterilization statuses, approve dogs for adoption listing. |
| **Admin** | `admin@paww.com` | `password123` | Full dashboard operations, manage reports, and mark system alerts. |

---

## 🛠️ Tech Stack Architecture

### Backend (`/backend`)
- **Express & Node.js**: Modular ES module structure with route separation.
- **Mongoose & MongoDB**: GeoJSON indexing (`2dsphere`) to perform coordinates routing on map.
- **Socket.IO**: Real-time broadcasts for emergency incidents and feed logs.
- **JWT (JSON Web Token)**: Clean role authorization guards.
- **Multer**: Supports local filesystem image storage with fallback configuration for Cloudinary uploads.

### Frontend (`/frontend`)
- **Vite & React**: Fast SPA bundling.
- **OpenStreetMap & Leaflet**: Complete interactive maps with div icons (pulsing red rings for emergencies, bones for feeding stations).
- **Socket.IO Client**: Connection listeners displaying responsive alert toasts with sounds.
- **Vanilla CSS Variables**: Slate dark-mode theme, custom glassmorphism containers, smooth animations, and scrollbars.
