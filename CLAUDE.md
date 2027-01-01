# Training Center CRM - Project Knowledge Base

## Quick Context for New Sessions

**Project**: Training Center CRM - Professional SaaS dashboard for educational institutions
**Stack**: React 19 + TypeScript (Frontend) | Spring Boot 3.x + Java 17 (Backend) | PostgreSQL 16
**Status**: Production-ready with full CRUD for all 10+ modules

---

## Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    TRAINING CENTER CRM                       │
├─────────────────────────────────────────────────────────────┤
│  FRONTEND (React 19)     BACKEND (Spring Boot 3)   DATABASE │
│  TypeScript + Vite      Java 17 + Maven           PostgreSQL│
│  Port: 3000/80          Port: 8080                Port: 5432│
└─────────────────────────────────────────────────────────────┘
```

### Directory Structure
```
training-center/
├── backend/                          # Spring Boot backend
│   ├── src/main/java/com/trainingcenter/
│   │   ├── config/                   # Security, Jackson, WebMvc config
│   │   ├── controller/               # 13 REST controllers
│   │   ├── dto/                      # 12 DTO classes
│   │   ├── entity/                   # 23 JPA entities + enums
│   │   ├── repository/               # 13 Spring Data JPA repositories
│   │   ├── service/                  # 5 services (Auth, BBB, Conference, DataLoader, CustomUserDetails)
│   │   ├── filter/                   # JWT authentication filter
│   │   ├── exception/                # Global exception handling
│   │   └── util/                     # JWT, EnumUtils, JwtAuthenticationEntryPoint
│   ├── src/main/resources/
│   │   ├── application.yml           # Main config
│   │   └── db/migration/V1__InitialSchema.sql  # Flyway migration
│   └── Dockerfile
├── frontend/training-center-frontend/ # React frontend
│   ├── src/
│   │   ├── components/               # 35+ components (tables, forms, UI, shared)
│   │   ├── hooks/                    # useApi, usePaginatedApi, useSearch
│   │   ├── types/                    # TypeScript interfaces
│   │   └── App.tsx                   # Main router with role-based layouts
│   ├── package.json
│   └── Dockerfile
├── docker/
│   └── docker-compose.yml            # 4 services: db, mock-bbb, backend, frontend
└── README.md
```

---

## Core Modules (All Implemented)

| Module | Backend Controller | Frontend Table | Key Features |
|--------|-------------------|----------------|--------------|
| **Students** | StudentController | StudentTable | Profiles, contact info, levels, enrollment history |
| **Trainers** | TrainerController | TrainerTable | Specializations, schedules, assigned courses |
| **Courses** | CourseController | CourseTable | Levels, categories, pricing, capacity |
| **Groups** | GroupController | GroupsTable | Scheduling, weekly schedule, classroom, capacity |
| **Attendance** | AttendanceController | AttendanceTable | Present/Absent/Late, session dates |
| **Enrollments** | EnrollmentController | EnrollmentTable | Progress bars, installment plans, fees |
| **Payments** | PaymentController | PaymentTable | Multiple methods, receipts, installments |
| **Leads** | LeadController | LeadTable | Pipeline (New→Contacted→Scheduled→Converted/Lost) |
| **Tasks** | TaskController | TaskTable | Priorities, assignment, due dates |
| **Notifications** | NotificationController | NotificationTable | Read/unread, types, system-wide |
| **Reports** | ReportController | ReportsTable | Categories, generation |
| **Conferences** | ConferenceController | ConferenceTable | BigBlueButton 2.4 integration |

---

## Authentication & Authorization

### JWT Implementation
- **Token Provider**: `JwtTokenProvider.java` - HS256, 24hr expiry
- **Filter**: `JwtAuthenticationFilter.java` - Extracts token from Authorization header
- **Security Config**: Role-based access with `@PreAuthorize` on controllers

### Role Hierarchy
```
ADMIN > MANAGER > RECEPTIONIST > TRAINER > ACCOUNTANT > STUDENT
```

### Security Config (SecurityConfig.java)
```java
/api/auth/**              → permitAll (login, register)
/api/students/public/**   → permitAll
/api/leads/public/**      → permitAll
/api/courses/public/**    → permitAll
/api/admin/**             → ADMIN only
/api/manager/**           → ADMIN, MANAGER
/api/receptionist/**      → ADMIN, MANAGER, RECEPTIONIST
/api/trainer/**           → ADMIN, MANAGER, TRAINER
/api/accountant/**        → ADMIN, MANAGER, ACCOUNTANT
/api/**                   → authenticated (all other endpoints)
```

### Test Accounts (from DataLoader)
| Role | Username | Password | Email |
|------|----------|----------|-------|
| ADMIN | admin | Admin123 | admin@training.local |
| TRAINER | trainer | Trainer123 | trainer@training.local |
| STUDENT | student | Student123 | student@training.local |

---

## Database Schema (PostgreSQL)

### Core Tables
- **users** - Authentication (username, email, password, role_id)
- **roles** - ADMIN, MANAGER, RECEPTIONIST, TRAINER, ACCOUNTANT
- **students** - Full profile, status (ACTIVE/INACTIVE/GRADUATED), level
- **trainers** - Specialization, bio, salary, hire_date
- **courses** - Title, category, level, price_mad, capacity, trainer_id
- **groups** - Course/trainer assignment, schedule, dates
- **enrollments** - Student ↔ Course/Group, progress %, fees
- **payments** - Amount_mad, method, status, installments
- **installments** - Split payments with due dates
- **attendance** - Student ↔ Group session, status
- **leads** - Pipeline status, assigned_to, conversion tracking
- **tasks** - Priority, status, assigned_to, entity linking
- **notifications** - Type, read status, user targeting
- **reports** - Categories, generated files
- **conferences** - BigBlueButton meeting IDs, recordings

### Key Relationships
```
User (1) ──────< Student (via user_id)
User (1) ──────< Trainer
Course (1) ──────< Group
Course (1) ──────< Enrollment >────── (1) Student
Group (1) ──────< Enrollment
Group (1) ──────< Attendance >────── (1) Student
Enrollment (1) ──────< Payment
Payment (1) ──────< Installment
Lead ──> converted_to_student_id ──> Student
```

---

## Frontend Architecture

### Routing (App.tsx)
- **AdminLayout**: Sidebar navigation, topbar with search/notifications
- **StudentLayout**: Simplified header, trainer sub-nav for conferences
- **RoleRouter**: ADMIN/TRAINER → AdminLayout | STUDENT/TRAINEE → StudentLayout

### State Management
- **AuthContext**: JWT token, user role, login/logout, localStorage persistence
- **usePaginatedApi**: Server-side pagination, search, sorting
- **useApi**: Basic CRUD operations
- **useSearch**: Debounced search with multi-key support

### Component Patterns
- **DataTable**: Reusable with sorting, pagination, search, actions
- **StatusBadge**: Consistent status display with color coding
- **ActionButton**: Edit/Delete/View with Apple-style press animations
- **Forms**: StudentForm, CourseForm, TrainerForm, etc. with validation

### Design System (Tailwind CSS v4 + CSS Variables)
```css
/* Colors */
--color-primary: #111111
--color-secondary: #858585
--color-background: #FAFAF8
--color-border: #EAEAEA
--color-card: #FFFFFF
--accent: #111111 (primary action color)

