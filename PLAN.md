# Premium Training Center CRM — Implementation Plan

This document outlines the architecture and implementation phases for the Training Center CRM.

## 1. Architecture Overview

### Backend (Java/Spring Boot)
- **Framework:** Spring Boot 3.4.x (Latest stable)
- **Java:** 21
- **Security:** Spring Security with JWT (Stateless)
- **Database:** PostgreSQL
- **Migrations:** Flyway
- **Build Tool:** Maven (using Maven Wrapper)
- **API Documentation:** SpringDoc OpenAPI (Swagger)

### Frontend (React/Vite)
- **Framework:** React 18+ with TypeScript
- **Styling:** Tailwind CSS + shadcn/ui
- **State Management:** TanStack Query (Server State)
- **Forms:** React Hook Form + Zod
- **Icons:** Lucide React
- **Charts:** Recharts

## 2. Phase 1: Environment & Project Scaffolding (In Progress)
- [x] Create project structure.
- [ ] Initialize Backend (Spring Initializr style).
- [ ] Initialize Frontend (Vite + Tailwind).
- [ ] Setup Docker Compose for development (PostgreSQL).

## 3. Phase 2: Backend Core (Foundation)
- [ ] Security Configuration (JWT, Auth filters).
- [ ] Database Schema (Students, Leads, Courses, Payments, etc.).
- [ ] User & Role Management.
- [ ] Flyway initial migration.

## 4. Phase 3: Frontend Foundation & Design System
- [ ] Visual Identity setup (Tailwind config with the specific color palette).
- [ ] Layout components (Sidebar, Topbar, Content Area).
- [ ] Reusable components (Tables, Badges, Buttons, Forms).
- [ ] Auth flow (Login, Token handling).

## 5. Phase 4: Core Modules Implementation (Incremental)
- [ ] Dashboard (Analytics & Overview).
- [ ] Leads & Admissions (Kanban/Table).
- [ ] Student Management (Profiles, History).
- [ ] Courses & Groups (Scheduling).
- [ ] Payments & Financials (Receipts, MAD formatting).
- [ ] Attendance tracking.

## 6. Phase 5: Localization & Refinement
- [ ] i18n (French/Arabic).
- [ ] RTL support.
- [ ] Report generation (PDF/CSV).
- [ ] Seed data (Realistic Moroccan samples).

## 7. Phase 6: Finalization
- [ ] Dockerization (Production-ready).
- [ ] Final Testing & Bug fixes.
- [ ] Documentation (README).
