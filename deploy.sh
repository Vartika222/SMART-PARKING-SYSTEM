#!/bin/bash

echo "🚀 Starting Smart Parking Management System..."

# Kill existing processes
pkill -f uvicorn
pkill -f vite

# Start backend
echo "📡 Starting backend on port 8000..."
cd alembic
python -m uvicorn app.main:app --host 0.0.0.0 --port 8000 &
BACKEND_PID=$!

# Wait for backend to start
sleep 3

# Start frontend
echo "🌐 Starting frontend on port 5173..."
cd ../smartparkingmanagementsystem-main
npm run dev -- --host 0.0.0.0 &
FRONTEND_PID=$!

echo "✅ Deployment complete!"
echo "📡 Backend: http://localhost:8000"
echo "📡 API Docs: http://localhost:8000/docs"
echo "🌐 Frontend: http://localhost:5173"

# Keep script running
wait