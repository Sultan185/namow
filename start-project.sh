#!/bin/bash
echo "🚀 Starting Full Stack Secure Environment..."

# Start the Backend Server (Laravel API)
cd /var/www/Eng:Ziad/namow-api
echo "Starting Backend API on http://127.0.0.1:8000"
php artisan serve --port=8000 &
BACKEND_PID=$!

# Start the Frontend Server (Next.js)
cd /var/www/Eng:Ziad/namow-client
echo "Starting Frontend Next.js Server on http://localhost:3000"
# Utilizing direct binary execution to bypass NPM environment missing scripts error
./node_modules/.bin/next dev &
FRONTEND_PID=$!

echo "✅ All Zero-Latency servers are running!"
echo "Press [CTRL+C] to stop."

# Wait for both processes
wait $BACKEND_PID $FRONTEND_PID
