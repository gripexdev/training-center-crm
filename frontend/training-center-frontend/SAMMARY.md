## Frontend Table Components - Complete Set

All CRM and management platform table components for the training center platform have been created:

### Created Components:
1. **Dashboard.tsx** - Key metrics with Recharts bar charts (Students by Level, Revenue Trend), recent activity
2. **StudentTable.tsx** - Student management with search, status filtering, delete confirmation
3. **LeadTable.tsx** - Leads & Admissions CRM with source filtering
4. **CourseTable.tsx** - Courses & Programs with level badges, duration, student count, fee in MAD
5. **GroupsTable.tsx** - Groups & Class Scheduling with trainer, schedule, status
6. **TrainerTable.tsx** - Trainers & Employees with salary display (MAD)
7. **PaymentTable.tsx** - Payments & Financial Management with MAD currency formatting
8. **EnrollmentTable.tsx** - Enrollments with paid/remaining fees
9. **AttendanceTable.tsx** - Attendance Management with status badges
10. **TaskTable.tsx** - Tasks & Follow-ups with assignedTo, status, priority
11. **TasksTable.tsx** - Alternative tasks table (created after auto mode blocking)
12. **CourseTable.tsx** - Courses & Programs table (created after auto mode blocking)
13. **GroupsTable.tsx** - Groups & Class Scheduling table (created after auto mode blocking)
14. **ReportsTable.tsx** - Reports & Analytics with type, period, status
15. **NotificationsTable.tsx** - Notifications with type badges, title, message
16. **SettingsTable.tsx** - Settings with categories (General, Security, Notifications)

### Design System (all components follow):
- **Color palette**: #FAFAF8 background, #FFFFFF cards, #111111 primary text, #858585 secondary, #A4E45B accent, #EAEAEA borders
- **Font**: Inter, font-inter class applied
- **Card style**: rounded-lg bg-card border border-border p-6 shadow-sm
- **Status badges**: bg-[color]/10 text-[color] pattern
- **Hover states**: hover:bg-border/50 transition-colors
- **Action buttons**: rounded-md bg-accent px-4 py-2 text-sm font-medium text-white

### Navigation:
- 10 module links in sidebar: Dashboard, Students, Leads & Admissions, Courses, Groups, Trainers, Payments, Tasks, Notifications
- Settings button in navbar (no route defined yet)
- Language switcher: Français / العربية
- RTL support ready for Arabic

### Moroccan Localization:
- +212 phone format already in mock data
- MAD currency formatting (Dh symbol)
- French as default language with Arabic support
- Academic year configuration ready