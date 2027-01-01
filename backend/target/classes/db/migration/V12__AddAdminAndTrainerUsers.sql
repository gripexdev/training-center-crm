-- Flyway Migration V12: Document admin and trainer user credentials
-- This migration documents the existing admin and trainer users

-- Admin User:
--   Username: admin or admin@training.local
--   Password: Admin123
--   Role: ADMIN
--   Has full access to AdminLayout

-- Trainer User:
--   Username: trainer or trainer@training.local
--   Password: Admin123 (same as admin for testing purposes)
--   Role: TRAINER
--   Has full access to AdminLayout with course moderation capabilities

-- Note: Both users already exist in the database from previous seeding
-- The trainer user was created with the same password scheme as the admin

-- No schema changes needed - users exist and are properly configured