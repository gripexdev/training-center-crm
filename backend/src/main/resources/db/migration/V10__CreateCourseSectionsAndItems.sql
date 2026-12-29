-- Flyway Migration V10: Create course sections and section items tables for e-learning
-- This enables teachers/admins to structure courses into sections with various content types (documents, presentations, images, videos, files, links, and conferences)

CREATE TABLE course_sections (
    id BIGSERIAL PRIMARY KEY,
    course_id BIGINT NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE course_section_items (
    id BIGSERIAL PRIMARY KEY,
    section_id BIGINT NOT NULL REFERENCES course_sections(id) ON DELETE CASCADE,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    item_type VARCHAR(50) NOT NULL, -- DOCUMENT, PRESENTATION, IMAGE, VIDEO, FILE, CONFERENCE, LINK, ANNOUNCEMENT
    content_url TEXT,
    file_name VARCHAR(255),
    file_size VARCHAR(50),
    conference_id BIGINT REFERENCES conferences(id) ON DELETE SET NULL,
    display_order INT DEFAULT 0,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Insert sample sections and items for Java Programming course
INSERT INTO course_sections (course_id, title, description, display_order) VALUES
((SELECT id FROM courses WHERE title = 'Java Programming'), 'Généralités', 'General course information, syllabus, and announcements', 1),
((SELECT id FROM courses WHERE title = 'Java Programming'), 'Introduction & Setup', 'Getting started with Java JDK, IDE setup, and basic syntax', 2),
((SELECT id FROM courses WHERE title = 'Java Programming'), 'Object-Oriented Programming (OOP)', 'Classes, objects, inheritance, polymorphism, and encapsulation', 3),
((SELECT id FROM courses WHERE title = 'Java Programming'), 'LabVIEW & Practical Sessions', 'Hands-on programming labs and live conferences', 4);

-- Insert sample items into sections
INSERT INTO course_section_items (section_id, title, description, item_type, content_url, file_name, file_size, display_order) VALUES
((SELECT id FROM course_sections WHERE title = 'Généralités' LIMIT 1), 'Course Syllabus 2026', 'Official syllabus and grading criteria', 'DOCUMENT', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', 'Syllabus_2026.pdf', '245 KB', 1),
((SELECT id FROM course_sections WHERE title = 'Généralités' LIMIT 1), 'Welcome Announcement', 'Welcome to Java Programming 2026 academic year!', 'ANNOUNCEMENT', NULL, NULL, NULL, 2),

((SELECT id FROM course_sections WHERE title = 'Introduction & Setup' LIMIT 1), 'JDK Installation Guide', 'Step by step instructions for installing Java 17+', 'DOCUMENT', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', 'JDK_Setup.pdf', '1.2 MB', 1),
((SELECT id FROM course_sections WHERE title = 'Introduction & Setup' LIMIT 1), 'Java Basics Presentation', 'Slide deck covering variables, loops, and methods', 'PRESENTATION', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', 'Java_Basics_Slides.pdf', '3.4 MB', 2),

((SELECT id FROM course_sections WHERE title = 'Object-Oriented Programming (OOP)' LIMIT 1), 'OOP Principles Overview', 'Understanding encapsulation, inheritance, and polymorphism', 'DOCUMENT', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', 'OOP_Guide.pdf', '2.1 MB', 1),

((SELECT id FROM course_sections WHERE title = 'LabVIEW & Practical Sessions' LIMIT 1), 'Lab 1 Assignment Package', 'Source code and starter files for Lab 1', 'FILE', 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf', 'Lab1_Starter.zip', '5.8 MB', 1);

-- Link a conference to the Lab session section
INSERT INTO course_section_items (section_id, title, description, item_type, conference_id, display_order) VALUES
((SELECT id FROM course_sections WHERE title = 'LabVIEW & Practical Sessions' LIMIT 1), 'Live Session: Week 2 OOP Review', 'Live BigBlueButton conference session with instructor', 'CONFERENCE', (SELECT id FROM conferences WHERE title LIKE '%Week 2 Session%'), 2);
