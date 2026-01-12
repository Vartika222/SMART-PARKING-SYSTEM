# Smart Parking Management System

A comprehensive smart parking enforcement and management system built with FastAPI (backend) and React (frontend).

## 🚀 Live Demo

- **Frontend**: https://smartparkingmanagementsystem-main.vercel.app
- **Backend API**: Available for deployment

## 🏗️ Architecture

### Backend (FastAPI)
- **Location**: `/alembic/`
- **Tech Stack**: Python, FastAPI, SQLAlchemy, SQLite
- **Features**: 
  - Real-time parking monitoring
  - Vehicle event tracking
  - Emergency response system
  - Contractor management
  - Spillover event detection

### Frontend (React)
- **Location**: `/smartparkingmanagementsystem-main/`
- **Tech Stack**: React, TypeScript, Tailwind CSS, Vite
- **Features**:
  - Live parking dashboard
  - Real-time alerts
  - Heatmap visualization
  - Emergency mode interface

## 🛠️ Installation

### Backend Setup
```bash
cd alembic/app
pip install -r requirements.txt
uvicorn app.main:app --host 0.0.0.0 --port 8000
```

### Frontend Setup
```bash
cd smartparkingmanagementsystem-main
npm install
npm run dev
```

## 📦 Deployment

### Frontend (Vercel)
```bash
npm install -g vercel
vercel --prod
```

### Backend (Railway/Render)
- Use the provided `Procfile` and `render.yaml`
- Deploy via web interface

## 🔧 Configuration

- Backend database: SQLite (configurable to PostgreSQL)
- Environment variables in `.env` files
- Docker support included

## 📊 Features

- **Live Monitoring**: Real-time parking capacity tracking
- **Emergency Response**: Ambulance and fire vehicle priority
- **Spillover Detection**: Illegal parking identification
- **Analytics**: Historical data and trends
- **Multi-tenant**: Contractor management system

## 🏛️ Government Ready

Designed for municipal parking enforcement with:
- Professional government dashboard theme
- Emergency mode interface
- Compliance tracking
- Audit trails
- Real-time notifications

## 📱 Responsive Design

Optimized for:
- Control room displays
- Mobile enforcement devices
- Tablet interfaces
- Desktop administration

---

Built for smart city parking management and enforcement.
