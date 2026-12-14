# Student Management System

A full-stack web application to manage student records with a React frontend, Spring Boot REST API, and MongoDB database.

## Features

- Dashboard with student statistics and recent records
- Add new students
- View and search student records
- Update existing student information
- Delete student records
- Email uniqueness validation
- Input validation for student details
- Real-time frontend updates after CRUD operations
- RESTful API architecture

## Tech Stack

**Frontend**
- React
- JavaScript
- Vite
- React Router
- CSS

**Backend**
- Java
- Spring Boot
- Spring Data MongoDB
- Spring Validation
- Maven

**Database**
- MongoDB

## Project Structure

```text
student-management-system/
├── backend/
│   ├── src/
│   ├── pom.xml
│   └── mvnw.cmd
│
├── frontend/
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── index.html
│
└── README.md
```

## Prerequisites

Make sure you have installed:

- Java JDK 27
- Node.js and npm
- MongoDB Community Server
- Git

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd student-management-system
```

### 2. Start MongoDB

Make sure your local MongoDB server is running.

The application currently uses the following database configuration:

```properties
spring.mongodb.uri=mongodb://localhost:27017/student_management
```

### 3. Run the Backend

Open a terminal in the backend directory:

```bash
cd backend
```

Run the Spring Boot application:

**Windows:**
```powershell
.\mvnw.cmd spring-boot:run
```

The backend will run at:

`http://localhost:8080`

### 4. Run the Frontend

Open another terminal in the frontend directory:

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

The frontend will run at:

`http://localhost:5173`

## API Endpoints

Base URL: `http://localhost:8080/students`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/students` | Retrieve all students |
| GET | `/students?keyword=value` | Search students |
| GET | `/students/{id}` | Retrieve a student by ID |
| POST | `/students` | Add a student |
| PUT | `/students/{id}` | Update a student |
| DELETE | `/students/{id}` | Delete a student |

## Database

The application uses MongoDB with:

- Database: `student_management`
- Collection: `students`

Student records are stored as MongoDB documents.

## Future Improvements

- User authentication and authorization
- Pagination and sorting
- Deployment to a cloud platform
- Improved dashboard analytics

---

**Built with React, Spring Boot, and MongoDB.**