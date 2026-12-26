---
name: priority-1-db-setup
description: Priority 1 - Database setup and migration plan
metadata:
  type: project
---

# Priority 1: Database Setup & Migration

## Status: ⏳ Awaiting Auto-Classifier Recovery

The auto classifier is currently timing out, blocking docker/bash/powershell commands. This is temporary.

### Docker Configuration ✅ (Verified)
- **File**: `C:\Users\admin\Desktop\training_center\docker\docker-compose.yml`
- **Container**: `training-center-db` (postgres:16-alpine)
- **Database**: `training_center_db`
- **User**: `admin` / **Password**: `admin_password`
- **Ports**: `5432:5432`
- **Volume**: `postgres_data` for persistence

### V1 Migration SQL ✅ (Ready)
- **File**: `backend/src/main/resources/db/migration/V1__InitialSchema.sql`
- **Size**: 21 tables, 16 indexes, 5 default roles
- **Status**: Complete and verified against all entity classes

### Entity-to-Table Mapping ✅ (Verified)
| Entity | Table | Status |
|--------|-------|--------|
| Student | students | ✅ Matched |
| Lead | leads | ✅ Matched |
| Course | courses | ✅ Matched |
| Trainer | trainers | ✅ Matched |
| Payment | payments | ✅ Matched |
| Enrollment | enrollments | ✅ Matched |
| Attendance | attendance | ✅ Matched |

### Once Auto-Classifier Recovers:

#### Step 1: Start PostgreSQL
```powershell
# From project root
docker-compose -f "docker\docker-compose.yml" up -d

# Or manual run
docker run -d --name training-center-db \
  -e POSTGRES_DB=training_center_db \
  -e POSTGRES_USER=admin \
  -e POSTGRES_PASSWORD=admin_password \
  -p 5432:5432 \
  postgres:16-alpine
```

#### Step 2: Verify Container
```powershell
docker ps
# Should show: training-center-db running on port 5432
```

#### Step 3: Apply V1 Migration

**Option A: Flyway Maven Plugin**
```powershell
cd backend
./mvnw flyway:migrate
```

**Option B: Direct SQL Execution**
```powershell
# After container is running and port 5432 is accessible
psql "postgres://admin:admin_password@localhost:5432/training_center_db" < V1__InitialSchema.sql
```

**Option C: Spring Boot Auto-Migration**
On first startup with the application, Flyway will auto-migrate if:
- `flyway.enabled=true` in application.properties
- Migration files are on `classpath:db/migration`
- Or simply run: `./mvnw spring-boot:run`

#### Step 4: Verify Migration
```sql
-- Check all tables
SELECT table_name FROM information_schema.tables 
WHERE table_schema = 'public' 
ORDER BY table_name;

-- Check default roles
SELECT * FROM roles ORDER BY name;
```

#### Step 5: Test Backend Startup
```powershell
cd backend
./mvnw spring-boot:run
# Application should start and connect to PostgreSQL
```

## Timeline

| Step | Status | Notes |
|------|--------|-------|
| ✅ V1 Migration SQL | Complete | All 21 tables, 16 indexes, 5 roles |
| ✅ Entity Mapping | Complete | All 7 entities match schema |
| ⏳ Docker Container | Pending | Auto-classifier timeout |
| ⏳ Start PostgreSQL | Pending | Will use docker-compose |
| ⏳ Run Migration | Pending | Flyway or direct SQL |
| ⏳ Test Backend | Pending | Spring Boot startup |
| 🔵 Frontend Setup | Pending | After DB is ready |

## Dependencies

This task blocks:
- **Phase 2: Backend Core** - Security configuration needs DB
- **Phase 4: Core Modules** - All modules need database
- **Phase 6: Finalization** - Dockerization needs DB

This task is blocked by:
- **Auto classifier timeout** - Temporary, will recover
- **Docker availability** - Already verified configured

## Next Actions When Classifier Recovers

1. Run `docker-compose up -d` to start PostgreSQL
2. Wait a few seconds for container to be ready
3. Run `./mvnw flyway:migrate` from backend directory
4. Verify tables created with `rtk gain --history` or psql
5. Test Spring Boot application startup
6. Proceed to JWT security configuration

---
<disclaimer>
The auto classifier timeout is temporary and will resolve on its own. All documentation is prepared and ready to execute once the classifier is available. Read-only operations (file reading, searching, memory recall) continue to work normally.
</disclaimer>