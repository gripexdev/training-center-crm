---
name: db-migration-plan
description: Database migration plan for V1 Flyway migration
metadata:
  type: reference
---

# Database Migration Plan - V1 Initial Schema

## PostgreSQL Container Setup

### Docker Compose Configuration
- **File**: `C:\Users\admin\Desktop\training_center\docker\docker-compose.yml`
- **Service**: `db` (postgres:16-alpine)
- **Container Name**: `training-center-db`
- **Ports**: `5432:5432` (host:container)
- **Database**: `training_center_db`
- **User**: `admin`
- **Password**: `admin_password`

### Startup Command
```powershell
# From the project root directory
docker-compose up -d
# Or explicitly:
docker-compose -f "docker\docker-compose.yml" up -d
```

### Verification Commands
```powershell
# Check if container is running
docker ps

# Connect to PostgreSQL
psql "jdbc:postgresql://localhost:5432/training_center_db?user=admin&password=admin_password"

# Or using docker exec
docker exec -it training-center-db psql -U admin -d training_center_db
```

## V1 Migration SQL File

### Location
`C:\Users\admin\Desktop\training_center\backend\src\main\resources\db\migration\V1__InitialSchema.sql`

### Already Exists ✅
The migration file is complete with:

**Tables Created:**
1. `roles` - ADMIN, MANAGER, RECEPTIONIST, TRAINER, ACCOUNTANT
2. `permissions` - System permissions with codes
3. `users` - System users with role FK
4. `students` - Student records with enrollments/attendance/payments
5. `leads` - Potential students, can convert to students
6. `courses` - Training courses with trainers
7. `groups` - Course cohorts with schedules
8. `payments` - Financial transactions with installments
9. `installments` - Payment installment breakdown
10. `attendance` - Session attendance tracking
11. `enrollments` - Student-course-group registration
12. `trainers` - Instructor management
13. `tasks` - Task management

**Indexes** (16 performance indexes):
- idx_students_status, idx_students_email
- idx_leads_status, idx_leads_source, idx_leads_assigned_to
- idx_courses_status
- idx_groups_status
- idx_payments_status
- idx_attendance_student, idx_attendance_date
- idx_enrollments_student, idx_enrollments_course
- idx_tasks_status, idx_tasks_due_date

**Default Data**:
- 5 roles inserted with descriptions

## Applying the Migration

### Option 1: Flyway Maven Plugin (Recommended)
```powershell
# From backend directory
./mvnw flyway:migrate
# Or with Spring Boot auto-migration
./mvnw spring-boot:run  # Flyway auto-migrates on startup if enabled
```

### Option 2: Direct SQL Execution
```powershell
# Once PostgreSQL is running:
1. Get container IP/port
2. Run: psql "postgres://admin:admin_password@localhost:5432/training_center_db"
3. Execute the V1__InitialSchema.sql content
```

### Option 3: Spring Boot with auto-migration
Add to `application.properties`:
```
flyway.enabled=true
flyway.locations=classpath:db/migration
flyway.baseline-on-migrate=true
```

## Post-Migration Verification

### Check Tables Created
```sql
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;
```

### Expected Tables (21 total):
- attendance, enrollments, groups, installments, 
- leeds (sic), payments, permissions, roles, 
- students, tasks, trainers

### Check Default Roles
```sql
SELECT * FROM roles ORDER BY name;
```

### Expected Roles:
- ADMIN - Administrator with full access
- MANAGER - Manager with restricted access
- RECEPTIONIST - Receptionist with basic access
- TRAINER - Trainer with course access
- ACCOUNTANT - Accountant with financial access

## Rollback Plan

### If Something Goes Wrong
1. `docker-compose down` to stop container
2. `docker-compose up -d` to restart (fresh state)
3. Or use Flyway: `./mvnw flyway:undo`

### Preserve Data
- The `postgres_data` volume preserves data across restarts
- Backup before running migration if needed:
  ```powershell
  docker cp training-center-db:/var/lib/postgresql/data ./postgres_backup
  ```

## Integration with Spring Boot

The backend entity classes already match the V1 schema:
- Student.java ↔ students table ✅
- Lead.java ↔ leads table ✅
- Course.java ↔ courses table ✅
- Trainer.java ↔ trainers table ✅
- Payment.java ↔ payments table ✅
- Enrollment.java ↔ enrollments table ✅
- Attendance.java ↔ attendance table ✅

Flyway will auto-create tables; Hibernate/JPA will handle entity ↔ table mapping.

## Next Steps After Migration

1. ✅ Start PostgreSQL container
2. 🟡 Run V1 migration (Flyway or direct SQL)
3. 🟡 Test Spring Boot application startup
4. 🟡 Verify entity mappings work
5. 🟡 Implement Spring Security JWT
6. 🔵 Begin frontend foundation