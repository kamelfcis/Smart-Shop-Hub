#!/bin/bash

# YADAWY Art Marketplace - Automated Mac Setup Script
# This script will install all dependencies and run the project

set -e  # Exit on error

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Functions
print_header() {
    echo -e "\n${BLUE}═══════════════════════════════════════════${NC}"
    echo -e "${BLUE}$1${NC}"
    echo -e "${BLUE}═══════════════════════════════════════════${NC}\n"
}

print_success() {
    echo -e "${GREEN}✓ $1${NC}"
}

print_error() {
    echo -e "${RED}✗ $1${NC}"
}

print_warning() {
    echo -e "${YELLOW}⚠ $1${NC}"
}

print_info() {
    echo -e "${BLUE}ℹ $1${NC}"
}

# Check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Main Script Start
print_header "YADAWY Art Marketplace - Mac Setup Script"

echo "This script will:"
echo "1. Check for required dependencies"
echo "2. Install missing dependencies (with your permission)"
echo "3. Clone or update the project repository"
echo "4. Install project dependencies"
echo "5. Setup the database"
echo "6. Start the application"
echo ""
read -p "Continue? (y/n) " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    print_error "Setup cancelled"
    exit 1
fi

# Step 1: Check for Homebrew
print_header "Step 1: Checking for Homebrew"
if ! command_exists brew; then
    print_warning "Homebrew not found. Installing..."
    /bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"
    print_success "Homebrew installed"
else
    print_success "Homebrew found"
fi

# Step 2: Check and install Node.js
print_header "Step 2: Checking for Node.js"
if ! command_exists node; then
    print_warning "Node.js not found. Installing..."
    brew install node@18
    print_success "Node.js installed"
else
    NODE_VERSION=$(node -v)
    print_success "Node.js found: $NODE_VERSION"
fi

# Step 3: Check and install MySQL
print_header "Step 3: Checking for MySQL"
if ! command_exists mysql; then
    print_warning "MySQL not found. Installing..."
    brew install mysql
    brew services start mysql
    print_success "MySQL installed and started"
else
    print_success "MySQL found"
    if ! brew services list | grep -q "mysql.*started"; then
        print_info "Starting MySQL service..."
        brew services start mysql
    fi
    print_success "MySQL is running"
fi

# Step 4: Check and install Git
print_header "Step 4: Checking for Git"
if ! command_exists git; then
    print_warning "Git not found. Installing..."
    brew install git
    print_success "Git installed"
else
    GIT_VERSION=$(git --version)
    print_success "Git found: $GIT_VERSION"
fi

# Step 5: Clone or navigate to project
print_header "Step 5: Setting up project repository"

read -p "Enter project directory path (default: ~/Projects/Yadawy-Ecommerce): " PROJECT_PATH
PROJECT_PATH="${PROJECT_PATH:=~/Projects/Yadawy-Ecommerce}"

# Expand ~ to home directory
PROJECT_PATH="${PROJECT_PATH/#\~/$HOME}"

if [ -d "$PROJECT_PATH/.git" ]; then
    print_info "Project already exists at $PROJECT_PATH"
    cd "$PROJECT_PATH"
    print_info "Pulling latest changes..."
    git pull origin master
    print_success "Repository updated"
else
    print_info "Creating project directory..."
    mkdir -p "$(dirname "$PROJECT_PATH")"
    print_info "Cloning repository..."
    git clone https://github.com/kamelfcis/Yadawy-Ecommerce.git "$PROJECT_PATH"
    cd "$PROJECT_PATH"
    print_success "Repository cloned"
fi

# Step 6: Create .env file
print_header "Step 6: Setting up environment configuration"

if [ -f ".env" ]; then
    print_warning ".env file already exists"
    read -p "Overwrite .env file? (y/n) " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        print_info "Keeping existing .env file"
    else
        cp .env.example .env
        print_success ".env file created"
    fi
