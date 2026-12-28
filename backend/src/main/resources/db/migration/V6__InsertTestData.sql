-- Flyway Migration V6: Insert test data for development/testing
-- This migration inserts sample data to populate all tables for testing

-- Insert test courses
INSERT INTO courses (title, description, category, level, duration_weeks, duration_hours, price_mad, capacity, status) VALUES
('Java Programming', 'Learn Java from scratch to advanced level', 'Coding', 'Beginner', 12, 120, 3500.00, 20, 'ACTIVE'),
('Python for Data Science', 'Python programming for data analysis and machine learning', 'Coding', 'Intermediate', 10, 100, 4000.00, 15, 'ACTIVE'),
('Web Development', 'Full-stack web development with React and Node.js', 'Development', 'Beginner', 14, 140, 3000.00, 25, 'ACTIVE'),
('Digital Marketing', 'Social media marketing and SEO strategies', 'Business', 'Beginner', 8, 80, 2500.00, 30, 'ACTIVE'),
('Accounting Fundamentals', 'Basic accounting principles and bookkeeping', 'Professional', 'Beginner', 6, 60, 2000.00, 20, 'ACTIVE');

-- Insert test trainers
INSERT INTO trainers (first_name, last_name, email, phone, specialization, bio, hire_date, status, salary_mad) VALUES
('Ahmed', 'Benali', 'ahmed.benali@test.com', '+212 6 1234 5678', 'Java Senior Developer', 'Experienced Java developer with 8 years in enterprise applications', '2022-01-15', 'ACTIVE', 45000.00),
('Fatima', 'Zahra', 'fatima.zahra@test.com', '+212 6 2345 6789', 'Data Science', 'Data scientist specializing in machine learning and AI solutions', '2021-06-01', 'ACTIVE', 42000.00),
('Omar', 'Khalil', 'omar.khalil@test.com', '+212 6 3456 7890', 'Full-Stack Development', 'Full-stack developer creating modern web applications', '2020-03-20', 'ACTIVE', 38000.00),
('Sara', 'Mezghiche', 'sara.mezghiche@test.com', '+212 6 4567 8901', 'Marketing', 'Digital marketing specialist with social media expertise', '2019-09-10', 'ACTIVE', 35000.00),
('Youssef', 'Bennajma', 'youssef.bennajma@test.com', '+212 6 5678 9012', 'Accounting', 'Certified accountant with expertise in financial reporting', '2018-05-15', 'ACTIVE', 32000.00);

UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'ahmed.benali@test.com') WHERE category = 'Coding';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'fatima.zahra@test.com') WHERE category = 'Coding';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'omar.khalil@test.com') WHERE category = 'Development';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'sara.mezghiche@test.com') WHERE category = 'Business';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'youssef.bennajma@test.com') WHERE category = 'Professional';

-- Insert test groups
INSERT INTO groups (name, description, course_id, trainer_id, start_date, end_date, weekly_schedule, classroom, capacity, status) VALUES
('Java Beginners - Group A', 'Introduction to Java programming for beginners', (SELECT id FROM courses WHERE title = 'Java Programming'), (SELECT id FROM trainers WHERE email = 'ahmed.benali@test.com'), '2026-01-15', '2026-03-15', 'Mon/Wed/Fri 10:00-13:00', 'Room 101', 15, 'ACTIVE'),
('Java Beginners - Group B', 'Introduction to Java programming for beginners (evening)', (SELECT id FROM courses WHERE title = 'Java Programming'), (SELECT id FROM trainers WHERE email = 'ahmed.benali@test.com'), '2026-02-01', '2026-04-01', 'Tue/Thu 18:00-21:00', 'Room 102', 12, 'ACTIVE'),
('Python for Data Science - Cohort 1', 'Python data science course', (SELECT id FROM courses WHERE title = 'Python for Data Science'), (SELECT id FROM trainers WHERE email = 'fatima.zahra@test.com'), '2026-01-20', '2026-04-20', 'Mon/Tue/Wed 9:00-13:00', 'Lab A', 10, 'ACTIVE'),
('Web Dev Bootcamp', 'Full-stack web development intensive course', (SELECT id FROM courses WHERE title = 'Web Development'), (SELECT id FROM trainers WHERE email = 'omar.khalil@test.com'), '2026-01-10', '2026-04-10', 'Mon-Fri 9:00-16:00', 'Computer Lab', 25, 'ACTIVE'),
('Marketing Pro 2026', 'Professional digital marketing course', (SELECT id FROM courses WHERE title = 'Digital Marketing'), (SELECT id FROM trainers WHERE email = 'sara.mezghiche@test.com'), '2026-01-05', '2026-03-05', 'Tue/Thu 14:00-17:00', 'Room 201', 30, 'ACTIVE');

