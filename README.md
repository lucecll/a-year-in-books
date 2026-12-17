<div align="center">

# 📚 A Year in Books

### Your reading journey, one book at a time.

*A cozy little corner of the internet to track your books, celebrate your reading milestones, and look back on the stories that shaped your year.*

![React](https://img.shields.io/badge/React-TypeScript-7B2D42?style=flat-square&logo=react&logoColor=white)
![Spring Boot](https://img.shields.io/badge/Spring_Boot-Java-7B2D42?style=flat-square&logo=springboot&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-7B2D42?style=flat-square&logo=postgresql&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Frontend-7B2D42?style=flat-square&logo=vite&logoColor=white)

</div>

---

## ✨ About

**A Year in Books** is a personal reading journal designed for book lovers who want to keep track of their literary adventures.

Whether you're working toward a yearly reading goal, discovering your favorite genres, or simply looking back at everything you've read, this application brings your reading journey together in one beautiful place.

Inspired by cozy libraries, handwritten reading journals, and the simple joy of finishing a good book.

## 📖 Features

### 📚 Your Personal Library

Keep a record of the books you've read.

- Add books to your collection.
- Record titles, authors, and genres.
- Track reading dates.
- Rate your books.
- Record the number of pages.
- Edit and manage your collection.
- Browse and filter your library.

### 📊 Reading Dashboard

Get an overview of your reading year.

- **Books read:** See how many books you've finished.
- **Pages read:** Track the pages you've explored.
- **Average rating:** Discover how you've rated your reads.
- **Favorite genre:** Find out which genre you've enjoyed most.

### 🎯 Yearly Reading Goals

Set your own reading challenge.

- Choose a yearly reading target.
- Track your progress.
- Update your goal whenever you like.
- Celebrate your reading milestones.

### 🔐 Personal Accounts

Your reading journal belongs to you.

- Create an account.
- Sign in securely.
- Manage your profile.
- Change your password.
- Access your personal reading collection.

Authentication is handled through JWT-based authentication.

---

## 🛠️ Tech Stack

The application uses a separate frontend and backend architecture.

### Frontend

| Technology | Purpose |
|---|---|
| React | User interface |
| TypeScript | Type-safe development |
| Vite | Development server and build tool |
| Tailwind CSS | Styling |
| React Router | Client-side navigation |
| Lucide React | Icons |
| Yarn | Package management |

### Backend

| Technology | Purpose |
|---|---|
| Java | Backend programming language |
| Spring Boot | REST API |
| Spring Security | Authentication and authorization |
| JWT | Token-based authentication |
| Spring Data JPA | Database persistence |
| Hibernate | Object-relational mapping |
| Maven | Dependency management |
| Swagger / OpenAPI | API documentation |

### Database

| Technology | Purpose |
|---|---|
| PostgreSQL | Relational database |
| Supabase | PostgreSQL database hosting |

> Supabase is used for database hosting only. Authentication and application logic are managed by the Spring Boot backend.

---

## 🏗️ Project Structure

```text
a-year-in-books/
│
├── front/                  # React application
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── contexts/       # React contexts
│   │   ├── hooks/          # Custom React hooks
│   │   ├── pages/          # Application pages
│   │   ├── services/       # API communication
│   │   ├── types/          # TypeScript types
│   │   └── utils/          # Utility functions
│   │
│   └── package.json
│
├── back/                   # Spring Boot application
│   ├── src/main/java/
│   │   └── com/ayearinbooks/
│   │       ├── config/     # Application configuration
│   │       ├── controller/ # REST controllers
│   │       ├── dto/        # Data transfer objects
│   │       ├── entity/     # Database entities
│   │       ├── mapper/     # Entity/DTO mapping
│   │       ├── repository/ # Database repositories
│   │       ├── security/   # JWT authentication
│   │       └── service/    # Business logic
│   │
│   └── pom.xml
│
├── .gitignore
├── Makefile
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

Before running the application, make sure you have:

- Java (compatible with the project's `pom.xml`)
- Maven Wrapper support
- Node.js
- Yarn
- Make
- Access to a PostgreSQL database

### 1. Clone the Repository

```bash
git clone <repository-url>
cd a-year-in-books
```

### 2. Configure Environment Variables

Create a `.env` file inside the `back/` directory.

```dotenv
SUPABASE_DB_HOST=your-database-host
SUPABASE_DB_PORT=5432
SUPABASE_DB_NAME=postgres
SUPABASE_DB_USER=your-database-user
SUPABASE_DB_PASSWORD=your-database-password

JWT_SECRET=your-jwt-secret

VITE_API_URL=the-api-url
```

The backend must be configured to read these environment variables.

Your JWT secret should be securely generated and kept private.

> ⚠️ Never commit `.env` files, database credentials, or JWT secrets to Git.

### 3. Install Dependencies

From the project root:

```bash
make install
```

This installs the frontend dependencies and downloads the backend dependencies.

### 4. Start the Application

Run:

```bash
make dev
```

Both applications will start simultaneously.

| Service | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:8080 |
| Swagger UI | http://localhost:8080/swagger-ui/index.html |

These URLs assume the default development ports.

To stop the application, press `Ctrl + C`.

### Alternative: One-Command Setup

If your Makefile includes the `start` target:

```bash
make start
```

This installs dependencies and launches both applications.

---

## 🔑 Authentication

A Year in Books uses JWT-based authentication.

The authentication process works as follows:

1. A user registers or signs in.
2. The Spring Boot API validates the credentials.
3. The backend generates a JWT access token.
4. The frontend stores the token.
5. Authenticated requests include the token in the `Authorization` header.
6. Spring Security validates the token before granting access to protected endpoints.

The frontend communicates exclusively with the Spring Boot API.

---

## 📡 API

The backend exposes a REST API for managing:

- Authentication
- User profiles
- Books
- Reading goals

Interactive API documentation is available through Swagger UI when the backend is running.

```text
http://localhost:8080/swagger-ui/index.html
```

---

## 🎨 Design

A Year in Books embraces a warm, literary aesthetic.

The interface draws inspiration from:

- Cozy libraries
- Vintage book covers
- Reading journals
- Warm cream backgrounds
- Deep burgundy accents
- Elegant serif typography

The goal is to create a space that feels less like a productivity dashboard and more like a personal reading journal.

