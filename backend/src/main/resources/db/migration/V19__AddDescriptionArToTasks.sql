-- Flyway Migration V19: Add description_ar column to tasks table
-- This column exists in the Task entity but was missing from the database schema

ALTER TABLE tasks ADD COLUMN IF NOT EXISTS description_ar TEXT;