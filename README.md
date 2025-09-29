# 📊 Analytics Dashboard

A complete analytical dashboard system with user authentication, developed with Angular frontend and FastAPI backend.

## ✨ Features

- **🔐 JWT Authentication** - Secure user registration and login
- **📈 Interactive Dashboard** - Data visualization and metrics
- **🎨 Modern UI** - Interface built with Angular Material
- **🚀 RESTful API** - Scalable backend with FastAPI
- **🐘 PostgreSQL Database** - Robust data storage
- **🔒 CORS Configured** - Secure frontend-backend communication

## 🛠️ Technology Stack

### Frontend
- **Angular 17+** - Main framework
- **TypeScript** - Programming language
- **Angular Material** - UI components
- **RxJS** - Reactive state management
- **JWT Authentication** - Token-based authentication

### Backend
- **FastAPI** - Modern web framework
- **Python 3.12** - Backend language
- **SQLAlchemy** - Database ORM
- **PostgreSQL** - Relational database
- **JWT** - JSON Web Tokens for authentication
- **Uvicorn** - ASGI server

## 📁 Project Structure
DashboardProject/
├── 📂 backend/
│ ├── 📂 app/
│ │ ├── 🐍 init.py
│ │ ├── 🐍 database.py # Database configuration
│ │ ├── 🐍 models.py # SQLAlchemy models
│ │ ├── 🐍 schemas.py # Pydantic schemas
│ │ └── 🐍 auth.py # Authentication logic
│ ├── 🐍 main.py # Main FastAPI application
│ ├── 📄 requirements.txt # Python dependencies
│ └── 🐍 init_database.sql # Database initialization script
│
└── 📂 frontend/
├── 📂 src/
│ ├── 📂 app/
│ │ ├── 📂 components/ # Angular components
│ │ ├── 📂 services/ # HTTP services
│ │ ├── 🐍 app.config.ts # App configuration
│ │ └── 🐍 app.routes.ts # Application routes
│ └── 📄 main.ts # Entry point
├── 📄 package.json # Node.js dependencies
└── 📄 angular.json # Angular CLI configuration

text

## ⚙️ Installation & Setup

### Prerequisites
- **Node.js** 18+ and npm
- **Python** 3.12+
- **PostgreSQL** 14+

### 1. Clone Repository
```bash
git clone https://github.com/your-username/analytics-dashboard.git
cd analytics-dashboard
2. Backend Setup
bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # Linux/Mac
# venv\Scripts\activate   # Windows

# Install dependencies
pip install -r requirements.txt

# Configure PostgreSQL database
# Edit database.py with your credentials:
# DATABASE_URL = "postgresql://user:password@localhost:5432/db_name"
3. Frontend Setup
bash
cd frontend

# Install dependencies
npm install

# Install additional components
npm install @angular/material @angular/cdk @angular/animations
npm install @auth0/angular-jwt
🚀 Running the Application
Start Backend
bash
cd backend
source venv/bin/activate
uvicorn main:app --reload --host 0.0.0.0 --port 8000
API available at: http://localhost:8000
Auto-generated docs: http://localhost:8000/docs

Start Frontend
bash
cd frontend
ng serve
Application available at: http://localhost:4200

📡 API Endpoints
Authentication
POST /register - Register new user

POST /token - Login (get JWT)

Data (Protected)
GET /sales/summary - Sales summary

GET /sales/by-category - Sales by category

POST /sales/add - Add new sales record

🔧 Development Configuration
Environment Variables
Create .env file in backend directory:

env
DATABASE_URL=postgresql://user:password@localhost:5432/analytics_db
SECRET_KEY=your-jwt-secret-key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
Database Setup
sql
-- Execute in PostgreSQL
CREATE DATABASE analytics_db;
CREATE USER analytics_user WITH PASSWORD 'password';
GRANT ALL PRIVILEGES ON DATABASE analytics_db TO analytics_user;
👤 Test Users
System includes sample users:

admin / password123

user1 / password123

🎯 Key Features
🔐 Authentication System
Secure user registration

JWT token login

Frontend route protection

Backend authentication middleware

📊 Analytical Dashboard
Key metrics summary

Sales charts by category

Date and category filters

Interactive data table

🛡️ Security
Bcrypt hashed passwords

JWT tokens with expiration

Configured CORS protection

Pydantic data validation

🤝 Contributing
Fork the project

Create a feature branch (git checkout -b feature/AmazingFeature)

Commit changes (git commit -m 'Add some AmazingFeature')

Push to the branch (git push origin feature/AmazingFeature)

Open a Pull Request

