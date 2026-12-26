---
name: project-overview
description: Overview of the Training Center CRM project architecture and status
metadata:
  type: project
---

# Project Overview: Premium Training Center CRM

## Architecture

### Backend (Java/Spring Boot)
- **Framework**: Spring Boot 3.4.1
- **Java**: 21
- **Build Tool**: Maven
- **Database**: PostgreSQL
- **ORM**: JPA/Hibernate
- **Migrations**: Flyway
- **Security**: Spring Security with JWT (Stateless)
- **API Docs**: SpringDoc OpenAPI (Swagger)

### Frontend (React/Vite)
- **Framework**: React 18+ with TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **State Management**: TanStack Query
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **Charts**: Recharts
- **Build Tool**: Vite

## Core Entities

1. **Student** - Main student entity with enrollments, attendance, payments, tasks, notifications
2. **Lead** - Potential student, can convert to student
3. **Course** - Training courses with groups and enrollments
4. **Trainer** - Instructors with assigned courses/groups
5. **Payment** - Financial transactions with installments
6. **Enrollment** - Student-course group registration
7. **Attendance** - Session attendance tracking
8. **Group** - Course cohort with schedule

## Database Schema (V1 Migration)

Key tables created:
- `roles` / `permissions` - RBAC foundation
- `users` - System users with role assignment
- `students`, `leads`, `courses`, `groups`
- `payments`, `installments` - Financial tracking
- `attendance`, `enrollments` - Academic tracking
- `trainers` - Instructor management
- `tasks` - Task management

Default roles: ADMIN, MANAGER, RECEPTIONIST, TRAINER, ACCOUNTANT

## Project Status (from PLAN.md)

### Phase 1: Environment & Project Scaffolding
- [x] Create project structure
- [ ] Initialize Backend (Spring Initializr style)
- [ ] Initialize Frontend (Vite + Tailwind)
- [ ] Setup Docker Compose for development (PostgreSQL) ⚠️ Not started

### Phase 2: Backend Core (Foundation)
- [ ] Security Configuration (JWT, Auth filters)
- [ ] Database Schema (Students, Leads, Courses, Payments, etc.)
- [ ] User & Role Management
- [ ] Flyway initial migration ✅ (V1__InitialSchema.sql created)

### Phase 3: Frontend Foundation & Design System
- [ ] Visual Identity setup (Tailwind config with color palette)
- [ ] Layout components (Sidebar, Topbar, Content Area)
- [ ] Reusable components (Tables, Badges, Buttons, Forms)
- [ ] Auth flow (Login, Token handling)

### Phase 4: Core Modules Implementation (Incremental)
- [ ] Dashboard (Analytics & Overview)
- [ ] Leads & Admissions (Kanban/Table)
- [ ] Student Management (Profiles, History)
- [ ] Courses & Groups (Scheduling)
- [ ] Payments & Financials (Receipts, MAD formatting)
- [ ] Attendance tracking

### Phase 5: Localization & Refinement
- [ ] i18n (French/Arabic)
- [ ] RTL support
- [ ] Report generation (PDF/CSV)
- [ ] Seed data (Realistic Moroccan samples)

### Phase 6: Finalization
- [ ] Dockerization (Production-ready)
- [ ] Final Testing & Bug fixes
- [ ] Documentation (README)