/* Semantic Colors */
text-success / bg-success-50 (green)
text-error / bg-error-50 (red)
text-warning / bg-warning-50 (amber)
text-info / bg-info-50 (blue)

/* Components */
Card: bg-white rounded-2xl border border-[#EAEAEA] shadow-sm
Button: p-1.5 text-[#858585] hover:text-[#111111] hover:bg-[#FAFAF8] rounded-lg
Input: border-border focus:border-accent bg-white/60
```

### Animations
- **Apple-style spring animations** in Dialog (framer-motion)
- **Press states** with `apple-press` class (scale 0.98)
- **Reduced motion** support via `prefers-reduced-motion`
- **Focus management** with proper ARIA attributes

---

## Backend API Patterns

### Standard CRUD Endpoints
```
GET    /api/{resource}              # Paginated list with search/sort
GET    /api/{resource}/search?q=    # Search endpoint
GET    /api/{resource}/{id}         # Get by ID
POST   /api/{resource}              # Create (ADMIN/MANAGER)
PUT    /api/{resource}/{id}         # Update (ADMIN/MANAGER)
DELETE /api/{resource}/{id}         # Delete (ADMIN/MANAGER)
```

### Pagination Response (PaginatedResponse)
```json
{
  "content": [...],
  "totalElements": 100,
  "totalPages": 10,
  "currentPage": 0,
  "pageSize": 10,
  "first": true,
  "last": false
}
```

### Search Implementation
- Uses Spring Data JPA Specifications or custom repository methods
- Frontend sends `search` param, backend maps to multiple columns
- Search keys defined per table in `searchKeys` prop

---

## BigBlueButton Integration

### Services
- **BigBlueButtonService**: Creates/joins/ends meetings, fetches recordings
- **ConferenceService**: Business logic for conference CRUD
- **MockBBB**: Docker service for local development (port 8081)

### Conference Features
- Create meeting with name, date, duration, attendee list
- Join via generated BBB URL (moderator/attendee)
- Recording playback
- Status tracking: SCHEDULED, LIVE, ENDED, RECORDING_AVAILABLE

---

## Development Commands

### Docker (Production)
```bash
# Start all services
docker-compose -f docker/docker-compose.yml up --build

# Detached mode
docker-compose -f docker/docker-compose.yml up -d

# Logs
docker-compose -f docker/docker-compose.yml logs -f backend
```

### Frontend Development
```bash
cd frontend/training-center-frontend
npm install
npm run dev          # http://localhost:5173
npm run build
npm run lint
```

### Backend Development
```bash
cd backend
mvn clean install
mvn spring-boot:run  # http://localhost:8080
mvn test
```

---

## Key Files for Quick Reference

### Configuration
- `backend/src/main/resources/application.yml` - DB, JWT, BBB, file upload config
- `frontend/training-center-frontend/tailwind.config.mjs` - Design tokens
- `frontend/training-center-frontend/src/index.css` - Global styles, CSS variables

### Security
- `backend/src/main/java/com/trainingcenter/config/SecurityConfig.java`
- `backend/src/main/java/com/trainingcenter/filter/JwtAuthenticationFilter.java`
- `backend/src/main/java/com/trainingcenter/util/JwtTokenProvider.java`

### Auth Flow
- `frontend/training-center-frontend/src/components/AuthContext.tsx`
- `frontend/training-center-frontend/src/components/ProtectedRoute.tsx`
- `backend/src/main/java/com/trainingcenter/controller/AuthController.java`

### Main Router
- `frontend/training-center-frontend/src/App.tsx` - Layout switching, role routing

### Data Tables (Pattern)
- `frontend/training-center-frontend/src/components/StudentTable.tsx` - Reference implementation
- `frontend/training-center-frontend/src/components/shared/DataTable.tsx` - Core table component

---

## Common Tasks & Patterns

### Adding New Module
1. Create Entity in `backend/src/main/java/com/trainingcenter/entity/`
2. Create Repository extending `JpaRepository`
3. Create DTO in `backend/src/main/java/com/trainingcenter/dto/`
4. Create Controller with `@RestController`, `@RequestMapping`
4. Add Flyway migration if schema changes
5. Create TypeScript type in `frontend/training-center-frontend/src/types/index.ts`
6. Create Table component following `StudentTable.tsx` pattern
7. Add route in `App.tsx` sidebar and Routes

### API Call Pattern (Frontend)
```typescript
const response = await fetch('/api/students', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify(data)
})
```

### Search Keys (per table)
- Students: `['id', 'firstName', 'lastName', 'email', 'phone', 'city', 'level', 'status', 'gender', 'address', 'country', 'registrationDate']`
- All tables have custom searchKeys defined in their Table component

---

## Environment Variables

### Backend (application.yml / .env)
```yaml
SPRING_DATASOURCE_URL=jdbc:postgresql://db:5432/training_center_db
SPRING_DATASOURCE_USERNAME=admin
SPRING_DATASOURCE_PASSWORD=admin_password
SPRING_FLYWAY_ENABLED=true
JWT_SECRET=your-secret-key
JWT_EXPIRATION=86400000
BBB_URL=http://mock-bbb:8081
BBB_SECRET=your-bbb-secret
```

### Frontend
```env
VITE_API_URL=http://localhost:8080/api
```

---

## Testing Credentials
```
Admin:    admin / Admin123    → Full admin dashboard
Trainer:  trainer / Trainer123 → AdminLayout with course management
Student:  student / Student123 → StudentLayout with enrolled courses
```

---

## Known Issues / TODO

1. **User ↔ Student linking**: User entity has `role_id` but Student has `user_id` - linking done in DataLoader
2. **File upload**: Course content PDF upload needs investigation (see memory file-upload-debugging)
3. **BBB Production**: Mock BBB for dev, need real BBB server for production
4. **Notifications**: Real-time updates via WebSocket not yet implemented
5. **Reports**: PDF/CSV export not yet implemented

---

## Git Workflow (from CLAUDE.md)
- Push feature-by-feature (not all at once)
- One-sentence commit messages
- No Claude collaboration in commits
- Only push tested, working code
- End commits with: `Co-Authored-By: Claude Code <noreply@anthropic.com>`

---

## Memory Files (Persistent Context)
- `backend-compile-verified` - Backend compiles with 19 core modules
- `task-module-complete` - Task module fully implemented
- `student-module-complete` - Student interface with auth, modules, conferences
- `conference-module-complete` - BBB 2.4 integration with CRUD
- `trainer-layout-fix` - Trainer routed to AdminLayout
- `file-upload-debugging` - PDF upload investigation

---

*This knowledge base enables instant project context without re-reading all files. Update when major changes occur.*