else
    cp .env.example .env
    print_success ".env file created"
fi

# Prompt for Gemini API Key
print_info "Configure your environment variables:"
read -p "Enter your GEMINI_API_KEY (or press Enter to skip): " GEMINI_KEY
if [ ! -z "$GEMINI_KEY" ]; then
    # Update .env file with the key (Mac-compatible sed)
    sed -i '' "s|GEMINI_API_KEY=.*|GEMINI_API_KEY=$GEMINI_KEY|" .env
    print_success "GEMINI_API_KEY updated"
fi

# Step 7: Install backend dependencies
print_header "Step 7: Installing backend dependencies"
print_info "Running: npm install"
npm install
print_success "Backend dependencies installed"

# Step 8: Install frontend dependencies
print_header "Step 8: Installing frontend dependencies"
cd frontend
print_info "Running: npm install"
npm install
cd ..
print_success "Frontend dependencies installed"

# Step 9: Setup MySQL database
print_header "Step 9: Setting up MySQL database"

# Check if database exists
DB_EXISTS=$(mysql -u root -e "SHOW DATABASES LIKE 'marketplace'" 2>/dev/null | grep -c marketplace || echo "0")

if [ "$DB_EXISTS" -eq 0 ]; then
    print_info "Creating database 'marketplace'..."
    mysql -u root -e "CREATE DATABASE marketplace;"
    print_success "Database created"
else
    print_success "Database 'marketplace' already exists"
fi

# Step 10: Run database migration
print_header "Step 10: Running database migration"
print_info "Creating database tables..."
npm run migrate
print_success "Database migration completed"

# Step 11: Start the application
print_header "Step 11: Starting the application"
echo ""
print_info "Ready to start the application!"
echo ""
echo "The application has two components:"
echo "  1. Backend API (Port 3002)"
echo "  2. Frontend UI (Port 5173)"
echo ""
echo "You can start them in different ways:"
echo "  Option 1: Run both in separate terminals (RECOMMENDED for development)"
echo "  Option 2: Run only the backend"
echo ""
read -p "Select option (1 or 2): " -n 1 START_OPTION
echo ""

if [ "$START_OPTION" = "1" ]; then
    print_success "Starting both backend and frontend..."
    echo ""
    print_warning "Please note: This will open two terminal windows"
    echo ""

    # Start backend in a new terminal window
    print_info "Starting Backend API on port 3002..."
    osascript <<EOF
tell application "Terminal"
    create window with default settings
    do script "cd '$PROJECT_PATH' && npm run dev"
end tell
EOF

    sleep 3

    # Start frontend in another new terminal window
    print_info "Starting Frontend on port 5173..."
    osascript <<EOF
tell application "Terminal"
    create window with default settings
    do script "cd '$PROJECT_PATH/frontend' && npm run dev"
end tell
EOF

    echo ""
    print_success "Both applications started!"
    echo ""
    echo -e "${GREEN}Access your application:${NC}"
    echo "  Frontend:  ${BLUE}http://localhost:5173${NC}"
    echo "  Backend:   ${BLUE}http://localhost:3002${NC}"
    echo "  API Docs:  ${BLUE}http://localhost:3002/api-docs${NC}"

elif [ "$START_OPTION" = "2" ]; then
    print_info "Starting Backend API..."
    npm run dev
else
    print_warning "Invalid option. Skipping startup."
    echo ""
    echo "To start manually, run:"
    echo "  Backend:  cd $PROJECT_PATH && npm run dev"
    echo "  Frontend: cd $PROJECT_PATH/frontend && npm run dev"
fi

print_header "Setup Complete! 🎉"
echo ""
echo -e "${GREEN}Your YADAWY Art Marketplace is ready to use!${NC}"
echo ""
echo "Next steps:"
echo "  1. Open http://localhost:5173 in your browser"
echo "  2. Check http://localhost:3002/api-docs for API documentation"
echo "  3. Start creating awesome art!"
echo ""
