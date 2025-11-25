# 📊 Polling Application - Full-Stack Project

A complete full-stack polling application built with **Spring Boot** and **React** that allows users to create polls, vote, and view real-time results with modern UI/UX.

---

## 🎯 Project Overview

This is a comprehensive academic project demonstrating professional software engineering practices, including:
- ✅ Complete SWEBOK-compliant documentation
- ✅ Multi-tier architecture (Presentation, Business Logic, Data)
- ✅ JWT-based authentication and authorization
- ✅ Duplicate vote prevention with database constraints
- ✅ Modern, responsive UI with Ant Design
- ✅ RESTful API design
- ✅ Database migrations with Flyway

---

## 🚀 Features

### User Management
- 🔐 User registration and login
- 🔑 JWT token-based authentication
- 👤 Role-based access control (ROLE_USER, ROLE_ADMIN)
- 💾 Secure password hashing with BCrypt

### Poll Management
- ➕ Create polls with multiple options (minimum 2)
- 📋 View all polls ordered by creation date
- 🗳️ Vote on polls with duplicate prevention
- 📊 Real-time results visualization with progress bars
- ✅ Vote status tracking (hasVoted flag)

### UI/UX
- 🎨 Modern gradient design with Ant Design v5
- 📱 Fully responsive (mobile, tablet, desktop)
- ⚡ Smooth animations and transitions
- 🔒 Protected routes for authenticated users
- 🌈 Professional color scheme and typography

---

## 🛠️ Technology Stack

### Backend
- **Framework**: Spring Boot 3.2.0
- **Language**: Java 17+
- **Database**: MySQL 8.x
- **ORM**: Spring Data JPA (Hibernate)
- **Security**: Spring Security + JWT (io.jsonwebtoken:jjwt 0.12.3)
- **Migration**: Flyway
- **Build Tool**: Maven

### Frontend
- **Framework**: React 18.2.0
- **Build Tool**: Vite 5.0
- **UI Library**: Ant Design 5.12.0
- **Routing**: React Router v6.20.0
- **HTTP Client**: Axios 1.6.2
- **Language**: JavaScript (ES6+)

### Database
- **RDBMS**: MySQL 8.0+
- **Tables**: users, polls, options, votes
- **Constraints**: Foreign keys, unique constraints for duplicate prevention

---

## 📁 Project Structure

```
polling-app-fullstack/
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/com/polling/app/
│   │   │   │   ├── controller/      # REST controllers
│   │   │   │   ├── service/         # Business logic
│   │   │   │   ├── repository/      # Data access layer
│   │   │   │   ├── model/           # JPA entities
│   │   │   │   ├── security/        # JWT & Security config
│   │   │   │   ├── dto/             # Data Transfer Objects
│   │   │   │   └── PollingApplication.java
│   │   │   └── resources/
│   │   │       ├── application.properties
│   │   │       └── db/migration/    # Flyway scripts
│   │   └── test/                    # Unit & integration tests
│   └── pom.xml
│
├── frontend/
│   ├── src/
│   │   ├── components/              # Reusable components
│   │   │   ├── Navbar.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── PollCard.jsx
│   │   ├── pages/                   # Page components
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── PollList.jsx
│   │   │   ├── CreatePoll.jsx
│   │   │   ├── PollDetails.jsx
│   │   │   └── PollResults.jsx
│   │   ├── services/                # API services
│   │   │   ├── api.js
│   │   │   └── auth.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
│
├── documentation/
│   ├── SRS.md                       # Software Requirements Specification
│   ├── SDS.md                       # Software Design Specification
│   ├── TestPlan.md                  # Test Plan & Test Cases
│   ├── ProjectPlan.md               # Gantt Chart, WBS, Timeline
│   ├── API.md                       # API Documentation
│   └── PostmanCollection.json       # Postman API Collection
│
└── README.md                        # This file
```

---

## 🔧 Prerequisites

Before running this application, ensure you have:

