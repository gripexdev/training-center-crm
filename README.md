# Training Center CRM

A comprehensive training center management system built with a professional SaaS dashboard interface.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Architecture](#architecture)
- [Prerequisites](#prerequisites)
- [Quick Start](#quick-start)
- [Docker Deployment](#docker-deployment)
- [Environment Variables](#environment-variables)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Development](#development)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

## Overview

Training Center CRM is a full-stack web application designed to manage training programs, student enrollments, trainer assignments, payments, and reporting for educational institutions. The application features a modern, responsive admin dashboard with role-based access control.

## Features

### Module Management
- **Students**: Manage student profiles, contact information, and enrollment history
- **Trainers**: Track trainer specializations, schedules, and assigned courses
- **Courses**: Create and manage training courses with different levels and categories
- **Groups**: Organize students into learning groups with member tracking
- **Attendance**: Record daily attendance with present/absent/late tracking

### Administrative Tools
- **Enrollments**: Track student course registrations and progress
- **Payments**: Manage payment records with multiple payment methods
- **Leads**: Track potential students through the sales pipeline
- **Tasks**: Assign and track tasks with priority indicators
- **Notifications**: System-wide notifications with read/unread status
- **Reports**: Generate and manage training reports

## Technology Stack

### Frontend
- **React 19** with TypeScript
- **Vite 8** for build tooling
- **Tailwind CSS v4** with CSS variables
- **React Router v7** for client-side routing
- **Lucide React** for iconography

### Backend
- **Java 17** with Spring Boot 3
- **Spring Data JPA** for database access
- **Spring Security** with JWT authentication
- **Flyway** for database migrations
- **PostgreSQL 16** database

### DevOps
- **Docker** containerization
- **Docker Compose** orchestration
- **Maven** for build management

## Architecture

```
training-center/
├── backend/                 # Spring Boot backend
│   ├── src/main/java/       # Java source code
│   ├── src/main/resources/  # Configuration and migrations
│   └── Dockerfile           # Backend container
├── frontend/                  # React frontend
│   └── training-center-frontend/
│       ├── src/components/   # Reusable UI components
│       ├── src/pages/        # Page-level components
│       └── Dockerfile       # Frontend container (Nginx)
├── docker/                   # Docker Compose configuration
└── README.md                # This file
```

## Prerequisites

Before running this project, ensure you have the following installed:

- **Docker** >= 24.0
- **Docker Compose** >= 2.0
- **Node.js** >= 18 (for frontend development)
- **Java 17** (for backend development)
- **Maven** (for backend builds)

## Quick Start

### Run with Docker (Production)

```bash
cd training-center
docker-compose -f docker/docker-compose.yml up --build
```

### Access the Application

- **Frontend**: http://localhost:80
- **Backend API**: http://localhost:8080

## Docker Deployment

The application uses Docker Compose for easy local development and deployment.

### Available Services

| Service | Port | Description |
|---------|------|-------------|
| `db` | 5432 | PostgreSQL database |
| `backend` | 8080 | Spring Boot API server |
| `frontend` | 80 | Nginx serving React frontend |

### Running Commands

```bash
# Start all services
docker-compose -f docker/docker-compose.yml up

# Build and start
docker-compose -f docker/docker-compose.yml up --build

# Stop all services
docker-compose -f docker/docker-compose.yml down

# View logs
docker-compose -f docker/docker-compose.yml logs -f

# Start in detached mode
docker-compose -f docker/docker-compose.yml up -d
```

## Environment Variables

### Backend

| Variable | Description | Default |
|----------|-------------|---------|
| `SPRING_DATASOURCE_URL` | Database connection URL | jdbc:postgresql://db:5432/training_center_db |
| `SPRING_DATASOURCE_USERNAME` | Database username | admin |
| `SPRING_DATASOURCE_PASSWORD` | Database password | admin_password |
| `SPRING_FLYWAY_ENABLED` | Enable database migrations | false |

### Database

| Variable | Description | Default |
|----------|-------------|---------|
| `POSTGRES_DB` | Database name | training_center_db |
| `POSTGRES_USER` | Database user | admin |
| `POSTGRES_PASSWORD` | Database password | admin_password |

## API Endpoints

### Authentication
- `POST /api/auth/login` - User authentication
- `POST /api/auth/logout` - User logout

### Students
- `GET /api/students` - List all students
- `GET /api/students/{id}` - Get student by ID
- `POST /api/students` - Create new student
- `PUT /api/students/{id}` - Update student
- `DELETE /api/students/{id}` - Delete student

### Courses
- `GET /api/courses` - List all courses
- `GET /api/courses/{id}` - Get course by ID
- `POST /api/courses` - Create new course
- `PUT /api/courses/{id}` - Update course
- `DELETE /api/courses/{id}` - Delete course

### Trainers
- `GET /api/trainers` - List all trainers
- `GET /api/trainers/{id}` - Get trainer by ID
- `POST /api/trainers` - Create new trainer
- `PUT /api/trainers/{id}` - Update trainer
- `DELETE /api/trainers/{id}` - Delete trainer

Additional endpoints available for Enrollments, Attendance, Payments, Leads, Tasks, Notifications, Reports, and Groups.

## Database Schema

### Core Tables

- `users` - User accounts and authentication
- `roles` - User roles (ADMIN, MANAGER, TRAINER, ACCOUNTANT, RECEPTIONIST)
- `students` - Student profiles
- `trainers` - Trainer profiles
- `courses` - Training courses
- `enrollments` - Student course registrations
- `attendance` - Daily attendance records
- `payments` - Payment transactions
- `leads` - Sales lead tracking
- `tasks` - Task assignments
- `notifications` - System notifications

### Initial Migration

Located at: `backend/src/main/resources/db/migration/V1__InitialSchema.sql`

## Development

### Frontend Development

```bash
cd frontend/training-center-frontend
npm install    # Install dependencies
npm run dev    # Start development server (http://localhost:5173)
npm run build  # Build for production
npm run lint   # Run linter
```

### Backend Development

```bash
cd backend
mvn clean install    # Build the project
mvn spring-boot:run # Run development server
mvn test             # Run tests
```

### Database Migrations

```bash
# Run Flyway migrations
mvn spring-boot:run

# Reset database (development only)
# Use DBeaver or pgAdmin to connect to postgres:5432
```

## Project Structure

### Frontend Components

All table components follow a consistent design pattern:

```tsx
// Standard table component structure
export const TableComponent: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header with title and actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-[#111111]">Title</h1>
          <p className="text-sm text-[#858585]">Subtitle</p>
        </div>
        <button className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111111] text-white">Action</button>
      </div>

      {/* Card container */}
      <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
        {/* Search and filters */}
        {/* Table with status badges */}
        {/* Pagination */}
      </div>
    </div>
  )
}
```

### Design System

#### Colors
- Primary: `#111111` (text), `#FAFAF8` (background)
- Border: `#EAEAEA`
- Accent: Employed with Tailwind's emerald, teal, rose color scales

#### Component Patterns
- Cards: `bg-white rounded-2xl border border-[#EAEAEA] shadow-sm`
- Badges: Gradient backgrounds with colored dots (`inline-flex items-center gap-1.5`)
- Buttons: Rounded with hover states (`rounded-xl`, `transition-all`)

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/my-feature`
3. Commit changes: `git commit -m "Add feature description"`
4. Push to branch: `git push origin feature/my-feature`
5. Open a Pull Request

### Commit Guidelines
- Use concise, one-sentence commit messages
- Commit by feature (atomic commits)
- Do not include Claude as a collaborator
- Only push tested and working code

## License

This project is licensed under the MIT License.

## Support

For issues and questions, please open an issue on the GitHub repository.