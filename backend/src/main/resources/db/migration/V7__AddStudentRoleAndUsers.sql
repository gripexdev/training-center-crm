-- Flyway Migration V7: Add STUDENT role and create student user accounts
-- This migration enables students to log in and access their assigned data

-- Add STUDENT role (role_id 6)
INSERT INTO roles (name, description) VALUES
('STUDENT', 'Student with access to their enrolled courses, groups, and conferences');

-- Create user accounts for students with bcrypt hashed password "student123"
-- Bcrypt hash: $2a$10$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.aOy6.Xqt8F.qLu
-- Note: bbb_attendee_url and bbb_moderator_url should be simple URLs in V6__InsertTestData.sql

INSERT INTO users (username, email, password, first_name, last_name, phone, role_id, is_active) VALUES
('mohamed.alami', 'mohamed.alami@email.com', '$2a$10$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.aOy6.Xqt8F.qLu', 'Mohamed', 'Alami', '+212600000001', 6, TRUE),
('yassine.tahiri', 'yassine.tahiri@email.com', '$2a$10$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.aOy6.Xqt8F.qLu', 'Yassine', 'Tahiri', '+212600000002', 6, TRUE),
('amina.habbi', 'amina.habbi@email.com', '$2a$10$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.aOy6.Xqt8F.qLu', 'Amina', 'Habbi', '+212600000003', 6, TRUE),
('karim.jahid', 'karim.jahid@email.com', '$2a$10$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.aOy6.Xqt8F.qLu', 'Karim', 'Jahid', '+212600000004', 6, TRUE),
('lamia.fassi', 'lamia.fassi@email.com', '$2a$10$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.aOy6.Xqt8F.qLu', 'Lamia', 'Fassi', '+212600000005', 6, TRUE),
('samir.benbouzid', 'samir.benbouzid@email.com', '$2a$10$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.aOy6.Xqt8F.qLu', 'Samir', 'Benbouzid', '+212600000006', 6, TRUE),
('nour.elhachimi', 'nour.elhachimi@email.com', '$2a$10$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.aOy6.Xqt8F.qLu', 'Nour', 'El Hachimi', '+212600000007', 6, TRUE),
('rachid.daoudi', 'rachid.daoudi@email.com', '$2a$10$LQv3c1yqBWVHxkd0LHAkCOYz6TtxMQJqhN8/X4.aOy6.Xqt8F.qLu', 'Rachid', 'Daoudi', '+212600000008', 6, TRUE);