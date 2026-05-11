@echo off
REM YADAWY Art Marketplace - Automated Windows Setup Script
REM This script will install all dependencies and run the project

setlocal enabledelayedexpansion

REM Colors (using findstr trick for colored output)
set "GREEN=[32m"
set "RED=[31m"
set "YELLOW=[33m"
set "BLUE=[34m"
set "NC=[0m"

REM Check for administrator privileges
net session >nul 2>&1
if %errorlevel% neq 0 (
    echo Please run this script as Administrator
    pause
    exit /b 1
)

echo.
echo ===============================================
echo YADAWY Art Marketplace - Windows Setup Script
echo ===============================================
echo.
echo This script will:
echo 1. Check for required dependencies
echo 2. Install missing dependencies
echo 3. Clone or update the project repository
echo 4. Install project dependencies
echo 5. Setup the database
echo 6. Start the application
echo.

setlocal
:PROMPT
set /p CONTINUE="Continue? (y/n): "
if /i "%CONTINUE%"=="y" goto CONTINUE
if /i "%CONTINUE%"=="n" goto CANCEL
goto PROMPT

:CANCEL
echo Setup cancelled
exit /b 0

:CONTINUE
REM Step 1: Check for Node.js
echo.
echo Step 1: Checking for Node.js...
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo Node.js not found. Please install from https://nodejs.org/
    echo Choose LTS version (18 or higher)
    pause
    exit /b 1
) else (
    for /f "tokens=*" %%i in ('node -v') do set NODE_VER=%%i
    echo Node.js found: !NODE_VER!
)

REM Step 2: Check for MySQL
echo.
echo Step 2: Checking for MySQL...
where mysql >nul 2>&1
if %errorlevel% neq 0 (
    echo MySQL not found. Please install from https://dev.mysql.com/downloads/mysql/
    echo Or use MySQL from MySQL Community Server
    pause
    exit /b 1
) else (
    echo MySQL found
)

REM Step 3: Check for Git
echo.
echo Step 3: Checking for Git...
where git >nul 2>&1
if %errorlevel% neq 0 (
    echo Git not found. Please install from https://git-scm.com/
    pause
    exit /b 1
) else (
    for /f "tokens=*" %%i in ('git --version') do set GIT_VER=%%i
    echo !GIT_VER!
)

REM Step 4: Setup project directory
echo.
echo Step 4: Setting up project repository...
set /p PROJECT_PATH="Enter project directory (default C:\Projects\Yadawy-Ecommerce): "
if "!PROJECT_PATH!"=="" (
    set PROJECT_PATH=C:\Projects\Yadawy-Ecommerce
)

if exist "!PROJECT_PATH!\.git" (
    echo Project already exists at !PROJECT_PATH!
    cd /d "!PROJECT_PATH!"
    echo Pulling latest changes...
    git pull origin master
) else (
    if not exist "!PROJECT_PATH!" (
        mkdir "!PROJECT_PATH!"
    )
    echo Cloning repository...
    git clone https://github.com/kamelfcis/Yadawy-Ecommerce.git "!PROJECT_PATH!"
    cd /d "!PROJECT_PATH!"
)
echo Repository ready

REM Step 5: Create .env file
echo.
echo Step 5: Setting up environment configuration...
if exist ".env" (
    echo .env file already exists
    set /p OVERWRITE="Overwrite .env file? (y/n): "
    if /i "!OVERWRITE!"=="y" (
        copy .env.example .env >nul
        echo .env file created
    )
) else (
    copy .env.example .env >nul
    echo .env file created
)

echo.
set /p GEMINI_KEY="Enter your GEMINI_API_KEY (or press Enter to skip): "
if not "!GEMINI_KEY!"=="" (
    REM Update .env file with the key
    for /f "tokens=*" %%a in (.env) do (
        if "%%a:~0,16!"=="GEMINI_API_KEY=" (
            echo GEMINI_API_KEY=!GEMINI_KEY! >> .env.tmp
        ) else (
            echo %%a >> .env.tmp
        )
    )
    move /y .env.tmp .env >nul
    echo GEMINI_API_KEY updated
)

REM Step 6: Install backend dependencies
echo.
echo Step 6: Installing backend dependencies...
echo Running: npm install
call npm install
if %errorlevel% neq 0 (
    echo Failed to install backend dependencies
    pause
    exit /b 1
)
echo Backend dependencies installed

REM Step 7: Install frontend dependencies
echo.
echo Step 7: Installing frontend dependencies...
cd frontend
echo Running: npm install
call npm install
cd ..
if %errorlevel% neq 0 (
    echo Failed to install frontend dependencies
    pause
    exit /b 1
)
echo Frontend dependencies installed

REM Step 8: Setup MySQL database
echo.
echo Step 8: Setting up MySQL database...
echo Creating database 'marketplace'...
mysql -u root -e "CREATE DATABASE IF NOT EXISTS marketplace;"
if %errorlevel% neq 0 (
    echo Note: Database creation may have already been done
    echo You can manually create the database if needed
)

REM Step 9: Run database migration
echo.
echo Step 9: Running database migration...
echo Creating database tables...
call npm run migrate
if %errorlevel% neq 0 (
    echo Database migration failed
    echo Please check your MySQL configuration
    pause
    exit /b 1
)
echo Database migration completed

REM Step 10: Start the application
echo.
echo ===============================================
echo Step 10: Starting the application
echo ===============================================
echo.
echo The application has two components:
echo   1. Backend API (Port 3002)
echo   2. Frontend UI (Port 5173)
echo.
echo You can start them:
echo   Option 1: Run both in separate command windows (RECOMMENDED)
echo   Option 2: Run only the backend
echo.
set /p START_OPTION="Select option (1 or 2): "

if "!START_OPTION!"=="1" (
    echo.
    echo Starting both backend and frontend...
    echo.

    REM Start backend in new window
    echo Starting Backend API on port 3002...
    start "YADAWY Backend" cmd /k "cd /d "!PROJECT_PATH!" && npm run dev"

    timeout /t 3 /nobreak

    REM Start frontend in new window
    echo Starting Frontend on port 5173...
    start "YADAWY Frontend" cmd /k "cd /d "!PROJECT_PATH!\frontend" && npm run dev"

    echo.
    echo Both applications started!
    echo.
    echo Access your application:
    echo   Frontend:  http://localhost:5173
    echo   Backend:   http://localhost:3002
    echo   API Docs:  http://localhost:3002/api-docs

) else if "!START_OPTION!"=="2" (
    echo.
    echo Starting Backend API...
    call npm run dev
) else (
    echo Invalid option. Skipping startup.
    echo.
    echo To start manually, run:
    echo   Backend:  npm run dev
    echo   Frontend: cd frontend ^&^& npm run dev
)

echo.
echo ===============================================
echo Setup Complete!
echo ===============================================
echo.
echo Your YADAWY Art Marketplace is ready to use!
echo.
echo Next steps:
echo   1. Open http://localhost:5173 in your browser
echo   2. Check http://localhost:3002/api-docs for API documentation
echo   3. Start creating awesome art!
echo.

pause
