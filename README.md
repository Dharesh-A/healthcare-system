# 🏥 Healthcare & Wellness Management System

A comprehensive full-stack healthcare management system built with **React.js** and **Spring Boot** microservices architecture.

## 📋 Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [User Roles](#user-roles)
- [Security](#security)
- [Testing](#testing)
- [Contributing](#contributing)

## ✨ Features

### 👤 **Patient Features**
- User registration and secure login
- Browse and book appointments with healthcare providers
- Enroll in wellness programs with integrated payment processing
- View personal health records and medical history
- Track payment history and transaction details
- Responsive dashboard with quick actions

### 👨⚕️ **Healthcare Provider Features**
- Secure login with role-based access
- Manage appointment schedules and availability
- View and confirm patient appointments
- Add and update patient health records
- Patient management dashboard
- Set custom availability slots

### 👨💼 **Admin Features**
- Admin-only login (no registration allowed)
- System-wide reporting and analytics
- Monitor all appointments across the platform
- User management and system oversight
- Real-time statistics dashboard

### 💳 **Payment & Wellness**
- Integrated payment processing for wellness services
- Transaction tracking with unique IDs
- Wellness program enrollment and progress tracking
- Multiple wellness service options

## 🛠️ Tech Stack

### **Frontend**
- **React.js 18** - Modern UI library
- **React Router 6** - Client-side routing
- **Bootstrap 5** - Responsive UI framework
- **Axios** - HTTP client for API calls
- **React Hooks** - State management

### **Backend**
- **Spring Boot 3.2.0** - Java framework
- **Spring Security** - Authentication & authorization
- **Spring Data JPA** - Database abstraction
- **JWT (JSON Web Tokens)** - Secure authentication
- **BCrypt** - Password hashing
- **MySQL** - Relational database
- **Maven** - Dependency management
- **Swagger/OpenAPI** - API documentation

### **Architecture**
- **Microservices** - Domain-driven service separation
- **API Gateway** - Centralized routing
- **RESTful APIs** - Standard HTTP methods
- **JWT Authentication** - Stateless security

## 🏗️ System Architecture

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────────┐
│   React.js      │    │   API Gateway   │    │   Microservices     │
│   Frontend      │───▶│   (Port 8090)   │───▶│                     │
│   (Port 3000)   │    │                 │    │  ┌─────────────────┐│
└─────────────────┘    └─────────────────┘    │  │ User Service    ││
                                              │  │ (Port 8081)     ││
                                              │  └─────────────────┘│
                                              │  ┌─────────────────┐│
                                              │  │ Appointment     ││
                                              │  │ Service         ││
                                              │  │ (Port 8082)     ││
                                              │  └─────────────────┘│
                                              │  ┌─────────────────┐│
                                              │  │ Wellness        ││
                                              │  │ Service         ││
                                              │  │ (Port 8083)     ││
                                              │  └─────────────────┘│
                                              └─────────────────────┘
                                                        │
                                              ┌─────────────────────┐
                                              │   MySQL Databases   │
                                              │                     │
                                              │  ┌─────────────────┐│
                                              │  │ user_db         ││
                                              │  │ appointment_db  ││
                                              │  │ wellness_db     ││
                                              │  └─────────────────┘│
                                              └─────────────────────┘
```

## 📋 Prerequisites

- **Java 17+** - For Spring Boot applications
- **Node.js 16+** - For React frontend
- **MySQL 8.0+** - Database server
- **Maven 3.6+** - Java build tool
- **npm/yarn** - Node package manager

## 🚀 Installation & Setup

### 1. **Clone Repository**
```bash
git clone <repository-url>
cd healthcare-system
```

### 2. **Database Setup**
```sql
-- Create databases
CREATE DATABASE user_db;
CREATE DATABASE appointment_db;
CREATE DATABASE wellness_db;

-- Create MySQL user (optional)
CREATE USER 'healthcare_user'@'localhost' IDENTIFIED BY 'password';
GRANT ALL PRIVILEGES ON user_db.* TO 'healthcare_user'@'localhost';
GRANT ALL PRIVILEGES ON appointment_db.* TO 'healthcare_user'@'localhost';
GRANT ALL PRIVILEGES ON wellness_db.* TO 'healthcare_user'@'localhost';
FLUSH PRIVILEGES;
```

### 3. **Backend Setup**

Update database configuration in each service's `application.yml`:
```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/{database_name}
    username: root  # or healthcare_user
    password: your_password
```

### 4. **Start Backend Services**

**Option A: Using Batch Script (Windows)**
```bash
start-microservices.bat
```

**Option B: Manual Start**
```bash
# Terminal 1: User Service
cd user-service
mvn spring-boot:run

# Terminal 2: Appointment Service
cd appointment-service
mvn spring-boot:run

# Terminal 3: Wellness Service
cd wellness-service
mvn spring-boot:run

# Terminal 4: API Gateway
cd api-gateway
mvn spring-boot:run
```

### 5. **Frontend Setup**
```bash
cd frontend
npm install
npm start
```

### 6. **Verify Installation**
- Frontend: http://localhost:3000
- API Gateway: http://localhost:8090
- Swagger UI: http://localhost:8081/swagger-ui.html

## 🎯 Usage

### **Default Admin Credentials**
- **Email:** `admin@healthcare.com`
- **Password:** `admin123`

### **Sample Provider Credentials**
- **Doctor:** `john.smith@hospital.com` / `password123`
- **Wellness Provider:** `mike.wilson@wellness.com` / `password123`

### **Patient Registration**
1. Visit http://localhost:3000/register
2. Fill registration form
3. Select account type (Patient/Doctor/Wellness Provider)
4. Login with created credentials

### **Typical User Flows**

#### **Patient Flow:**
1. Register → Login → Dashboard
2. Browse Providers → Book Appointment
3. Browse Wellness Services → Enroll (Payment)
4. View Health Records → View Payment History

#### **Provider Flow:**
1. Login → Provider Dashboard
2. Set Availability → Manage Schedule
3. View Appointments → Confirm/Complete
4. Add Health Records → Manage Patients

#### **Admin Flow:**
1. Login (admin@healthcare.com)
2. View System Reports → Monitor Statistics
3. View All Appointments → System Oversight

## 📚 API Documentation

### **Authentication Endpoints**
```
POST /api/auth/register - User registration
POST /api/auth/login    - User login (returns JWT)
```

### **User Management**
```
GET  /api/users/{id}                    - Get user details
GET  /api/providers                     - List all providers
POST /api/health-records                - Add health record
GET  /api/health-records/patient/{id}   - Get patient records
```

### **Appointments**
```
POST /api/appointments                  - Book appointment
GET  /api/appointments/patient/{id}     - Patient appointments
GET  /api/appointments/provider/{id}    - Provider appointments
PUT  /api/appointments/{id}/status      - Update appointment status
```

### **Wellness & Payments**
```
GET  /api/services                      - List wellness programs
POST /api/services/enroll               - Enroll in program
POST /api/payments                      - Process payment
GET  /api/payments/{id}                 - Payment history
```

### **Admin (Requires ADMIN role)**
```
GET /api/admin/reports                  - System statistics
GET /api/appointments                   - All appointments
```

**Swagger Documentation:** http://localhost:8081/swagger-ui.html

## 🗄️ Database Schema

### **User Service (user_db)**
- `users` - System users with roles
- `health_records` - Patient medical records

### **Appointment Service (appointment_db)**
- `appointments` - Patient-provider appointments
- `availability` - Provider schedule slots

### **Wellness Service (wellness_db)**
- `wellness_programs` - Available wellness services
- `enrollments` - Patient program enrollments
- `payments` - Payment transactions

## 👥 User Roles

| Role | Permissions |
|------|-------------|
| **PATIENT** | Book appointments, enroll in wellness programs, view own records |
| **DOCTOR** | Manage appointments, add health records, set availability |
| **WELLNESS_PROVIDER** | Manage wellness appointments, set availability |
| **ADMIN** | System oversight, reports, monitor all activities |

## 🔐 Security

### **Authentication**
- **JWT Tokens** - Stateless authentication
- **BCrypt Hashing** - Secure password storage
- **Role-based Access** - Endpoint protection

### **Authorization**
- **Spring Security** - Method-level security
- **JWT Validation** - Request authentication
- **CORS Configuration** - Cross-origin requests

### **Admin Security**
- **No Registration** - Admin cannot register
- **Fixed Credentials** - Pre-created admin user
- **System Access** - Full system privileges

## 🧪 Testing

### **Manual Testing**
1. Start all services
2. Test user registration and login
3. Test role-based features
4. Verify payment processing
5. Check health records functionality

### **API Testing**
- Use Swagger UI for endpoint testing
- Postman collection available
- JWT token required for protected endpoints

### **Test Credentials**
```
Admin: admin@healthcare.com / admin123
Doctor: john.smith@hospital.com / password123
Wellness: mike.wilson@wellness.com / password123
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

---

**Built with ❤️ using React.js and Spring Boot**