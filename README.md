# Training Center CRM

<div align="center">

![Training Center CRM](https://img.shields.io/badge/Training%20Center%20CRM-%23111111?style=for-the-badge&logo=react&logoColor=white&labelColor=111111)

![Java 17](https://img.shields.io/badge/Java-17-%23ED8B00?logo=java&style=flat-square)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.x-6DB33F?logo=spring&style=flat-square)
![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&style=flat-square)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&style=flat-square)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&style=flat-square)
![Docker](https://img.shields.io/badge/Docker-Containerized-2496ED?logo=docker&style=flat-square)

</div>

## Overview

Training Center CRM is a **professional SaaS dashboard application** built with React 19 and Spring Boot for managing training programs, student enrollments, trainer assignments, payments, and reporting for educational institutions.

It features a **modern, high-end dashboard interface** with role-based access control, comprehensive data visualization, and seamless user experience.

---

## Features

### 📊 Management Modules

| Module | Description |
|--------|-------------|
| **Students** | Manage student profiles, contact information, levels, and enrollment history |
| **Trainers** | Track trainer specializations, schedules, and assigned courses |
| **Courses** | Create and manage training courses with different levels and categories |
| **Groups** | Organize students into learning groups with member tracking |
| **Attendance** | Record daily attendance with present/absent/late tracking |

### 🔧 Administrative Tools

| Tool | Description |
|------|-------------|
| **Enrollments** | Track student course registrations and progress with visual progress bars |
| **Payments** | Manage payment records with multiple payment methods and status indicators |
| **Leads** | Track potential students through the sales pipeline (New → Contacted → Scheduled) |
| **Tasks** | Assign and track tasks with priority indicators and assignment tracking |
| **Notifications** | System-wide notifications with read/unread status and type categorization |
| **Reports** | Generate and manage training reports with category display |

---

## Technology Stack

### Frontend Architecture

<img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&style= plastic" alt="React">
<img src="https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&style=plastic" alt="TypeScript">
<img src="https://img.shields.io/badge/Vite-5.x-646CFF?logo=vite&style=plastic" alt="Vite">
<img src="https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?logo=tailwindcss&style=plastic" alt="Tailwind CSS">
<img src="https://img.shields.io/badge/React%20Router-7.x-CA425E?logo=reactrouter&style=plastic" alt="React Router">
<img src="https://img.shields.io/badge/Lucide%20React-CC66AB?logo=icons8&style=plastic" alt="Lucide Icons">

### Backend Architecture

<img src="https://img.shields.io/badge/Java-17-ED8B00?logo=java&style=plastic" alt="Java">
<img src="https://img.shields.io/badge/Spring%20Boot-3.x-6DB33F?logo=spring&style=plastic" alt="Spring Boot">
<img src="https://img.shields.io/badge/PostgreSQL-16-4169E1?logo=postgresql&style=plastic" alt="PostgreSQL">
<img src="https://img.shields.io/badge/Flyway-Database%20Migrations-FF7400?logo=database&style=plastic" alt="Flyway">

### DevOps & Deployment

<img src="https://img.shields.io/badge/Docker-Containerized-2496ED?logo=docker&style=plastic" alt="Docker">
<img src="https://img.shields.io/badge/Docker%20Compose-Orchastration-92CEBC?logo=docker&style=plastic" alt="Docker Compose">
<img src="https://img.shields.io/badge/Maven-Build%20Tool-C7A8FE?logo=apache-maven&style=plastic" alt="Maven">

---

## Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                    TRAINING CENTER CRM                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────────┐     ┌─────────────────┐     ┌─────────────┐ │
│  │   FRONTEND      │     │   BACKEND       │     │   DATABASE  │ │
│  │   (React 19)    │◄───►│   (Spring Boot) │◄───►│ PostgreSQL  │ │
│  │   TypeScript    │     │   Java 17       │     │             │ │
│  └─────────────────┘     └─────────────────┘     └─────────────┘ │
│           │                        │                │             │
│           ▼                        ▼                ▼             │
│  ┌─────────────────┐     ┌─────────────────┐                   │
│  │   Nginx         │     │   Docker        │                   │
│  │   (Port 80)     │     │   Containers    │                   │
│  └─────────────────┘     └─────────────────┘                   │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Project Structure

```bash
training-center/
├── backend/                              # Spring Boot backend (Java 17)
│   ├── src/main/java/com/trainingcenter/
│   │   ├── config/                       # Configuration classes
│   │   ├── controller/                   # REST API controllers
│   │   ├── dto/                          # Data Transfer Objects
│   │   ├── entity/                       # JPA entities
│   │   ├── repository/                   # Database repositories
│   │   └── service/                      # Business logic services
│   ├── src/main/resources/
│   │   └── db/migration/V1__InitialSchema.sql
│   └── Dockerfile                       # Backend container config
│
├── frontend/
│   └── training-center-frontend/         # React frontend (TypeScript)
│       ├── src/
│       │   ├── components/               # Reusable UI components
│       │   │   ├── StudentTable.tsx      # Student management table
│       │   │   ├── CourseTable.tsx       # Course management table
│       │   │   ├── TrainerTable.tsx      # Trainer management table
│       │   │   ├── EnrollmentTable.tsx   # Enrollment tracking table
│       │   │   ├── AttendanceTable.tsx   # Attendance records table
│       │   │   ├── PaymentTable.tsx      # Payment processing table
│       │   │   ├── LeadTable.tsx         # Lead management table
│       │   │   ├── TaskTable.tsx         # Task tracking table
│       │   │   ├── NotificationTable.tsx # Notifications table
│       │   │   ├── ReportTable.tsx       # Reports table
│       │   │   └── GroupTable.tsx        # Groups management table
│       │   ├── App.tsx                   # Main application router
│       │   └── index.css                 # Global styles & Tailwind config
│       └── Dockerfile                   # Frontend container (Nginx)
│
├── docker/
│   └── docker-compose.yml               # Container orchestration
└── README.md
```

---

## Prerequisites

Before running this project, ensure you have the following installed:

| Tool | Version | Purpose |
|------|---------|---------|
| **Docker** | >= 24.0 | Container runtime |
| **Docker Compose** | >= 2.0 | Multi-container orchestration |
| **Node.js** | >= 18 | Frontend development |
| **Java JDK 17** | 17.x | Backend compilation |
| **Maven** | 3.9.x | Build automation |

---

## Quick Start

### 🚀 Run with Docker (Production)

```bash
# Clone and navigate to project
cd training-center

# Start all services
docker-compose -f docker/docker-compose.yml up --build
```

### 📱 Application Access

| Service | URL | Description |
|---------|-----|-------------|
| **Frontend Dashboard** | `http://localhost:80` | Admin dashboard UI |
| **Backend API** | `http://localhost:8080` | REST API server |
| **Database Admin** | `localhost:5432` | PostgreSQL database |

---

## Docker Deployment

### Available Services

<div align="center">

| Service | Port | Image | Description |
|:-------:|:----:|:-----:|-------------|
| `db` | 5432 | postgres:16-alpine | PostgreSQL database |
| `backend` | 8080 | docker-backend | Spring Boot API |
| `frontend` | 80 | docker-frontend | Nginx React app |

</div>

### Docker Commands

```bash
# Start all services
docker-compose -f docker/docker-compose.yml up

# Build and start (fresh start)
docker-compose -f docker/docker-compose.yml up --build

# Stop all services
docker-compose -f docker/docker-compose.yml down

# View logs (live)
docker-compose -f docker/docker-compose.yml logs -f

# Start in detached mode
docker-compose -f docker/docker-compose.yml up -d

# Rebuild specific service
docker-compose -f docker/docker-compose.yml up --build backend
```

---

## Environment Variables

### Backend Configuration

| Variable | Description | Default Value |
|:---------|:------------|:--------------|
| `SPRING_DATASOURCE_URL` | Database connection URL | `jdbc:postgresql://db:5432/training_center_db` |
| `SPRING_DATASOURCE_USERNAME` | Database username | `admin` |
| `SPRING_DATASOURCE_PASSWORD` | Database password | `admin_password` |
| `SPRING_FLYWAY_ENABLED` | Enable migrations | `false` |

### Database Configuration

| Variable | Description | Default Value |
|:---------|:------------|:--------------|
| `POSTGRES_DB` | Database name | `training_center_db` |
| `POSTGRES_USER` | Database user | `admin` |
| `POSTGRES_PASSWORD` | Database password | `admin_password` |

---

## API Endpoints

### Authentication

```bash
POST /api/auth/login    # User login
POST /api/auth/logout   # User logout
```

### Students API

```bash
GET    /api/students           # List all students
GET    /api/students/{id}      # Get student by ID
POST   /api/students           # Create new student
PUT    /api/students/{id}      # Update student
DELETE /api/students/{id}      # Delete student
```

### Courses API

```bash
GET    /api/courses            # List all courses
GET    /api/courses/{id}       # Get course by ID
POST   /api/courses            # Create new course
PUT    /api/courses/{id}       # Update course
DELETE /api/courses/{id}       # Delete course
```

### Trainers API

```bash
GET    /api/trainers           # List all trainers
GET    /api/trainers/{id}      # Get trainer by ID
POST   /api/trainers           # Create new trainer
PUT    /api/trainers/{id}      # Update trainer
DELETE /api/trainers/{id}      # Delete trainer
```

### Additional Endpoints

| Resource | Endpoints |
|----------|-----------|
| Enrollments | `GET/POST/PUT/DELETE /api/enrollments` |
| Attendance | `GET/POST/PUT/DELETE /api/attendance` |
| Payments | `GET/POST/PUT/DELETE /api/payments` |
| Leads | `GET/POST/PUT/DELETE /api/leads` |
| Tasks | `GET/POST/PUT/DELETE /api/tasks` |
| Notifications | `GET/POST/PUT/DELETE /api/notifications` |
| Reports | `GET/POST/PUT/DELETE /api/reports` |
| Groups | `GET/POST/PUT/DELETE /api/groups` |

---

## Database Schema

### Core Tables

```
┌─────────────────────────────────────────────────────────────────┐
│                        DATABASE LAYERS                           │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐               │
│  │ users       │  │ roles       │  │ permissions │               │
│  │ - id        │  │ - id        │  │ - id        │               │
│  │ - username  │  │ - name      │  │ - role_id   │               │
│  │ - email     │  │ - desc      │  │ - resource  │               │
│  │ - password  │  └─────────────┘  └─────────────┘               │
│  └─────────────┘                                                  │
│                                                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐               │
│  │ students    │  │ trainers    │  │ courses     │               │
│  │ - id        │  │ - id        │  │ - id        │               │
│  │ - user_id   │  │ - id        │  │ - title     │               │
│  │ - level     │  │ - first_... │  │ - desc      │               │
│  │ - status    │  │ - spec      │  │ - price     │               │
│  └─────────────┘  └─────────────┘  └─────────────┘               │
│                                                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐               │
│  │ enrollments │  │ payments    │  │ attendance  │               │
│  │ - id        │  │ - id        │  │ - id        │               │
│  │ - student   │  │ - enrol_id  │  │ - student   │               │
│  │ - progress  │  │ - amount    │  │ - status    │               │
│  │ - status    │  │ - method    │  │ - date      │               │
│  └─────────────┘  └─────────────┘  └─────────────┘               │
│                                                                  │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐               │
│  │ leads       │  │ tasks       │  │ notificat.  │               │
│  │ - id        │  │ - id        │  │ - id        │               │
│  │ - status    │  │ - title     │  │ - type      │               │
│  │ - pipeline  │  │ - priority  │  │ - read      │               │
│  └─────────────┘  └─────────────┘  └─────────────┘               │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

### Initial Migration

Located at: `backend/src/main/resources/db/migration/V1__InitialSchema.sql`

---

## Development

### Frontend Development

```bash
cd frontend/training-center-frontend

# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Run linter
npm run lint
```

### Backend Development

```bash
cd backend

# Build the project
mvn clean install

# Run development server
mvn spring-boot:run

# Run tests
mvn test

# Generate Docker image
mvn spring-boot:build-image
```

### Database Management

```bash
# View database schema
# Connect to PostgreSQL: localhost:5432
# Database: training_center_db

# Reset database (development only)
# Use DBeaver, pgAdmin, or psql CLI
```

---

## Design System

### Color Palette

| Variable | Value | Usage |
|----------|-------|-------|
| `--color-primary` | `#111111` | Primary text, headings |
| `--color-secondary` | `#858585` | Secondary text, subtitles |
| `--color-background` | `#FAFAF8` | Light background elements |
| `--color-border` | `#EAEAEA` | Borders, dividers |
| `--color-card` | `#FFFFFF` | Card backgrounds |

### Component Patterns

```css
/* Card Container */
.bg-white.\ rounded-2xl.border.border-[#EAEAEA].shadow-sm

/* Status Badges */
/* Active: emerald-50/700 with green dot */
/* Inactive: rose-50/700 with red dot */
/* Completed: teal-50/700 with teal dot */

/* Action Buttons */
.p-1.5.text-[#858585].hover:text-[#111111].hover:bg-[#FAFAF8].rounded-lg.transition-all
```

---

## Contributing

### Development Workflow

1. **Fork** the repository
2. **Create** a feature branch:
   ```bash
   git checkout -b feature/my-feature
   ```
3. **Make** your changes following the design system
4. **Commit** using concise messages:
   ```bash
   git commit -m "Add feature description"
   ```
5. **Push** to your branch:
   ```bash
   git push origin feature/my-feature
   ```
6. **Open** a Pull Request

### Commit Guidelines

- ✅ Use concise, one-sentence commit messages
- ✅ Commit by feature (atomic commits)
- ✅ Do not include Claude as a collaborator
- ✅ Only push tested and working code
- ✅ Follow the design system patterns

---

## License

This project is licensed under the **MIT License** - see the [LICENSE](LICENSE) file for details.

---

## Support

For issues and questions, please open an issue on the [GitHub repository](https://github.com/gripexdev/training-center-crm/issues).

---

## Credentials

### Test Accounts

The following test accounts are available for development and testing:

#### Administrator Account

| Field | Value |
|-------|-------|
| Username | `admin` or `admin@training.local` |
| Password | `Admin123` |
| Email | `admin@training.local` |
| Role | ADMIN |
| Access | Full access to AdminLayout |

#### Trainer Account

| Field | Value |
|-------|-------|
| Username | `trainer` or `trainer@training.local` |
| Password | `Trainer123` |
| Email | `trainer@training.local` |
| Role | TRAINER |
| Access | AdminLayout with course moderation capabilities |

#### Student Account

| Field | Value |
|-------|-------|
| Username | `student` or `student@training.local` |
| Password | `Student123` |
| Email | `student@training.local` |
| Role | STUDENT |
| Access | Student dashboard with enrolled courses and conferences |

**⚠️ IMPORTANT**: Change the default passwords in production!

---

## Recent Updates

### Design System Enhancements (v1.0.0)

The frontend has been polished with a modern design system using:

- **Design Tokens**: CSS variables-based color system with Tailwind CSS v4
- **Dark Mode Support**: Automatic dark mode with dedicated color variants
- **Status Badges**: Enhanced badge component with children prop support
- **Consistent Color Palette**: 
  - `text-success` / `text-error` / `text-warning` / `text-info` for semantic colors
  - `--success-dark` / `--error-dark` / `--warning-dark` / `--info-dark` for dark mode
- **Apple-Style Interactions**: Material design translucency, blur effects, and press states
- **Accessibility**: Focus rings, reduced motion support, and proper semantic HTML

### UI Components Refactored

All hardcoded Tailwind color classes have been replaced with design tokens across:
- `CourseSectionManager.tsx` - Consistent delete buttons and status indicators
- `MockMeeting.tsx` - Unified color scheme for meeting interface
- `StatusBadge.tsx` - Support for custom content inside badges
- `Dashboard.tsx` - Enhanced percentage badges with proper contrast
- And all form and table components

### Apple-Style Modal Animations (v1.1.0)

The `dialog.tsx` component has been enhanced with Apple-style spring animations inspired by WWDC 2018 "Designing Fluid Interfaces":

- **Spring-based entry/exit animations**: Using framer-motion's spring physics with damping ratio 0.8 and stiffness 600 for natural, interruptible transitions
- **Focus management**: Saves last active element on open, traps focus within the dialog, and restores focus on close
- **Keyboard handling**: Escape key to close, Tab key trap with wrap-around navigation
- **Reduced motion support**: Cross-fade animation when `prefers-reduced-motion` is enabled
- **Proper ARIA attributes**: `role="dialog"`, `aria-modal="true"`, and `aria-label` for accessibility
- **Backdrop blur**: Smooth backdrop with blur effect that animates with spring physics

These animations make dialogs feel responsive and alive, with natural momentum and the ability to be interrupted mid-transition.