-- Insert test students
INSERT INTO students (first_name, last_name, email, phone, address, city, postal_code, country, date_of_birth, gender, registration_date, status, level, emergency_contact_name, emergency_contact_phone) VALUES
('Mohamed', 'Alami', 'mohamed.alami@email.com', '+212 6 1111 2222', '12 Rue Maalouf, Casablanca', 'Casablanca', '20000', 'Morocco', '1998-05-15', 'Male', '2026-01-01', 'ACTIVE', 'Beginner', 'Fatima Alami', '+212 6 9999 8888'),
('Yassine', 'Tahiri', 'yassine.tahiri@email.com', '+212 6 3333 4444', '45 Avenue Hassan II, Rabat', 'Rabat', '10000', 'Morocco', '1997-08-22', 'Male', '2026-01-05', 'ACTIVE', 'Beginner', 'Ahmed Tahiri', '+212 6 7777 6666'),
('Amina', 'Habbi', 'amina.habbi@email.com', '+212 6 5555 6666', '78 Boulevard Zerktouni, Agadir', 'Agadir', '80000', 'Morocco', '1999-03-10', 'Female', '2026-01-10', 'ACTIVE', 'Intermediate', 'Khadija Habbi', '+212 6 5555 1111'),
('Karim', 'Jahid', 'karim.jahid@email.com', '+212 6 7777 8888', '23 Rue Al Moutawakel, Marrakech', 'Marrakech', '40000', 'Morocco', '1996-11-30', 'Male', '2026-01-15', 'ACTIVE', 'Beginner', 'OUassim Jahid', '+212 6 3333 9999'),
('Lamia', 'Fassi', 'lamia.fassi@email.com', '+212 6 9999 0000', '56 Rue Riad El Kheir, Fes', 'Fes', '30000', 'Morocco', '1995-07-20', 'Female', '2026-01-20', 'ACTIVE', 'Intermediate', 'Youssef Fassi', '+212 6 8888 7777'),
('Samir', 'Benbouzid', 'samir.benbouzid@email.com', '+212 6 1212 1212', '12 Av. Mohamed V, Casablanca', 'Casablanca', '20000', 'Morocco', '1994-02-28', 'Male', '2026-01-25', 'ACTIVE', 'Advanced', 'Amina Benbouzid', '+212 6 2323 2323'),
('Nour', 'El Hachimi', 'nour.elhachimi@email.com', '+212 6 3434 3434', '89 Rue Ibn Battouta, Tangier', 'Tangier', '90000', 'Morocco', '1998-09-15', 'Female', '2026-02-01', 'ACTIVE', 'Beginner', 'Mohamed El Hachimi', '+212 6 4545 4545'),
('Rachid', 'Daoudi', 'rachid.daoudi@email.com', '+212 6 5656 5656', '34 Rue Al Qods, Oujda', 'Oujda', '62000', 'Morocco', '1993-12-05', 'Male', '2026-02-05', 'ACTIVE', 'Beginner', 'Fathia Daoudi', '+212 6 6767 6767');

-- Insert test leads
INSERT INTO leads (first_name, last_name, email, phone, company, position, source, status, assigned_to, notes) VALUES
('Hassan', 'Mansouri', 'hassan.mansouri@gmail.com', '+212 6 1111 3333', 'Tech Solutions Maroc', 'IT Manager', 'Website', 'NEW', 1, 'Interested in Java Programming course'),
('Fatima', 'Rashid', 'fatima.rashid@outlook.com', '+212 6 2222 4444', 'Marketing Pro', 'Marketing Director', 'LinkedIn', 'NEW', 1, 'Looking for Digital Marketing course'),
('Ibrahim', 'El Mokri', 'ibrahim.elmokri@yahoo.com', '+212 6 3333 5555', 'Startup Innovate', 'Founder', 'Phone', 'CONTACTED', 1, 'Called back for course info'),
('Leila', 'Tahar', 'leila.tahar@icloud.com', '+212 6 4444 6666', 'Business Solutions', 'CEO', 'Referral', 'NEW', 4, 'Referred by current student'),
('Younes', 'Zian', 'younes.zian@protonmail.com', '+212 6 5555 7777', 'Finance & Co', 'Accountant', 'WhatsApp', 'NEW', 5, 'Interested in Accounting Fundamentals');

