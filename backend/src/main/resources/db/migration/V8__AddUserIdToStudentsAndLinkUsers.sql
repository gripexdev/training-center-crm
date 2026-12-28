-- Flyway Migration V8: Add user_id to students table and link existing users
-- This enables students to log in and access their personal dashboard

-- Add user_id column to students table
ALTER TABLE students ADD COLUMN user_id BIGINT;

-- Add foreign key constraint
ALTER TABLE students ADD CONSTRAINT fk_students_user FOREIGN KEY (user_id) REFERENCES users (id);

-- Create index for performance
CREATE INDEX idx_students_user_id ON students (user_id);

-- Link the student users to their student records based on email
UPDATE students
SET user_id = (SELECT id FROM users WHERE email = 'mohamed.alami@email.com' AND role_id = 6)
WHERE email = 'mohamed.alami@email.com';

UPDATE students
SET user_id = (SELECT id FROM users WHERE email = 'yassine.tahiri@email.com' AND role_id = 6)
WHERE email = 'yassine.tahiri@email.com';

UPDATE students
SET user_id = (SELECT id FROM users WHERE email = 'amina.habbi@email.com' AND role_id = 6)
WHERE email = 'amina.habbi@email.com';

UPDATE students
SET user_id = (SELECT id FROM users WHERE email = 'karim.jahid@email.com' AND role_id = 6)
WHERE email = 'karim.jahid@email.com';

UPDATE students
SET user_id = (SELECT id FROM users WHERE email = 'lamia.fassi@email.com' AND role_id = 6)
WHERE email = 'lamia.fassi@email.com';

UPDATE students
SET user_id = (SELECT id FROM users WHERE email = 'samir.benbouzid@email.com' AND role_id = 6)
WHERE email = 'samir.benbouzid@email.com';

UPDATE students
SET user_id = (SELECT id FROM users WHERE email = 'nour.elhachimi@email.com' AND role_id = 6)
WHERE email = 'nour.elhachimi@email.com';

UPDATE students
SET user_id = (SELECT id FROM users WHERE email = 'rachid.daoudi@email.com' AND role_id = 6)
WHERE email = 'rachid.daoudi@email.com';