- **Java 17 or higher** ([Download](https://www.oracle.com/java/technologies/downloads/))
- **Node.js 18 or higher** ([Download](https://nodejs.org/))
- **MySQL 8.0 or higher** ([Download](https://dev.mysql.com/downloads/))
- **Maven 3.6+** (usually bundled with Java)
- **Git** (for cloning the repository)

---

## ⚙️ Installation & Setup

### 1. Database Setup

**Start MySQL server** and create the database:

```sql
CREATE DATABASE polling_app;
```

**Note**: The application uses the following credentials (configured in `application.properties`):
- **Username**: `root`
- **Password**: `balu@123`

If your MySQL uses different credentials, update `backend/src/main/resources/application.properties`:

```properties
spring.datasource.username=your_username
spring.datasource.password=your_password
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

**Option A: Using Maven Wrapper (Recommended)**
```bash
./mvnw clean install
./mvnw spring-boot:run
```

**Option B: Using System Maven**
```bash
mvn clean install
mvn spring-boot:run
```

The backend server will start on **http://localhost:8080**

**Verify Backend**:
- Flyway migrations will automatically create all tables
- Check console for "Started PollingApplication"
- Test with: `curl http://localhost:8080/auth/signup`

### 3. Frontend Setup

Open a **new terminal** and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:
```bash
npm install
```

Start the development server:
```bash
npm run dev
```

The frontend will start on **http://localhost:5173**

**Verify Frontend**:
- Browser should automatically open
- You should see the login page
- Check console for Vite dev server message

---

## 🎮 Usage

### 1. **Create an Account**
- Navigate to http://localhost:5173
- Click "Sign Up"
- Enter username, email, and password (min 6 characters)
- You'll be automatically logged in

### 2. **Create a Poll**
- Click "Create Poll" in the navbar
- Enter your question (max 500 characters)
- Add at least 2 options
- Click "Create Poll"

### 3. **Vote on a Poll**
- View all polls on the main page
- Click on any poll card
- Select your preferred option
- Click "Submit Vote"

### 4. **View Results**
- After voting, you'll be redirected to results
- Or click on any poll you've already voted on
- See vote counts and percentages with progress bars

### 5. **Logout**
- Click "Logout" in the navbar
- You'll be redirected to the login page

---

## 🔌 API Endpoints

### Authentication
- `POST /auth/signup` - Register new user
- `POST /auth/login` - Login and get JWT token

### Polls (Requires Authentication)
- `GET /polls` - Get all polls
- `POST /polls` - Create new poll
- `GET /polls/{id}` - Get poll details
- `POST /polls/{id}/vote` - Vote on poll
- `GET /polls/{id}/results` - Get poll results

**Full API documentation**: See `documentation/API.md`

---

## 🧪 Testing

### Backend Testing

**Run all tests**:
```bash
cd backend
mvn test
```

**Run with coverage**:
```bash
mvn clean test jacoco:report
```

### Frontend Testing

```bash
cd frontend
npm test
```

### API Testing with Postman

1. Import `documentation/PostmanCollection.json`
2. Set environment variable `baseUrl` to `http://localhost:8080`
3. Run the collection

---

## 📚 Academic Deliverables

This project includes complete academic documentation:

### ✅ Software Requirements Specification (SRS)
- **Location**: `documentation/SRS.md`
- **Contents**: Functional requirements (FR1-FR10), non-functional requirements (NFR1-NFR8), use case diagrams, RTM, domain assumptions

### ✅ Software Design Specification (SDS)
- **Location**: `documentation/SDS.md`
- **Contents**: 3-tier architecture, ER diagram, class diagrams, sequence diagrams, design patterns

### ✅ Test Plan & Test Cases
- **Location**: `documentation/TestPlan.md`
- **Contents**: Test strategy, 40+ test cases (backend, frontend, security, performance), test execution templates

### ✅ Project Plan
- **Location**: `documentation/ProjectPlan.md`
- **Contents**: Gantt chart, WBS, 8-week timeline, risk management, resource allocation

### ✅ API Documentation
- **Location**: `documentation/API.md`
- **Contents**: All endpoints with request/response examples, error codes, cURL examples

### ✅ Postman Collection
- **Location**: `documentation/PostmanCollection.json`
- **Contents**: Ready-to-import collection with all API endpoints

---

## 🏗️ Architecture

### High-Level Architecture (3-Tier)

```
┌─────────────────────────────────────┐
│   Presentation Layer (React)        │
│   - Components, Pages, Services     │
└──────────────┬──────────────────────┘
               │ HTTP/HTTPS + JWT
┌──────────────▼──────────────────────┐
│   Business Logic Layer (Spring)     │
│   - Controllers, Services, Security │
└──────────────┬──────────────────────┘
               │ JDBC/JPA
┌──────────────▼──────────────────────┐
│   Data Layer (MySQL)                │
│   - Tables, Constraints, Indexes    │
└─────────────────────────────────────┘
```

### Design Patterns Used
- **MVC (Model-View-Controller)**: Layered architecture
- **DTO (Data Transfer Object)**: Separate request/response objects
- **Repository Pattern**: Data access abstraction
- **Dependency Injection**: Spring's @Autowired
- **Filter Chain**: JWT authentication filter

---

## 🔒 Security Features

- ✅ **Password Hashing**: BCrypt with cost factor 10
- ✅ **JWT Authentication**: Stateless token-based auth
- ✅ **Token Expiration**: 24-hour validity
- ✅ **CORS Protection**: Configured for frontend origin
- ✅ **SQL Injection Prevention**: JPA parameterized queries
- ✅ **XSS Prevention**: React's automatic escaping
- ✅ **Duplicate Vote Prevention**: Database unique constraint

---

## 📊 Database Schema

### Tables

**users**
- `id` (PK), `username` (UNIQUE), `email` (UNIQUE), `password`, `roles`, `created_at`

**polls**
- `id` (PK), `question`, `created_by` (FK → users), `created_at`

**options**
- `id` (PK), `option_text`, `poll_id` (FK → polls)

**votes**
- `id` (PK), `user_id` (FK → users), `option_id` (FK → options), `poll_id` (FK → polls), `voted_at`
- **UNIQUE CONSTRAINT**: (user_id, poll_id) - prevents duplicate voting

---

## 🎨 UI/UX Highlights

- **Modern Design**: Gradient backgrounds, smooth shadows
- **Typography**: Inter font family for professional look
- **Color Scheme**: Purple gradient (#667eea → #764ba2)
- **Animations**: Smooth transitions on hover and interactions
- **Responsive**: Mobile-first design with breakpoints
- **Accessibility**: Semantic HTML, ARIA labels

---

## 🐛 Troubleshooting

### Backend Issues

**Problem**: `Access denied for user 'root'@'localhost'`  
**Solution**: Update MySQL password in `application.properties`

**Problem**: `Table 'polling_app.users' doesn't exist`  
**Solution**: Ensure Flyway migrations ran successfully. Check console logs.

**Problem**: Port 8080 already in use  
**Solution**: Change port in `application.properties`: `server.port=8081`

### Frontend Issues

**Problem**: `CORS error` when calling API  
**Solution**: Verify backend CORS configuration allows `http://localhost:5173`

**Problem**: `Cannot find module 'antd'`  
**Solution**: Run `npm install` in frontend directory

**Problem**: Blank page after login  
**Solution**: Check browser console for errors. Verify token is stored in localStorage.

---

## 🚀 Production Deployment

### Backend Deployment

1. Update `application.properties` for production database
2. Set secure JWT secret key
3. Build JAR: `mvn clean package`
4. Run: `java -jar target/polling-app-1.0.0.jar`

### Frontend Deployment

1. Update API base URL in `src/services/api.js`
2. Build: `npm run build`
3. Deploy `dist` folder to web server (Nginx, Apache, Vercel, Netlify)

---

## 📝 SWEBOK Compliance

This project follows **Software Engineering Body of Knowledge (SWEBOK)** guidelines:

- ✅ **Requirements Engineering**: Complete SRS with functional/non-functional requirements
- ✅ **Software Design**: Detailed SDS with architecture and UML diagrams
- ✅ **Software Construction**: Clean code, naming conventions, modularity
- ✅ **Software Testing**: Comprehensive test plan with multiple testing levels
- ✅ **Software Maintenance**: Modular design for easy updates
- ✅ **Software Configuration Management**: Git version control
- ✅ **Software Quality**: Code reviews, testing, documentation

---

## 🎓 Academic Evaluation Criteria

### ✅ Complexity Assessment
- Multi-layer architecture (Presentation, Business, Data)
- Authentication & authorization with JWT
- Complex voting logic with constraints
- Reusable components and services

### ✅ Requirement Engineering
- Complete SRS with FR/NFR
- Use case diagrams
- RTM (Requirement Traceability Matrix)
- Domain assumptions documented

### ✅ Quality Assurance
- Test strategy and test plan
- 40+ test cases (unit, integration, system)
- Postman collection for API testing
- Security and performance testing

### ✅ Design Specification
- High-level and low-level architecture
- ER diagram, class diagram, sequence diagrams
- Component architecture
- Design patterns documented

### ✅ Standards & Best Practices
- Layered architecture
- REST API standards
- Security best practices (BCrypt, JWT)
- Coding conventions (Java, JavaScript)
- Modular and reusable code

### ✅ Interface Quality
- Modern, professional UI/UX
- Responsive design
- Accessibility considerations
- Consistent theme and styling

### ✅ Aesthetic Qualities
- Clean Ant Design components
- Gradient backgrounds
- Smooth animations
- Professional color scheme

### ✅ Code Reusability & Modularity
- Reusable React components
- Service layer abstraction
- Repository pattern
- DTO pattern

---

## 👥 Contributors

- **Developer**: Full-Stack Development
- **Academic Supervisor**: Project Guidance

---

## 📄 License

This is an academic project created for educational purposes.

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section
2. Review documentation in `documentation/` folder
3. Check API documentation for endpoint details

---

## 🎉 Acknowledgments

- **Spring Boot Team** for the excellent framework
- **React Team** for the powerful UI library
- **Ant Design Team** for beautiful components
- **Academic Institution** for project guidance

---

**Project Status**: ✅ Complete  
**Version**: 1.0.0  
**Last Updated**: November 2025

---

## Quick Start Commands

```bash
# Backend
cd backend && mvn spring-boot:run

# Frontend (new terminal)
cd frontend && npm install && npm run dev
```

**Access Application**: http://localhost:5173  
**API Base URL**: http://localhost:8080