-- Insert test enrollments
INSERT INTO enrollments (student_id, course_id, group_id, enrollment_date, status, paid_fees_mad, remaining_fees_mad, installment_plan) VALUES
((SELECT id FROM students WHERE email = 'mohamed.alami@email.com'), (SELECT id FROM courses WHERE title = 'Java Programming'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), '2026-01-15', 'ACTIVE', 2000.00, 1500.00, 'monthly'),
((SELECT id FROM students WHERE email = 'yassine.tahiri@email.com'), (SELECT id FROM courses WHERE title = 'Java Programming'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), '2026-01-15', 'ACTIVE', 3500.00, 0.00, 'full'),
((SELECT id FROM students WHERE email = 'amina.habbi@email.com'), (SELECT id FROM courses WHERE title = 'Python for Data Science'), (SELECT id FROM groups WHERE name = 'Python for Data Science - Cohort 1'), '2026-01-20', 'ACTIVE', 4000.00, 0.00, 'full'),
((SELECT id FROM students WHERE email = 'karim.jahid@email.com'), (SELECT id FROM courses WHERE title = 'Web Development'), (SELECT id FROM groups WHERE name = 'Web Dev Bootcamp'), '2026-01-10', 'ACTIVE', 1500.00, 1500.00, 'bi-weekly'),
((SELECT id FROM students WHERE email = 'lamia.fassi@email.com'), (SELECT id FROM courses WHERE title = 'Digital Marketing'), (SELECT id FROM groups WHERE name = 'Marketing Pro 2026'), '2026-01-05', 'ACTIVE', 2500.00, 0.00, 'full');

