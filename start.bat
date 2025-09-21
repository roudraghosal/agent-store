@echo off
echo 🚀 Starting AgentZ Store...

REM Check if dependencies are installed
if not exist node_modules (
    echo 📦 Installing dependencies...
    call npm install
)

if not exist react-app\node_modules (
    echo 📦 Installing React dependencies...
    cd react-app
    call npm install
    cd ..
)

REM Create logs directory if it doesn't exist
if not exist logs mkdir logs

REM Start backend server
echo 🔧 Starting backend server on port 3000...
start "Backend" cmd /k "npm start"

REM Wait a moment for backend to start
timeout /t 3 /nobreak >nul

REM Start frontend
echo 🎨 Starting frontend on port 3001...
cd react-app
start "Frontend" cmd /k "npm run dev"
cd ..

echo ✅ AgentZ Store is running!
echo 📱 Frontend: http://localhost:3001
echo 🔧 Backend: http://localhost:3000
echo 👨‍💼 Admin: http://localhost:3001/admin
echo 🔑 Admin Password: AgentZ2025!
echo.
echo Press any key to open the website...
pause >nul

REM Open the website
start http://localhost:3001