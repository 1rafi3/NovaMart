# NovaMart — Full-Stack E-Commerce Marketplace Application

NovaMart is a production-ready, scalable, full-stack marketplace application built with **Express.js**, **TypeScript**, **Prisma ORM**, **PostgreSQL (Supabase)**, and a modern **React (Vite)** frontend.

---

## 🚀 Features

- **JWT Authentication & RBAC**: User registration, login with hashed passwords (`bcryptjs`), and Role-Based Access Control (`ADMIN` vs `USER`).
- **Relational Database Design**: 5 relational entities (`User`, `Category`, `Product`, `Review`, `Auth`), Enums, timestamps, and performance indexing.
- **Soft Delete Support**: Database records retain historical integrity via `isDeleted` soft-delete flags.
- **Interactive REST APIs**: Uniform JSON payload responses (`{ success, message, data }`) and global error handling.
- **Glassmorphism React UI**: Responsive dark mode design system with category pills, live product search, modals, and real-time review submissions.

---

## 🛠️ Tech Stack

### Backend
- **Core**: Node.js, Express.js
- **Language**: TypeScript (Strict Mode)
- **Database & ORM**: PostgreSQL (Supabase), Prisma ORM
- **Security**: JWT (`jsonwebtoken`), Password Hashing (`bcryptjs`), CORS
- **Validation**: Zod

### Frontend
- **Framework**: React 18, Vite
- **Language**: TypeScript
- **Styling**: Modern Vanilla CSS Glassmorphism Design System
- **Icons**: Lucide React

---

## 📂 Project Structure

```
.
├── prisma/
│   ├── schema.prisma       # Database schema (Models, Enums, Indexes, Soft Delete)
│   └── seed.ts             # Database seeding script
├── src/
│   ├── app.ts              # Express application setup
│   ├── server.ts           # HTTP server entrypoint
│   ├── routes/             # REST route definitions
│   ├── controllers/        # Express request controllers
│   ├── services/           # Prisma database query logic
│   ├── middlewares/        # Authentication & error handling
│   ├── utils/              # JWT & API response utilities
│   └── validators/         # Zod request validation schemas
├── client/
│   ├── src/
│   │   ├── components/     # React UI components
│   │   ├── api.ts          # API Client connecting to backend
│   │   ├── types.ts        # Frontend TypeScript interfaces
│   │   ├── App.tsx         # Main App layout & state management
│   │   └── index.css       # Custom CSS glassmorphism styles
│   ├── index.html
│   └── package.json
├── API_DOCUMENTATION.md    # Detailed REST API Documentation
├── .env.example            # Environment template
├── .gitignore              # Git ignore rules for node_modules and .env
├── package.json            # Root Node.json scripts
└── tsconfig.json           # TypeScript configuration
```

---

## ⚙️ Local Setup Guide

### 1. Clone & Install Dependencies
```bash
# Clone the repository
git clone <your-github-repo-url>
cd novamart

# Install root backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 2. Environment Variables
Create a `.env` file in the root directory:
```env
PORT=5000
NODE_ENV=development
DATABASE_URL="postgresql://username:password@host:5432/postgres"
JWT_SECRET="your-super-secret-jwt-key"
JWT_EXPIRES_IN="7d"
CORS_ORIGIN="*"
```

### 3. Database Migration & Seeding
```bash
# Push schema to database
npx prisma db push

# Seed initial categories & products
npm run seed
```

### 4. Start Development Servers
```bash
# Start backend server (Runs at http://localhost:5000)
npm run dev

# In a new terminal, start frontend dev server (Runs at http://localhost:5173)
cd client
npm run dev
```

---

## 🌐 Deployment Instructions

### Deploying Backend (Render / Railway / Render.com)
- **Build Command**: `npm install && npm run build && npx prisma generate`
- **Start Command**: `npm start`
- **Environment Variables**: Add `DATABASE_URL`, `JWT_SECRET`, `NODE_ENV=production`, `PORT=5000`.

### Deploying Frontend (Vercel / Netlify)
- **Root Directory**: `client`
- **Build Command**: `npm run build`
- **Output Directory**: `dist`

---

## 📝 License
This project is licensed under the ISC License.
