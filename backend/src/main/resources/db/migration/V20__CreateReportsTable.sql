-- Flyway Migration V20: Create reports table
-- This table stores analytics reports data

CREATE TABLE IF NOT EXISTS reports (
    id BIGSERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    category VARCHAR(100),
    records INTEGER DEFAULT 0,
    last_updated TIMESTAMP,
    format VARCHAR(50),
    generated_by VARCHAR(100),
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample reports data
INSERT INTO reports (title, category, records, last_updated, format, generated_by) VALUES
('Monthly Revenue Report', 'Financial', 150, '2026-12-01 10:00:00', 'PDF', 'System'),
('Student Enrollment Summary', 'Academic', 28, '2026-12-05 14:30:00', 'Excel', 'Admin'),
('Trainer Performance Analytics', 'HR', 8, '2026-12-10 09:15:00', 'PDF', 'Manager'),
('Lead Conversion Report', 'Sales', 26, '2026-12-12 16:45:00', 'CSV', 'Sales Team'),
('Attendance Statistics', 'Academic', 125, '2026-12-15 11:20:00', 'Excel', 'Admin'),
('Course Completion Rates', 'Academic', 30, '2026-12-18 13:00:00', 'PDF', 'System'),
('Payment Collection Summary', 'Financial', 200, '2026-12-20 10:30:00', 'Excel', 'Finance'),
('Conference Participation Report', 'Events', 25, '2026-12-22 15:45:00', 'PDF', 'Events Team'),
('Task Completion Overview', 'Operations', 200, '2026-12-25 08:00:00', 'CSV', 'Ops Manager'),
('Group Utilization Analysis', 'Academic', 33, '2026-12-28 12:00:00', 'Excel', 'Admin')
ON CONFLICT DO NOTHING;