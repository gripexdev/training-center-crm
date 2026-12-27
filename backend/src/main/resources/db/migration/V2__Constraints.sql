-- Flyway Migration V2: Add UNIQUE constraints on email fields
-- This migration adds UNIQUE constraints to students.email and trainers.email
-- Run after V1 has been applied; existing data has no duplicate emails

-- Add UNIQUE constraint on students.email (if not already present)
-- Using ADD CONSTRAINT ... ALTER TABLE pattern for PostgreSQL
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'students_email_key') THEN
        ALTER TABLE students ADD CONSTRAINT students_email_key UNIQUE (email);
    END IF;
END $$;

-- Add UNIQUE constraint on trainers.email (if not already present)
DO $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM pg_constraint WHERE conname = 'trainers_email_key') THEN
        ALTER TABLE trainers ADD CONSTRAINT trainers_email_key UNIQUE (email);
    END IF;
END $$;

-- Add index for performance on students.email (unique index already created above)
CREATE INDEX IF NOT EXISTS idx_students_email_unique ON students (email);

-- Add index for performance on trainers.email (unique index already created above)
CREATE INDEX IF NOT EXISTS idx_trainers_email_unique ON trainers (email);