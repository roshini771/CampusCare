# 🏫 CampusCare – Student Management System

CampusCare is a web-based Student Management System developed using Java, Spring Boot and PostgreSQL. It provides an administrative interface to manage student information efficiently.

## 🎯 Project Objective

The objective of CampusCare is to simplify student record management by providing a centralized platform for administrators to add, view, update and delete student details.

## ✨ Features

- Admin Login Interface
- Student Dashboard
- Add New Student Records
- View Student Information
- Edit Existing Student Details
- Delete Student Records
- Search Student Records
- PostgreSQL Database Integration

## 🛠️ Technologies Used

**Backend**
- Java 21
- Spring Boot
- Spring Data JPA
- Maven

**Frontend**
- HTML5
- CSS3
- JavaScript

**Database**
- PostgreSQL

**Development Tools**
- Visual Studio Code
- Git and GitHub

## 📂 Project Structure

```text
CampusCare/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   └── test/
│   ├── pom.xml
│   └── mvnw
│
├── frontend/
│   ├── css/
│   ├── js/
│   ├── image/
│   ├── login.html
│   ├── dashboard.html
│   ├── add-student.html
│   └── edit-student.html
│
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites
- Java JDK 21
- PostgreSQL
- Visual Studio Code
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/roshini771/CampusCare.git
```

### 2. Configure PostgreSQL

Create a database named:

```sql
CREATE DATABASE campuscare;
```

Configure your database connection in `backend/src/main/resources/application.properties` using your local PostgreSQL credentials.

### 3. Run the Backend

Open the backend folder in the terminal:

```powershell
cd backend
.\mvnw.cmd spring-boot:run
```

The backend runs on:

`http://localhost:8080`

### 4. Run the Frontend

Open `frontend/login.html` using VS Code Live Server.

## 🚀 Future Enhancements

- Role-based authentication
- Student attendance management
- Class and department management
- Student performance reports
- Improved dashboard analytics

## 👩‍💻 Developer

**R Roshini**

B.Tech – Information Technology

GitHub: [roshini771](https://github.com/roshini771)

---

⭐ If you find this project interesting, feel free to explore the repository!