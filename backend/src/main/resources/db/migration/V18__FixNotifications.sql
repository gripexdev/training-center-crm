-- Fix notifications section of V17 with correct email mappings and safe subqueries
-- Admin user_id = 9 is admin@training.local
-- Students with valid user_id: 1-8; students without: 9-28
-- Only create notifications for students with valid user_id links

INSERT INTO notifications (user_id, type, title, message, related_entity_type, related_entity_id, is_read, created_at) VALUES
-- Admin notifications (user_id = 9 is admin@training.local)
(9, 'ENROLLMENT', 'New Enrollment Alert', 'Student Yasmin Zahra enrolled in Python course', 'student', (SELECT id FROM students WHERE email = 'yasmin.zahra@email.com' LIMIT 1), false, '2026-03-20 10:00:00'),
(9, 'PAYMENT', 'Payment Received', 'REC-015 completed for Salma Tahiri', 'student', (SELECT id FROM students WHERE email = 'salma.tahiri@email.com' LIMIT 1), false, '2026-02-20 14:30:00'),
(9, 'ATTENDANCE', 'Attendance Alert', '3 students marked absent today', 'group', (SELECT id FROM groups WHERE name = 'Java Beginners - Group A' LIMIT 1), true, '2026-03-18 09:00:00'),
(9, 'REMINDER', 'Task Due Soon', 'Welcome emails due today', 'task', NULL, false, '2026-03-25 00:00:00'),
(9, 'LEAD_UPDATE', 'Lead Status Update', 'Lead Mohamed Safi changed to CONTACTED', 'lead', (SELECT id FROM leads WHERE email = 'mohamed.safi@email.com' LIMIT 1), true, '2026-03-18 11:00:00'),
(9, 'COURSE_UPDATE', 'Course Capacity Alert', 'Java Programming 80% full', 'course', (SELECT id FROM courses WHERE title = 'Java Programming' LIMIT 1), true, '2026-03-19 09:00:00'),
(9, 'ENROLLMENT', 'Enrollment Completed', 'Yasmin Zahra fully paid', 'enrollment', NULL, true, '2026-03-20 16:00:00'),
(9, 'REMINDER', 'Payment Reminder', 'Overdue balance: Fahim Belhaj', 'student', (SELECT id FROM students WHERE email = 'fahim.belhaj@email.com' LIMIT 1), false, '2026-03-18 08:00:00'),
(9, 'COURSE_UPDATE', 'Trainer Assignment', 'New trainer: Miriam Ait Said for UX Design', 'trainer', (SELECT id FROM trainers WHERE email = 'miriam.ait-said@test.com' LIMIT 1), true, '2026-03-10 14:00:00'),
(9, 'SYSTEM', 'System Maintenance', 'Scheduled downtime: 2 hours tomorrow', NULL, NULL, true, '2026-03-26 00:00:00'),
(9, 'REPORT', 'Quarterly Report Ready', 'Q1 enrollment statistics available', 'course', NULL, true, '2026-03-31 08:00:00'),
(9, 'REMINDER', 'Payment Plan Due', 'Installment due next week', 'enrollment', NULL, false, '2026-03-26 08:00:00'),

-- Trainer notifications - use trainer emails from the new data (trainers don't have user_id in users table)
((SELECT id FROM trainers WHERE email = 'ahmed.benali@test.com' LIMIT 1), 'ATTENDANCE', 'Attendance Alert', 'Student attendance review', 'group', (SELECT id FROM groups WHERE name = 'Java Beginners - Group A' LIMIT 1), true, '2026-03-18 09:00:00'),
((SELECT id FROM trainers WHERE email = 'fatima.zahra@test.com' LIMIT 1), 'EVENT', 'Conference Scheduled', 'New session: Python Week 3', 'course', (SELECT id FROM courses WHERE title = 'Python for Data Science' LIMIT 1), true, '2026-03-15 08:00:00'),
((SELECT id FROM trainers WHERE email = 'sara.mezghiche@test.com' LIMIT 1), 'COURSE_UPDATE', 'New Course Available', 'Machine Learning with Python now open', 'course', (SELECT id FROM courses WHERE title = 'Machine Learning with Python' LIMIT 1), true, '2026-03-01 00:00:00'),
((SELECT id FROM trainers WHERE email = 'ahmed.benali@test.com' LIMIT 1), 'REMINDER', 'Trainer Feedback', 'Rate your instructor experience', 'trainer', (SELECT id FROM trainers WHERE email = 'ahmed.benali@test.com' LIMIT 1), false, '2026-03-30 10:00:00'),

-- Student notifications - use their user_id from the join (only for those with valid links 1-8)
(1, 'SYSTEM', 'New Student Registration', 'Welcome to training center system!', 'student', (SELECT id FROM students WHERE email = 'tarik.cherkaoui@email.com' LIMIT 1), true, '2026-03-15 09:00:00'),
(1, 'EVENT', 'Conference Ended', 'Session recorded and available', 'conference', (SELECT id FROM conferences WHERE title = 'Web Dev Bootcamp - Day 9' LIMIT 1), true, '2026-03-10 18:00:00'),
(1, 'COURSE_UPDATE', 'Group Session Ready', 'New materials uploaded', 'group', (SELECT id FROM groups WHERE name = 'Python for Data Science - Cohort 1' LIMIT 1), true, '2026-03-22 10:00:00'),
(1, 'SYSTEM', 'New Feature Available', 'Student dashboard updated', NULL, NULL, true, '2026-03-20 12:00:00'),
(8, 'REMINDER', 'Feedback Request', 'Rate your experience', 'student', NULL, false, '2026-03-25 10:00:00'),
(8, 'DOCUMENT', 'Certificate Available', 'Download your course completion', 'enrollment', NULL, false, '2026-03-28 09:00:00'),
(8, 'GROUP_UPDATE', 'Group Changes', 'Marketing Pro schedule updated', 'group', (SELECT id FROM groups WHERE name = 'Marketing Pro 2026' LIMIT 1), true, '2026-03-22 08:00:00'),
(8, 'SYSTEM', 'Security Notice', 'Password reset required', 'student', NULL, false, '2026-03-19 08:00:00');