-- Insert test payments
INSERT INTO payments (student_id, lead_id, related_entity_type, related_entity_id, amount_mad, payment_method, payment_date, due_date, status, receipt_number) VALUES
((SELECT id FROM students WHERE email = 'mohamed.alami@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'mohamed.alami@email.com')), 2000.00, 'BankTransfer', '2026-01-15', '2026-01-15', 'PAID', 'REC-001'),
((SELECT id FROM students WHERE email = 'yassine.tahiri@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'yassine.tahiri@email.com')), 3500.00, 'Card', '2026-01-15', '2026-01-15', 'PAID', 'REC-002'),
((SELECT id FROM students WHERE email = 'amina.habbi@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'amina.habbi@email.com')), 4000.00, 'BankTransfer', '2026-01-20', '2026-01-20', 'PAID', 'REC-003'),
((SELECT id FROM students WHERE email = 'karim.jahid@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'karim.jahid@email.com')), 1500.00, 'Cash', '2026-01-10', '2026-01-10', 'PAID', 'REC-004'),
((SELECT id FROM students WHERE email = 'hassan.mansouri@gmail.com'), (SELECT id FROM leads WHERE email = 'hassan.mansouri@gmail.com'), 'lead', (SELECT id FROM leads WHERE email = 'hassan.mansouri@gmail.com'), 100.00, 'Card', CURRENT_DATE, CURRENT_DATE, 'PAID', 'REC-005');

-- Insert test attendance records
INSERT INTO attendance (student_id, group_id, session_date, status, notes, recorded_by) VALUES
((SELECT id FROM students WHERE email = 'mohamed.alami@email.com'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), '2026-01-17', 'PRESENT', 'On time', 1),
((SELECT id FROM students WHERE email = 'mohamed.alami@email.com'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), '2026-01-19', 'PRESENT', 'Late by 15 min', 1),
((SELECT id FROM students WHERE email = 'yassine.tahiri@email.com'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), '2026-01-17', 'PRESENT', NULL, 1),
((SELECT id FROM students WHERE email = 'amina.habbi@email.com'), (SELECT id FROM groups WHERE name = 'Python for Data Science - Cohort 1'), '2026-01-20', 'PRESENT', NULL, 1),
((SELECT id FROM students WHERE email = 'amina.habbi@email.com'), (SELECT id FROM groups WHERE name = 'Python for Data Science - Cohort 1'), '2026-01-22', 'ABSENT', 'Student sick', 1),
((SELECT id FROM students WHERE email = 'karim.jahid@email.com'), (SELECT id FROM groups WHERE name = 'Web Dev Bootcamp'), '2026-01-12', 'PRESENT', 'Excused absence', 1),
((SELECT id FROM students WHERE email = 'karim.jahid@email.com'), (SELECT id FROM groups WHERE name = 'Web Dev Bootcamp'), '2026-01-14', 'PRESENT', NULL, 1);

-- Insert test tasks
INSERT INTO tasks (title, description, assigned_to, priority, status, due_date, entity_type, entity_id, created_by) VALUES
('Send welcome email to new students', 'Prepare welcome package and send email to recently enrolled students', 1, 'HIGH', 'OPEN', '2026-01-25', 'student', (SELECT id FROM students WHERE email = 'mohamed.alami@email.com'), 1),
('Prepare course materials for Java Programming', 'Create slides and exercises for Week 2 topics', 1, 'MEDIUM', 'OPEN', '2026-01-20', 'course', (SELECT id FROM courses WHERE title = 'Java Programming'), 1),
('Follow up with lead Hassan Mansouri', 'Call lead to discuss course options', 1, 'HIGH', 'OPEN', '2026-01-18', 'lead', (SELECT id FROM leads WHERE email = 'hassan.mansouri@gmail.com'), 1),
('Send payment reminder to Karim Jahid', 'Student has pending fees, send reminder', 5, 'HIGH', 'OPEN', '2026-01-22', 'student', (SELECT id FROM students WHERE email = 'karim.jahid@email.com'), 5);

-- Insert test notifications
INSERT INTO notifications (user_id, type, title, message, related_entity_type, related_entity_id, is_read) VALUES
(1, 'payment', 'Payment Received', 'Mohamed Alami has paid 2000 MAD for Java Programming', 'student', (SELECT id FROM students WHERE email = 'mohamed.alami@email.com'), TRUE),
(1, 'attendance', 'Missed Session', 'Amina Habbi was absent on 2026-01-22', 'student', (SELECT id FROM students WHERE email = 'amina.habbi@email.com'), TRUE),
(1, 'followup', 'Lead Follow-up Required', 'Call Hassan Mansouri to schedule consultation', 'lead', (SELECT id FROM leads WHERE email = 'hassan.mansouri@gmail.com'), FALSE);

-- Update current_enrollment counts
UPDATE courses SET current_enrollment = (SELECT COUNT(*) FROM enrollments WHERE course_id = courses.id AND status = 'ACTIVE');

-- Update current_students counts in groups
UPDATE groups SET current_students = (SELECT COUNT(*) FROM enrollments WHERE group_id = groups.id AND status = 'ACTIVE');

-- Insert test conferences for group sessions
-- Conferences have different statuses: SCHEDULED, RUNNING (shows as LIVE in frontend), ENDED, CANCELLED
-- Note: bbb_attendee_url and bbb_moderator_url should be simple URLs (not subqueries)
INSERT INTO conferences (title, description, meeting_id, bbb_meeting_url, bbb_attendee_url, bbb_moderator_url, group_id, trainer_id, scheduled_date, duration_minutes, status) VALUES
('Java Programming - Week 2 Session', 'Introduction to Java OOP concepts', 'conf-java-week2-001', 'http://bbb.example.com/moderator/java-week2', 'http://bbb.example.com/attendee/java-week2', 'http://bbb.example.com/attendee/java-week2-attend', (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), (SELECT id FROM trainers WHERE email = 'ahmed.benali@test.com'), '2026-01-20 10:00:00', 90, 'SCHEDULED'),
('Java Programming - Week 3 Session', 'Java Collections and Streams', 'conf-java-week3-001', 'http://bbb.example.com/moderator/java-week3', 'http://bbb.example.com/attendee/java-week3', 'http://bbb.example.com/attendee/java-week3-attend', (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), (SELECT id FROM trainers WHERE email = 'ahmed.benali@test.com'), '2026-01-22 10:00:00', 90, 'ENDED'),
('Python Data Science - Week 2', 'Pandas and NumPy fundamentals', 'conf-python-week2-001', 'http://bbb.example.com/moderator/python-week2', 'http://bbb.example.com/attendee/python-week2', 'http://bbb.example.com/attendee/python-week2-attend', (SELECT id FROM groups WHERE name = 'Python for Data Science - Cohort 1'), (SELECT id FROM trainers WHERE email = 'fatima.zahra@test.com'), '2026-01-21 09:00:00', 120, 'RUNNING'),
('Web Dev Bootcamp - Day 5', 'React Components and Hooks', 'conf-webdev-day5-001', 'http://bbb.example.com/moderator/webdev-day5', 'http://bbb.example.com/attendee/webdev-day5', 'http://bbb.example.com/attendee/webdev-day5-attend', (SELECT id FROM groups WHERE name = 'Web Dev Bootcamp'), (SELECT id FROM trainers WHERE email = 'omar.khalil@test.com'), '2026-01-14 14:00:00', 180, 'ENDED'),
('Marketing Pro 2026 - Workshop', 'Social Media Marketing Strategies', 'conf-marketing-workshop-001', 'http://bbb.example.com/moderator/marketing-workshop', 'http://bbb.example.com/attendee/marketing-workshop', 'http://bbb.example.com/attendee/marketing-workshop-attend', (SELECT id FROM groups WHERE name = 'Marketing Pro 2026'), (SELECT id FROM trainers WHERE email = 'sara.mezghiche@test.com'), '2026-01-25 14:00:00', 120, 'SCHEDULED');