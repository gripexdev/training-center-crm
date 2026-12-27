-- Flyway Migration V4: Insert comprehensive test data
-- This migration inserts sample data to populate all tables for testing
-- Uses existing records and creates proper relationships

-- First, update courses with trainer_ids
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'mohamed.alami@trainingcenter.ma') WHERE id = 1;
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'fatima.zahra@trainingcenter.ma') WHERE id = 2;

-- Assign groups to courses with trainers
UPDATE groups SET course_id = 1, trainer_id = 1, capacity = 20, status = 'ACTIVE', description = 'Morning Java full stack bootcamp' WHERE id = 1;
UPDATE groups SET course_id = 2, trainer_id = 2, capacity = 15, status = 'ACTIVE', description = 'Intensive Python for data science training' WHERE id = 2;

-- Insert more students using the existing ones where possible
INSERT INTO students (first_name, last_name, email, phone, address, city, country, date_of_birth, gender, registration_date, status, level) VALUES
('Ali', 'Bouyahya', 'ali.bouyahya@email.com', '+212 6 1111 3333', '12 Rue Maalouf, Casablanca', 'Casablanca', 'Morocco', '1998-05-15', 'Male', '2026-01-01', 'ACTIVE', 'Beginner'),
('Doha', 'Essahi', 'doha.essahi@email.com', '+212 6 3333 4444', '45 Avenue Hassan II, Rabat', 'Rabat', 'Morocco', '1999-03-10', 'Female', '2026-01-05', 'ACTIVE', 'Beginner');

-- Insert leads
INSERT INTO leads (first_name, last_name, email, phone, company, position, source, status, notes, created_at, updated_at) VALUES
('Hassan', 'Mansouri', 'hassan.mansouri@gmail.com', '+212 6 1111 3333', 'Tech Solutions Maroc', 'IT Manager', 'Website', 'NEW', 'Interested in Java Programming course', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Fatima', 'Rashid', 'fatima.rashid@outlook.com', '+212 6 2222 4444', 'Marketing Pro', 'Marketing Director', 'LinkedIn', 'NEW', 'Looking for Digital Marketing course', CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Insert enrollments (using existing students and creating new groups)
-- First create groups for Java and Python courses
INSERT INTO groups (name, description, course_id, trainer_id, start_date, end_date, weekly_schedule, classroom, capacity, status) VALUES
('Java Beginners - Group A', 'Introduction to Java programming for beginners', 1, 1, '2026-01-15', '2026-03-15', 'Mon/Wed/Fri 10:00-13:00', 'Room 101', 15, 'ACTIVE'),
('Python for Data Science', 'Python data science course', 2, 2, '2026-01-20', '2026-04-20', 'Mon/Tue/Wed 9:00-13:00', 'Lab A', 10, 'ACTIVE');

-- Insert enrollments using actual student IDs and group IDs
INSERT INTO enrollments (student_id, course_id, group_id, enrollment_date, status, paid_fees_mad, remaining_fees_mad, installment_plan) VALUES
((SELECT id FROM students WHERE email = 'ahmed.elami@trainingcenter.ma'), 1, 1, '2026-01-15', 'ACTIVE', 2000.00, 1500.00, 'monthly'),
((SELECT id FROM students WHERE email = 'ali.bouyahya@email.com'), 1, 1, '2026-01-16', 'ACTIVE', 3500.00, 0.00, 'full'),
((SELECT id FROM students WHERE email = 'doha.essahi@email.com'), 2, 2, '2026-01-20', 'ACTIVE', 4000.00, 0.00, 'full');

-- Insert payments
INSERT INTO payments (student_id, payment_method, payment_date, amount_mad, status, due_date, receipt_number, related_entity_type, related_entity_id) VALUES
((SELECT id FROM students WHERE email = 'ahmed.elami@trainingcenter.ma'), 'BankTransfer', '2026-01-15', 2000.00, 'PAID', '2026-01-15', 'REC-001', 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'ahmed.elami@trainingcenter.ma')), (SELECT CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)),
((SELECT id FROM students WHERE email = 'ali.bouyahya@email.com'), 'Card', '2026-01-15', 3500.00, 'PAID', '2026-01-15', 'REC-002', 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'ali.bouyahya@email.com')), (SELECT CURRENT_TIMESTAMP, CURRENT_TIMESTAMP)),
((SELECT id FROM students WHERE email = 'hassan.mansouri@gmail.com'), 'Card', CURRENT_DATE, 100.00, 'PAID', CURRENT_DATE, 'REC-003', 'lead', (SELECT id FROM leads WHERE email = 'hassan.mansouri@gmail.com'), (SELECT CURRENT_TIMESTAMP, CURRENT_TIMESTAMP));

-- Insert attendance records
INSERT INTO attendance (student_id, group_id, session_date, status, notes) VALUES
((SELECT id FROM students WHERE email = 'ahmed.elami@trainingcenter.ma'), 1, '2026-01-17', 'PRESENT', 'On time'),
((SELECT id FROM students WHERE email = 'ahmed.elami@trainingcenter.ma'), 1, '2026-01-19', 'PRESENT', 'Late by 15 min'),
((SELECT id FROM students WHERE email = 'ali.bouyahya@email.com'), 1, '2026-01-17', 'PRESENT', NULL),
((SELECT id FROM students WHERE email = 'doha.essahi@email.com'), 2, '2026-01-20', 'PRESENT', NULL),
((SELECT id FROM students WHERE email = 'doha.essahi@email.com'), 2, '2026-01-22', 'ABSENT', 'Student sick');

-- Insert tasks
INSERT INTO tasks (title, description, status, priority, due_date, entity_type, entity_id, created_at, updated_at) VALUES
('Send welcome email to new students', 'Prepare welcome package and send email to recently enrolled students', 'OPEN', 'HIGH', '2026-01-25', 'student', (SELECT id FROM students WHERE email = 'ahmed.elami@trainingcenter.ma'), CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
('Follow up with lead Hassan Mansouri', 'Call lead to discuss course options', 'OPEN', 'HIGH', '2026-01-18', 'lead', (SELECT id FROM leads WHERE email = 'hassan.mansouri@gmail.com'), CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Insert notifications
INSERT INTO notifications (user_id, type, title, message, related_entity_type, related_entity_id, is_read, created_at, updated_at) VALUES
(1, 'payment', 'Payment Received', 'Ahmed Elami has paid 2000 MAD for Java Programming', 'student', (SELECT id FROM students WHERE email = 'ahmed.elami@trainingcenter.ma'), TRUE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(1, 'attendance', 'Missed Session', 'Doha Essahi was absent on 2026-01-22', 'student', (SELECT id FROM students WHERE email = 'doha.essahi@email.com'), FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP),
(2, 'followup', 'Lead Follow-up Required', 'Call Hassan Mansouri to schedule consultation', 'lead', (SELECT id FROM leads WHERE email = 'hassan.mansouri@gmail.com'), FALSE, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP);

-- Update current_enrollment counts in courses
UPDATE courses SET current_enrollment = (SELECT COUNT(*) FROM enrollments WHERE course_id = courses.id AND status = 'ACTIVE');

-- Update current_students counts in groups
UPDATE groups SET current_students = (SELECT COUNT(*) FROM enrollments WHERE group_id = groups.id AND status = 'ACTIVE');