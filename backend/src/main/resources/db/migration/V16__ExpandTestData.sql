-- Migration V16: Expand test data to have at least 20 records per table for testing

-- =====================================================
-- Add more courses (total will be 20+ courses)
-- =====================================================
INSERT INTO courses (title, description, category, level, duration_weeks, duration_hours, price_mad, capacity, status) VALUES
('Advanced Java Spring Boot', 'Spring Framework and microservices', 'Coding', 'Advanced', 10, 100, 5000.00, 15, 'ACTIVE'),
('Machine Learning with Python', 'ML algorithms and practical applications', 'Coding', 'Advanced', 12, 120, 4500.00, 20, 'ACTIVE'),
('Mobile App Development', 'iOS and Android with Flutter', 'Development', 'Intermediate', 14, 140, 3800.00, 18, 'ACTIVE'),
('Cloud Computing Fundamentals', 'AWS, Azure, and GCP basics', 'Development', 'Beginner', 8, 80, 2800.00, 22, 'ACTIVE'),
('SEO & Content Marketing', 'Search engine optimization strategies', 'Business', 'Beginner', 6, 60, 2200.00, 25, 'ACTIVE'),
('Financial Accounting', 'Corporate financial reporting', 'Professional', 'Intermediate', 10, 100, 3000.00, 20, 'ACTIVE'),
('Project Management', 'Agile and Scrum methodologies', 'Business', 'Intermediate', 6, 60, 2500.00, 30, 'ACTIVE'),
('UX/UI Design Principles', 'User experience and interface design', 'Development', 'Beginner', 8, 80, 2700.00, 20, 'ACTIVE'),
('Cybersecurity Basics', 'Network security and best practices', 'Coding', 'Intermediate', 10, 100, 3200.00, 25, 'ACTIVE'),
('Data Visualization with Tableau', 'Business intelligence tools', 'Professional', 'Intermediate', 8, 80, 2900.00, 20, 'ACTIVE'),
('Full Stack Web Development', 'MERN stack complete guide', 'Development', 'Advanced', 16, 160, 6500.00, 20, 'ACTIVE'),
('DevOps & CI/CD Masterclass', 'Docker, Kubernetes, and CI/CD pipelines', 'Development', 'Advanced', 12, 120, 5500.00, 18, 'ACTIVE'),
('Advanced Python Programming', 'Python best practices and design patterns', 'Coding', 'Advanced', 10, 100, 4200.00, 22, 'ACTIVE'),
('React Native Mobile Apps', 'Cross-platform mobile development', 'Development', 'Intermediate', 14, 140, 3900.00, 16, 'ACTIVE'),
('Docker & Containerization', 'Containers and microservices', 'Development', 'Intermediate', 8, 80, 3200.00, 20, 'ACTIVE'),
('SQL Database Design', 'Relational databases and optimization', 'Coding', 'Intermediate', 6, 60, 2500.00, 25, 'ACTIVE'),
('Git & Version Control', 'Branching, merging, workflows', 'Development', 'Beginner', 4, 40, 1500.00, 35, 'ACTIVE'),
('Linux Command Line', 'UNIX commands and scripting', 'Development', 'Beginner', 6, 60, 2000.00, 30, 'ACTIVE'),
('TypeScript Mastery', 'Advanced TypeScript features', 'Coding', 'Advanced', 8, 80, 4000.00, 20, 'ACTIVE'),
('GraphQL API Design', 'Querying and mutations', 'Development', 'Intermediate', 6, 60, 2800.00, 22, 'ACTIVE'),
('REST API Best Practices', 'Building scalable APIs', 'Development', 'Intermediate', 6, 60, 2500.00, 25, 'ACTIVE'),
('Blockchain Fundamentals', 'Introduction to blockchain and crypto', 'Coding', 'Beginner', 8, 80, 3100.00, 25, 'ACTIVE'),
('Introduction to Python', 'Python basics and fundamentals', 'Coding', 'Beginner', 6, 60, 2000.00, 30, 'ACTIVE'),
('Advanced React Patterns', 'Hooks, context, and performance', 'Development', 'Advanced', 10, 100, 4500.00, 15, 'ACTIVE');

-- Assign trainers to new courses
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'fatima.zahra@test.com') WHERE category = 'Coding' AND title LIKE '%Machine Learning%';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'omar.khalil@test.com') WHERE title LIKE '%Mobile%';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'ahmed.benali@test.com') WHERE title LIKE '%Advanced Java%';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'youssef.bennajma@test.com') WHERE title LIKE '%Financial%';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'sara.mezghiche@test.com') WHERE title LIKE '%Content%';

-- =====================================================
-- Add more trainers (total will be 20+ trainers)
-- =====================================================
INSERT INTO trainers (first_name, last_name, email, phone, specialization, bio, hire_date, status, salary_mad) VALUES
('Miriam', 'Ait Said', 'miriam.ait-said@test.com', '+212 6 1111 8888', 'UX Design', 'Senior UX designer with 5 years of experience', '2023-02-15', 'ACTIVE', 40000.00),
('Yamina', 'Tazi', 'yamina.tazi@test.com', '+212 6 2222 9999', 'Copywriting', 'Content specialist for marketing courses', '2023-03-01', 'ACTIVE', 36000.00),
('Oum', 'Wafaa', 'oum.wafaa@test.com', '+212 6 3333 1111', 'Cloud Architecture', 'AWS certified Solutions Architect', '2022-08-10', 'ACTIVE', 48000.00),
('Soufiane', 'Ramdani', 'soufiane.ramdani@test.com', '+212 6 4444 2222', 'Cybersecurity', 'CISSP certified security analyst', '2021-11-20', 'ACTIVE', 43000.00),
('Leila', 'Ghassemi', 'leila.ghassemi@test.com', '+212 6 5555 3333', 'Tableau', 'Data visualization expert', '2022-05-15', 'ACTIVE', 39000.00),
('Karim', 'Essadki', 'karim.essadki@test.com', '+212 6 6666 4444', 'Mobile DevOps', 'Flutter and CI/CD specialist', '2023-01-10', 'ACTIVE', 41000.00),
('Noura', 'Berrada', 'noura.berrada@test.com', '+212 6 7777 5555', 'Financial Modeling', 'CFA Level II candidate', '2023-06-01', 'ACTIVE', 37000.00),
('Redouane', 'Amghar', 'redouane.amghar@test.com', '+212 6 8888 6666', 'Agile Coaching', 'Scrum Master at Scale certified', '2022-09-15', 'ACTIVE', 38000.00),
('Chaimaa', 'El Alaoui', 'chaimaa.alaoui@test.com', '+212 6 9999 7777', 'Data Science', 'Machine learning researcher', '2023-04-01', 'ACTIVE', 42000.00),
('Hicham', 'Fassi', 'hicham.fassi@test.com', '+212 6 1010 8888', 'Digital Marketing', 'Google Ads certified', '2023-05-20', 'ACTIVE', 35000.00),
('Abdelilah', 'Refaat', 'abdelilah.refaat@test.com', '+212 6 1111 9999', 'DevOps', 'Kubernetes expert', '2022-01-15', 'ACTIVE', 45000.00),
('Samira', 'Hernandez', 'samira.hernandez@test.com', '+212 6 2222 1111', 'Python', 'Senior Python developer', '2023-01-20', 'ACTIVE', 41000.00),
('Youssef', 'Bennajma', 'youssef.bennajma@test.com', '+212 6 3333 2222', 'Mobile Development', 'iOS and Android specialist', '2022-06-10', 'ACTIVE', 39000.00),
('Sara', 'Mezghiche', 'sara.mezghiche@test.com', '+212 6 4444 3333', 'Data Analytics', 'BI tools expert', '2021-04-01', 'ACTIVE', 38000.00),
('Omar', 'Khalil', 'omar.khalil@test.com', '+212 6 5555 4444', 'Full Stack', 'MERN stack engineer', '2023-03-01', 'ACTIVE', 42000.00),
('Walid', 'Bennani', 'walid.bennani@test.com', '+212 6 1111 2222', 'Frontend', 'React specialist', '2023-04-01', 'ACTIVE', 38000.00),
('Nour', 'El Amrani', 'nour.elamrani@test.com', '+212 6 3333 4444', 'Backend', 'Node.js expert', '2023-02-15', 'ACTIVE', 40000.00),
('Yamina', 'Refaat', 'yamina.refaat@test.com', '+212 6 5555 6666', 'AI/ML', 'Machine learning researcher', '2023-01-20', 'ACTIVE', 42000.00),
('Hassan', 'Ghassemi', 'hassan.ghassemi@test.com', '+212 6 7777 8888', 'Blockchain', 'Smart contracts developer', '2023-03-10', 'ACTIVE', 41000.00);

UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'oum.wafaa@test.com') WHERE title LIKE '%Cloud%';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'soufiane.ramdani@test.com') WHERE title LIKE '%Cybersecurity%';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'leila.ghassemi@test.com') WHERE title LIKE '%Tableau%';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'redouane.amghar@test.com') WHERE title LIKE '%Project Management%';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'chaimaa.alaoui@test.com') WHERE title LIKE '%ML%';

-- Assign trainers to additional courses
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'samira.hernandez@test.com') WHERE title = 'Introduction to Python';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'omar.khalil@test.com') WHERE title = 'Advanced React Patterns';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'karim.essadki@test.com') WHERE title = 'Docker & Containerization';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'fatima.zahra@test.com') WHERE title = 'SQL Database Design';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'redouane.amghar@test.com') WHERE title = 'Git & Version Control';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'samira.hernandez@test.com') WHERE title = 'Linux Command Line';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'miriam.ait-said@test.com') WHERE title = 'TypeScript Mastery';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'karim.essadki@test.com') WHERE title = 'GraphQL API Design';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'noura.berrada@test.com') WHERE title = 'REST API Best Practices';
UPDATE courses SET trainer_id = (SELECT id FROM trainers WHERE email = 'hicham.fassi@test.com') WHERE title = 'Machine Learning with Python';

-- =====================================================
-- Add more students (total will be 25+ students)
-- =====================================================
INSERT INTO students (first_name, last_name, email, phone, address, city, postal_code, country, date_of_birth, gender, registration_date, status, level, emergency_contact_name, emergency_contact_phone) VALUES
('Imane', 'Benya', 'imane.benya@email.com', '+212 6 1212 2323', '56 Rue Al Makhzen, Casablanca', 'Casablanca', '20000', 'Morocco', '1998-11-05', 'Female', '2026-02-10', 'ACTIVE', 'Beginner', 'Abdelkrim Benya', '+212 6 1212 1212'),
('Younes', 'Fariq', 'younes.fariq@email.com', '+212 6 1313 3434', '123 Boulevard de la République, Rabat', 'Rabat', '10000', 'Morocco', '1997-03-22', 'Male', '2026-02-12', 'ACTIVE', 'Beginner', 'Fatima Fariq', '+212 6 1313 1313'),
('Ayoub', 'Mansouri', 'ayoub.mansouri@email.com', '+212 6 1414 4545', '78 Rue des Arts, Marrakech', 'Marrakech', '40000', 'Morocco', '1999-07-18', 'Male', '2026-02-15', 'ACTIVE', 'Intermediate', 'Hassan Mansouri', '+212 6 1414 1414'),
('Salma', 'Tahiri', 'salma.tahiri@email.com', '+212 6 1515 5656', '34 Avenue Ibn Battouta, Tangier', 'Tangier', '90000', 'Morocco', '1998-01-30', 'Female', '2026-02-18', 'ACTIVE', 'Beginner', 'Mohamed Tahiri', '+212 6 1515 1515'),
('Omar', 'Haddad', 'omar.haddad@email.com', '+212 6 1616 6767', '90 Rue du 20 Avril, Oujda', 'Oujda', '62000', 'Morocco', '1996-09-12', 'Male', '2026-02-20', 'ACTIVE', 'Advanced', 'Amina Haddad', '+212 6 1616 1616'),
('Dina', 'Bouachr', 'dina.bouachr@email.com', '+212 6 1717 7878', '45 Rue Riad, Casablanca', 'Casablanca', '20000', 'Morocco', '1999-05-08', 'Female', '2026-02-22', 'ACTIVE', 'Beginner', 'Youssef Bouachr', '+212 6 1717 1717'),
('Walid', 'El Amrani', 'walid.elamrani@email.com', '+212 6 1818 8989', '12 Rue des Frères, Fes', 'Fes', '30000', 'Morocco', '1997-11-25', 'Male', '2026-02-25', 'ACTIVE', 'Intermediate', 'Hassan El Amrani', '+212 6 1818 1818'),
('Malak', 'Ghrab', 'malak.ghrab@email.com', '+212 6 1919 9090', '78 Avenue Hassan II, Casablanca', 'Casablanca', '20000', 'Morocco', '1998-08-14', 'Female', '2026-03-01', 'ACTIVE', 'Beginner', 'Ayoub Ghrab', '+212 6 1919 1919'),
('Radouane', 'Lachgar', 'radouane.lachgar@email.com', '+212 6 2020 0101', '23 Rue Al Moutawakil, Marrakech', 'Marrakech', '40000', 'Morocco', '1996-02-03', 'Male', '2026-03-03', 'ACTIVE', 'Advanced', 'Safia Lachgar', '+212 6 2020 2020'),
('Yasmin', 'Zahra', 'yasmin.zahra@email.com', '+212 6 2121 1212', '56 Rue de la Paix, Rabat', 'Rabat', '10000', 'Morocco', '1999-09-20', 'Female', '2026-03-05', 'ACTIVE', 'Beginner', 'Mohamed Zahra', '+212 6 2121 2121'),
('Fahim', 'Belhaj', 'fahim.belhaj@email.com', '+212 6 2222 2323', '89 Rue Ibn Battouta, Tangier', 'Tangier', '90000', 'Morocco', '1997-06-11', 'Male', '2026-03-07', 'ACTIVE', 'Intermediate', 'Amina Belhaj', '+212 6 2222 2222'),
('Khadija', 'Rguibi', 'khadija.rguibi@email.com', '+212 6 2323 3434', '12 Rue Al Qods, Oujda', 'Oujda', '62000', 'Morocco', '1998-12-28', 'Female', '2026-03-09', 'ACTIVE', 'Beginner', 'Youssef Rguibi', '+212 6 2323 2323'),
('Saad', 'Hernandez', 'saad.hernandez@email.com', '+212 6 2424 4545', '123 Boulevard Haïssam, Casablanca', 'Casablanca', '20000', 'Morocco', '1999-04-15', 'Male', '2026-03-11', 'ACTIVE', 'Beginner', 'Fatima Hernandez', '+212 6 2424 2424'),
('Noura', 'Tazi', 'noura.tazi.2@email.com', '+212 6 2525 5656', '34 Rue Al Andalus, Fes', 'Fes', '30000', 'Morocco', '1997-08-29', 'Female', '2026-03-13', 'ACTIVE', 'Intermediate', 'Abdelkrim Tazi', '+212 6 2525 2525'),
('Brahim', 'Daoudi', 'brahim.daoudi@email.com', '+212 6 2626 6767', '78 Rue Makhzen, Rabat', 'Rabat', '10000', 'Morocco', '1996-05-04', 'Male', '2026-03-15', 'ACTIVE', 'Advanced', 'Khadija Daoudi', '+212 6 2626 2626'),
('Amira', 'Benkhaled', 'amira.benkhaled@email.com', '+212 6 2727 7878', '56 Avenue Hassan, Casablanca', 'Casablanca', '20000', 'Morocco', '1998-10-22', 'Female', '2026-03-17', 'ACTIVE', 'Beginner', 'Omar Benkhaled', '+212 6 2727 2727'),
('Youssef', 'Bennajma', 'youssef.bennajma.2@email.com', '+212 6 2828 8989', '90 Rue Zerktouni, Agadir', 'Agadir', '80000', 'Morocco', '1999-01-08', 'Male', '2026-03-19', 'ACTIVE', 'Beginner', 'Amina Benkhaled', '+212 6 2828 2828'),
('Lina', 'El Malki', 'lina.elmalki@email.com', '+212 6 2929 9090', '23 Rue Al Moutawakel, Marrakech', 'Marrakech', '40000', 'Morocco', '1997-03-17', 'Female', '2026-03-21', 'ACTIVE', 'Intermediate', 'Hassan El Malki', '+212 6 2929 2929'),
('Tarik', 'Cherkaoui', 'tarik.cherkaoui@email.com', '+212 6 3030 0101', '12 Rue Al Qods, Oujda', 'Oujda', '62000', 'Morocco', '1996-07-29', 'Male', '2026-03-23', 'ACTIVE', 'Beginner', 'Noura Cherkaoui', '+212 6 3030 3030');

-- =====================================================
-- Add more leads (total will be 25+ leads)
-- =====================================================
INSERT INTO leads (first_name, last_name, email, phone, company, position, source, status, assigned_to, notes) VALUES
('Mohamed', 'Safi', 'mohamed.safi@email.com', '+212 6 3131 1212', 'Safi Technologies', 'CTO', 'LinkedIn', 'NEW', NULL, 'Interested in advanced coding courses'),
('Fatima', 'Ait Hammou', 'fatima.ithammou@email.com', '+212 6 3232 2323', 'Hammou Consulting', 'Business Analyst', 'Website', 'NEW', NULL, 'Looking for project management course'),
('Youssef', 'Tazi', 'youssef.tazi@email.com', '+212 6 3333 3434', 'Tazi Enterprises', 'CEO', 'Referral', 'NEW', NULL, 'Referred by student contact'),
('Amina', 'Bouachra', 'amina.bouachra@email.com', '+212 6 3434 4545', 'Bouachra Solutions', 'HR Manager', 'Phone', 'NEW', NULL, 'Interested in professional development'),
('Hassan', 'El Fassi', 'hassan.lefassi@email.com', '+212 6 3535 5656', 'El Fassi Group', 'Founder', 'WhatsApp', 'NEW', NULL, 'Interested in marketing courses'),
('Leila', 'Ghassemi', 'leila.ghassemi.2@email.com', '+212 6 3636 6767', 'Ghassemi Designs', 'Creative Director', 'LinkedIn', 'NEW', NULL, 'Looking for UX design training'),
('Omar', 'Ramdani', 'omar.ramdani@email.com', '+212 6 3737 7878', 'Ramdani Cloud', 'CTO', 'Website', 'NEW', NULL, 'Interested in cloud computing'),
('Noura', 'Lachgar', 'noura.lachgar@email.com', '+212 6 3838 8989', 'Lachgar Solutions', 'Project Manager', 'Phone', 'NEW', NULL, 'Looking for Agile certification'),
('Yamina', 'Tazi', 'yamina.tazi.2@email.com', '+212 6 3939 9090', 'Tazi Media', 'Marketing Manager', 'Referral', 'NEW', NULL, 'Interested in digital marketing'),
('Sara', 'Mezghiche', 'sara.mezghiche.2@email.com', '+212 6 4040 0101', 'Mezghiche Business', 'Director', 'LinkedIn', 'NEW', NULL, 'Looking for finance courses'),
('Adil', 'Benali', 'adil.benali@email.com', '+212 6 4141 1212', 'Benali Tech', 'Software Engineer', 'LinkedIn', 'NEW', NULL, 'Interested in Machine Learning course'),
('Rana', 'Hassani', 'rana.hassani@email.com', '+212 6 4242 2323', 'Hassani Innovations', 'Product Manager', 'Referral', 'NEW', NULL, 'Looking for UX Design training'),
('Younes', 'Zian', 'younes.zian@protonmail.com', '+212 6 4343 3434', 'Zian Enterprises', 'Founder', 'Website', 'NEW', NULL, 'Interested in Project Management'),
('Khadija', 'Rguibi', 'khadija.rguibi.2@email.com', '+212 6 4444 4545', 'Rguibi Consulting', 'Business Strategist', 'Phone', 'NEW', NULL, 'Looking for Leadership training'),
('Abdelilah', 'Refaat', 'abdelilah.refaat@email.com', '+212 6 4545 5656', 'Refaat Tech', 'CTO', 'LinkedIn', 'NEW', NULL, 'Interested in DevOps course'),
('Yasmin', 'Cherkaoui', 'yasmin.cherkaoui@email.com', '+212 6 4646 6767', 'Cherkaoui Media', 'Marketing Director', 'Referral', 'NEW', NULL, 'Looking for Digital Marketing'),
('Fahim', 'Belhaj', 'fahim.belhaj.2@email.com', '+212 6 4747 7878', 'Belhaj Solutions', 'CEO', 'Website', 'NEW', NULL, 'Interested in Web Development'),
('Noura', 'Lachgar', 'noura.lachgar.2@email.com', '+212 6 4848 8989', 'Lachgar Enterprises', 'CFO', 'Phone', 'NEW', NULL, 'Looking for Financial Accounting'),
('Tarik', 'Benkhaled', 'tarik.benkhaled@email.com', '+212 6 4949 9090', 'Benkhaled Group', 'Founder', 'LinkedIn', 'NEW', NULL, 'Interested in Project Management'),
('Samira', 'Hernandez', 'samira.hernandez.2@email.com', '+212 6 5050 0101', 'Hernandez Innovations', 'Product Manager', 'Referral', 'NEW', NULL, 'Looking for UX Design training'),
('Radouane', 'Zian', 'radouane.zian@email.com', '+212 6 5151 1212', 'Zian Corp', 'VP Engineering', 'Website', 'NEW', NULL, 'Interested in Cloud Computing');

-- =====================================================
-- Add more groups (total will be 20+ groups)
-- =====================================================
INSERT INTO groups (name, description, course_id, trainer_id, start_date, end_date, weekly_schedule, classroom, capacity, status) VALUES
('Java Beginners - Group A', 'Introduction to Java programming for beginners', (SELECT id FROM courses WHERE title = 'Java Programming'), (SELECT id FROM trainers WHERE email = 'ahmed.benali@test.com'), '2026-01-15', '2026-03-15', 'Mon/Wed/Fri 10:00-13:00', 'Room 101', 15, 'ACTIVE'),
('Java Beginners - Group B', 'Introduction to Java programming for beginners (evening)', (SELECT id FROM courses WHERE title = 'Java Programming'), (SELECT id FROM trainers WHERE email = 'ahmed.benali@test.com'), '2026-02-01', '2026-04-01', 'Tue/Thu 18:00-21:00', 'Room 102', 12, 'ACTIVE'),
('Python for Data Science - Cohort 1', 'Python data science course', (SELECT id FROM courses WHERE title = 'Python for Data Science'), (SELECT id FROM trainers WHERE email = 'fatima.zahra@test.com'), '2026-01-20', '2026-04-20', 'Mon/Tue/Wed 9:00-13:00', 'Lab A', 10, 'ACTIVE'),
('Web Dev Bootcamp', 'Full-stack web development intensive course', (SELECT id FROM courses WHERE title = 'Web Development'), (SELECT id FROM trainers WHERE email = 'omar.khalil@test.com'), '2026-01-10', '2026-04-10', 'Mon-Fri 9:00-16:00', 'Computer Lab', 25, 'ACTIVE'),
('Marketing Pro 2026', 'Professional digital marketing course', (SELECT id FROM courses WHERE title = 'Digital Marketing'), (SELECT id FROM trainers WHERE email = 'sara.mezghiche@test.com'), '2026-01-05', '2026-03-05', 'Tue/Thu 14:00-17:00', 'Room 201', 30, 'ACTIVE'),
('Accounting Basics - Group A', 'Fundamental accounting principles', (SELECT id FROM courses WHERE title = 'Accounting Fundamentals'), (SELECT id FROM trainers WHERE email = 'youssef.bennajma@test.com'), '2026-01-10', '2026-03-10', 'Mon/Wed 10:00-13:00', 'Room 301', 20, 'ACTIVE'),
('Accounting Basics - Group B', 'Fundamental accounting principles (evening)', (SELECT id FROM courses WHERE title = 'Accounting Fundamentals'), (SELECT id FROM trainers WHERE email = 'youssef.bennajma@test.com'), '2026-02-01', '2026-04-01', 'Tue/Thu 18:00-21:00', 'Room 302', 15, 'ACTIVE'),
('Cloud Computing - Cohort 1', 'AWS and cloud fundamentals', (SELECT id FROM courses WHERE title = 'Cloud Computing Fundamentals'), (SELECT id FROM trainers WHERE email = 'oum.wafaa@test.com'), '2026-02-15', '2026-04-15', 'Mon/Wed/Fri 9:00-12:00', 'Lab B', 18, 'ACTIVE'),
('Cybersecurity - Group A', 'Network security basics', (SELECT id FROM courses WHERE title = 'Cybersecurity Basics'), (SELECT id FROM trainers WHERE email = 'soufiane.ramdani@test.com'), '2026-03-01', '2026-05-01', 'Tue/Thu 14:00-17:00', 'Room 401', 20, 'ACTIVE'),
('Data Visualization - Cohort 1', 'Tableau and PowerBI', (SELECT id FROM courses WHERE title = 'Data Visualization with Tableau'), (SELECT id FROM trainers WHERE email = 'leila.ghassemi@test.com'), '2026-03-15', '2026-05-15', 'Mon/Wed 14:00-17:00', 'Lab C', 15, 'ACTIVE'),
('Full Stack Web Dev - Cohort 1', 'MERN stack intensive', (SELECT id FROM courses WHERE title = 'Full Stack Web Development'), (SELECT id FROM trainers WHERE email = 'omar.khalil@test.com'), '2026-04-01', '2026-07-01', 'Mon-Fri 9:00-16:00', 'Computer Lab 2', 20, 'ACTIVE'),
('DevOps Masterclass - Group A', 'Docker and Kubernetes', (SELECT id FROM courses WHERE title = 'DevOps & CI/CD Masterclass'), (SELECT id FROM trainers WHERE email = 'abdelilah.refaat@test.com'), '2026-04-01', '2026-06-01', 'Mon/Wed/Fri 18:00-21:00', 'Lab D', 15, 'ACTIVE'),
('Advanced Python - Cohort 1', 'Python design patterns', (SELECT id FROM courses WHERE title = 'Advanced Python Programming'), (SELECT id FROM trainers WHERE email = 'samira.hernandez@test.com'), '2026-04-15', '2026-06-15', 'Tue/Thu 18:00-21:00', 'Room 501', 18, 'ACTIVE'),
('React Native - Cohort 1', 'Cross-platform mobile apps', (SELECT id FROM courses WHERE title = 'React Native Mobile Apps'), (SELECT id FROM trainers WHERE email = 'karim.essadki@test.com'), '2026-05-01', '2026-07-01', 'Mon/Wed 14:00-17:00', 'Lab E', 16, 'ACTIVE'),
('Docker & Containers - Cohort 1', 'Container orchestration', (SELECT id FROM courses WHERE title = 'Docker & Containerization'), (SELECT id FROM trainers WHERE email = 'karim.essadki@test.com'), '2026-05-15', '2026-07-15', 'Mon/Wed/Fri 10:00-13:00', 'Lab F', 20, 'ACTIVE'),
('SQL Database Design - Group A', 'Database optimization', (SELECT id FROM courses WHERE title = 'SQL Database Design'), (SELECT id FROM trainers WHERE email = 'fatima.zahra@test.com'), '2026-06-01', '2026-07-15', 'Tue/Thu 18:00-21:00', 'Room 601', 25, 'ACTIVE'),
('Git & Version Control - Group A', 'Git workflows', (SELECT id FROM courses WHERE title = 'Git & Version Control'), (SELECT id FROM trainers WHERE email = 'redouane.amghar@test.com'), '2026-06-15', '2026-07-15', 'Mon/Wed 18:00-20:00', 'Room 602', 30, 'ACTIVE'),
('Linux Command Line - Group A', 'UNIX scripting', (SELECT id FROM courses WHERE title = 'Linux Command Line'), (SELECT id FROM trainers WHERE email = 'samira.hernandez@test.com'), '2026-06-01', '2026-07-15', 'Tue/Thu 10:00-13:00', 'Lab G', 30, 'ACTIVE'),
('TypeScript Mastery - Group A', 'Advanced TypeScript', (SELECT id FROM courses WHERE title = 'TypeScript Mastery'), (SELECT id FROM trainers WHERE email = 'miriam.ait-said@test.com'), '2026-07-01', '2026-08-15', 'Mon/Wed/Fri 14:00-17:00', 'Room 701', 20, 'ACTIVE'),
('GraphQL API Design - Group A', 'GraphQL queries and mutations', (SELECT id FROM courses WHERE title = 'GraphQL API Design'), (SELECT id FROM trainers WHERE email = 'karim.essadki@test.com'), '2026-07-01', '2026-08-15', 'Tue/Thu 14:00-17:00', 'Lab H', 22, 'ACTIVE'),
('REST API Best Practices - Group A', 'Building scalable APIs', (SELECT id FROM courses WHERE title = 'REST API Best Practices'), (SELECT id FROM trainers WHERE email = 'noura.berrada@test.com'), '2026-07-15', '2026-08-31', 'Mon/Wed 18:00-21:00', 'Room 702', 25, 'ACTIVE'),
('Blockchain Fundamentals - Group A', 'Blockchain and crypto basics', (SELECT id FROM courses WHERE title = 'Blockchain Fundamentals'), (SELECT id FROM trainers WHERE email = 'hassan.ghassemi@test.com'), '2026-08-01', '2026-09-15', 'Mon/Wed/Fri 10:00-13:00', 'Lab I', 25, 'ACTIVE'),
('Intro to Python - Cohort 1', 'Python fundamentals', (SELECT id FROM courses WHERE title = 'Introduction to Python'), (SELECT id FROM trainers WHERE email = 'samira.hernandez@test.com'), '2026-08-01', '2026-09-15', 'Tue/Thu 18:00-21:00', 'Room 801', 30, 'ACTIVE'),
('Advanced React Patterns - Group A', 'React hooks and performance', (SELECT id FROM courses WHERE title = 'Advanced React Patterns'), (SELECT id FROM trainers WHERE email = 'omar.khalil@test.com'), '2026-08-15', '2026-10-15', 'Mon/Wed/Fri 14:00-17:00', 'Room 802', 15, 'ACTIVE'),
('Project Management - Group A', 'Agile and Scrum', (SELECT id FROM courses WHERE title = 'Project Management'), (SELECT id FROM trainers WHERE email = 'redouane.amghar@test.com'), '2026-02-15', '2026-03-30', 'Mon/Wed 14:00-17:00', 'Room 402', 25, 'ACTIVE'),
('UX/UI Design - Cohort 1', 'Figma and design systems', (SELECT id FROM courses WHERE title = 'UX/UI Design Principles'), (SELECT id FROM trainers WHERE email = 'miriam.ait-said@test.com'), '2026-03-15', '2026-05-15', 'Tue/Thu 14:00-17:00', 'Lab J', 20, 'ACTIVE'),
('ML with Python - Cohort 1', 'Machine learning algorithms', (SELECT id FROM courses WHERE title = 'Machine Learning with Python'), (SELECT id FROM trainers WHERE email = 'fatima.zahra@test.com'), '2026-04-01', '2026-06-15', 'Mon/Wed/Fri 9:00-12:00', 'Lab K', 20, 'ACTIVE'),
('SEO & Content Marketing - Group A', 'Search optimization', (SELECT id FROM courses WHERE title = 'SEO & Content Marketing'), (SELECT id FROM trainers WHERE email = 'hicham.fassi@test.com'), '2026-03-01', '2026-04-15', 'Mon/Wed 18:00-21:00', 'Room 202', 25, 'ACTIVE');

-- =====================================================
-- Add more enrollments (total will be 25+ enrollments)
-- =====================================================
INSERT INTO enrollments (student_id, course_id, group_id, enrollment_date, status, paid_fees_mad, remaining_fees_mad, installment_plan) VALUES
((SELECT id FROM students WHERE email = 'samir.benbouzid@email.com'), (SELECT id FROM courses WHERE title = 'Web Development'), (SELECT id FROM groups WHERE name = 'Web Dev Bootcamp'), '2026-02-01', 'ACTIVE', 2000.00, 1000.00, 'monthly'),
((SELECT id FROM students WHERE email = 'nour.elhachimi@email.com'), (SELECT id FROM courses WHERE title = 'Python for Data Science'), (SELECT id FROM groups WHERE name = 'Python for Data Science - Cohort 1'), '2026-02-05', 'ACTIVE', 4000.00, 0.00, 'full'),
((SELECT id FROM students WHERE email = 'rachid.daoudi@email.com'), (SELECT id FROM courses WHERE title = 'Java Programming'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group B'), '2026-02-10', 'ACTIVE', 3500.00, 500.00, 'monthly'),
((SELECT id FROM students WHERE email = 'imane.benya@email.com'), (SELECT id FROM courses WHERE title = 'Digital Marketing'), (SELECT id FROM groups WHERE name = 'Marketing Pro 2026'), '2026-02-12', 'ACTIVE', 2500.00, 0.00, 'full'),
((SELECT id FROM students WHERE email = 'younes.fariq@email.com'), (SELECT id FROM courses WHERE title = 'Accounting Fundamentals'), (SELECT id FROM groups WHERE name = 'Accounting Basics - Group A'), '2026-02-14', 'ACTIVE', 2000.00, 0.00, 'full'),
((SELECT id FROM students WHERE email = 'ayoub.mansouri@email.com'), (SELECT id FROM courses WHERE title = 'Java Programming'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), '2026-02-15', 'ACTIVE', 3500.00, 0.00, 'full'),
((SELECT id FROM students WHERE email = 'salma.tahiri@email.com'), (SELECT id FROM courses WHERE title = 'Web Development'), (SELECT id FROM groups WHERE name = 'Web Dev Bootcamp'), '2026-02-17', 'ACTIVE', 3000.00, 1000.00, 'bi-weekly'),
((SELECT id FROM students WHERE email = 'omar.haddad@email.com'), (SELECT id FROM courses WHERE title = 'Python for Data Science'), (SELECT id FROM groups WHERE name = 'Python for Data Science - Cohort 1'), '2026-02-18', 'ACTIVE', 4000.00, 0.00, 'full'),
((SELECT id FROM students WHERE email = 'dina.bouachr@email.com'), (SELECT id FROM courses WHERE title = 'Java Programming'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group B'), '2026-02-20', 'ACTIVE', 3500.00, 500.00, 'monthly'),
((SELECT id FROM students WHERE email = 'walid.elamrani@email.com'), (SELECT id FROM courses WHERE title = 'Digital Marketing'), (SELECT id FROM groups WHERE name = 'Marketing Pro 2026'), '2026-02-22', 'ACTIVE', 2500.00, 0.00, 'full'),
((SELECT id FROM students WHERE email = 'malak.ghrab@email.com'), (SELECT id FROM courses WHERE title = 'Accounting Fundamentals'), (SELECT id FROM groups WHERE name = 'Accounting Basics - Group B'), '2026-02-24', 'ACTIVE', 2000.00, 500.00, 'monthly'),
((SELECT id FROM students WHERE email = 'radouane.lachgar@email.com'), (SELECT id FROM courses WHERE title = 'Web Development'), (SELECT id FROM groups WHERE name = 'Web Dev Bootcamp'), '2026-02-26', 'ACTIVE', 3000.00, 0.00, 'full'),
((SELECT id FROM students WHERE email = 'yasmin.zahra@email.com'), (SELECT id FROM courses WHERE title = 'Java Programming'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), '2026-02-28', 'ACTIVE', 3500.00, 1000.00, 'monthly'),
((SELECT id FROM students WHERE email = 'fahim.belhaj@email.com'), (SELECT id FROM courses WHERE title = 'Python for Data Science'), (SELECT id FROM groups WHERE name = 'Python for Data Science - Cohort 1'), '2026-03-01', 'ACTIVE', 4000.00, 0.00, 'full'),
((SELECT id FROM students WHERE email = 'khadija.rguibi@email.com'), (SELECT id FROM courses WHERE title = 'Java Programming'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group B'), '2026-03-03', 'ACTIVE', 3500.00, 0.00, 'full'),
((SELECT id FROM students WHERE email = 'saad.hernandez@email.com'), (SELECT id FROM courses WHERE title = 'Web Development'), (SELECT id FROM groups WHERE name = 'Web Dev Bootcamp'), '2026-03-05', 'ACTIVE', 3000.00, 500.00, 'monthly'),
((SELECT id FROM students WHERE email = 'noura.tazi.2@email.com'), (SELECT id FROM courses WHERE title = 'Java Programming'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), '2026-03-07', 'ACTIVE', 3500.00, 0.00, 'full'),
((SELECT id FROM students WHERE email = 'brahim.daoudi@email.com'), (SELECT id FROM courses WHERE title = 'Digital Marketing'), (SELECT id FROM groups WHERE name = 'Marketing Pro 2026'), '2026-03-09', 'ACTIVE', 2500.00, 500.00, 'monthly'),
((SELECT id FROM students WHERE email = 'amira.benkhaled@email.com'), (SELECT id FROM courses WHERE title = 'Python for Data Science'), (SELECT id FROM groups WHERE name = 'Python for Data Science - Cohort 1'), '2026-03-11', 'ACTIVE', 4000.00, 0.00, 'full'),
((SELECT id FROM students WHERE email = 'tarik.cherkaoui@email.com'), (SELECT id FROM courses WHERE title = 'Java Programming'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), '2026-03-13', 'ACTIVE', 3500.00, 1000.00, 'bi-weekly'),
((SELECT id FROM students WHERE email = 'lina.elmalki@email.com'), (SELECT id FROM courses WHERE title = 'Digital Marketing'), (SELECT id FROM groups WHERE name = 'Marketing Pro 2026'), '2026-03-15', 'ACTIVE', 2500.00, 0.00, 'full'),
((SELECT id FROM students WHERE email = 'youssef.bennajma.2@email.com'), (SELECT id FROM courses WHERE title = 'Web Development'), (SELECT id FROM groups WHERE name = 'Web Dev Bootcamp'), '2026-03-17', 'ACTIVE', 3000.00, 500.00, 'monthly'),
((SELECT id FROM students WHERE email = 'amira.benkhaled@email.com'), (SELECT id FROM courses WHERE title = 'Cybersecurity Basics'), (SELECT id FROM groups WHERE name = 'Cybersecurity - Group A'), '2026-03-19', 'ACTIVE', 2000.00, 1200.00, 'monthly'),
((SELECT id FROM students WHERE email = 'yasmin.zahra@email.com'), (SELECT id FROM courses WHERE title = 'Cloud Computing Fundamentals'), (SELECT id FROM groups WHERE name = 'Cloud Computing - Cohort 1'), '2026-03-21', 'ACTIVE', 1500.00, 1300.00, 'monthly');

-- =====================================================
-- Add more payments (total will be 25+ payments)
-- =====================================================
INSERT INTO payments (student_id, lead_id, related_entity_type, related_entity_id, amount_mad, payment_method, payment_date, due_date, status, receipt_number) VALUES
((SELECT id FROM students WHERE email = 'nour.elhachimi@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'nour.elhachimi@email.com')), 2000.00, 'Card', '2026-02-15', '2026-02-15', 'COMPLETED', 'REC-010'),
((SELECT id FROM students WHERE email = 'rachid.daoudi@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'rachid.daoudi@email.com')), 1500.00, 'BANK_TRANSFER', '2026-02-18', '2026-02-18', 'COMPLETED', 'REC-011'),
((SELECT id FROM students WHERE email = 'imane.benya@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'imane.benya@email.com')), 1250.00, 'Card', '2026-02-20', '2026-02-20', 'COMPLETED', 'REC-012'),
((SELECT id FROM students WHERE email = 'younes.fariq@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'younes.fariq@email.com')), 2000.00, 'Cash', '2026-02-14', '2026-02-14', 'COMPLETED', 'REC-013'),
((SELECT id FROM students WHERE email = 'ayoub.mansouri@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'ayoub.mansouri@email.com')), 4000.00, 'BANK_TRANSFER', '2026-02-16', '2026-02-16', 'COMPLETED', 'REC-014'),
((SELECT id FROM students WHERE email = 'salma.tahiri@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'salma.tahiri@email.com')), 2000.00, 'Card', '2026-02-19', '2026-02-19', 'COMPLETED', 'REC-015'),
((SELECT id FROM students WHERE email = 'omar.haddad@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'omar.haddad@email.com')), 4000.00, 'BANK_TRANSFER', '2026-02-21', '2026-02-21', 'COMPLETED', 'REC-016'),
((SELECT id FROM students WHERE email = 'dina.bouachr@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'dina.bouachr@email.com')), 1750.00, 'Card', '2026-02-23', '2026-02-23', 'COMPLETED', 'REC-017'),
((SELECT id FROM students WHERE email = 'walid.elamrani@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'walid.elamrani@email.com')), 2500.00, 'Cash', '2026-02-25', '2026-02-25', 'COMPLETED', 'REC-018'),
((SELECT id FROM students WHERE email = 'malak.ghrab@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'malak.ghrab@email.com')), 1000.00, 'Card', '2026-02-27', '2026-02-27', 'COMPLETED', 'REC-019'),
((SELECT id FROM students WHERE email = 'radouane.lachgar@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'radouane.lachgar@email.com')), 1500.00, 'BANK_TRANSFER', '2026-03-01', '2026-03-01', 'COMPLETED', 'REC-020'),
((SELECT id FROM students WHERE email = 'yasmin.zahra@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'yasmin.zahra@email.com')), 1500.00, 'Card', '2026-03-03', '2026-03-03', 'COMPLETED', 'REC-021'),
((SELECT id FROM students WHERE email = 'fahim.belhaj@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'fahim.belhaj@email.com')), 4000.00, 'BANK_TRANSFER', '2026-03-05', '2026-03-05', 'COMPLETED', 'REC-022'),
((SELECT id FROM students WHERE email = 'khadija.rguibi@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'khadija.rguibi@email.com')), 3500.00, 'Card', '2026-03-07', '2026-03-07', 'COMPLETED', 'REC-023'),
((SELECT id FROM students WHERE email = 'saad.hernandez@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'saad.hernandez@email.com')), 1500.00, 'Cash', '2026-03-09', '2026-03-09', 'COMPLETED', 'REC-024'),
((SELECT id FROM students WHERE email = 'brahim.daoudi@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'brahim.daoudi@email.com')), 2500.00, 'BANK_TRANSFER', '2026-03-11', '2026-03-11', 'COMPLETED', 'REC-025'),
((SELECT id FROM students WHERE email = 'amira.benkhaled@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'amira.benkhaled@email.com')), 4000.00, 'Card', '2026-03-13', '2026-03-13', 'COMPLETED', 'REC-026'),
((SELECT id FROM students WHERE email = 'tarik.cherkaoui@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'tarik.cherkaoui@email.com')), 2000.00, 'BANK_TRANSFER', '2026-03-15', '2026-03-15', 'COMPLETED', 'REC-027'),
((SELECT id FROM students WHERE email = 'noura.tazi.2@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'noura.tazi.2@email.com')), 3000.00, 'Card', '2026-03-17', '2026-03-17', 'COMPLETED', 'REC-028'),
((SELECT id FROM students WHERE email = 'imane.benya@email.com'), NULL, 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'imane.benya@email.com')), 1250.00, 'Card', '2026-03-19', '2026-03-19', 'COMPLETED', 'REC-029');

-- =====================================================
-- Add more attendance records (total will be 25+ attendance)
-- =====================================================
INSERT INTO attendance (student_id, group_id, session_date, status, notes, recorded_by) VALUES
((SELECT id FROM students WHERE email = 'lamia.fassi@email.com'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), '2026-02-18', 'PRESENT', 'On time', NULL),
((SELECT id FROM students WHERE email = 'samir.benbouzid@email.com'), (SELECT id FROM groups WHERE name = 'Web Dev Bootcamp'), '2026-02-10', 'PRESENT', NULL, NULL),
((SELECT id FROM students WHERE email = 'nour.elhachimi@email.com'), (SELECT id FROM groups WHERE name = 'Python for Data Science - Cohort 1'), '2026-02-18', 'PRESENT', NULL, NULL),
((SELECT id FROM students WHERE email = 'rachid.daoudi@email.com'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group B'), '2026-02-18', 'PRESENT', 'Late by 10 min', NULL),
((SELECT id FROM students WHERE email = 'imane.benya@email.com'), (SELECT id FROM groups WHERE name = 'Marketing Pro 2026'), '2026-02-22', 'PRESENT', NULL, NULL),
((SELECT id FROM students WHERE email = 'younes.fariq@email.com'), (SELECT id FROM groups WHERE name = 'Accounting Basics - Group A'), '2026-02-16', 'PRESENT', NULL, NULL),
((SELECT id FROM students WHERE email = 'ayoub.mansouri@email.com'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), '2026-02-20', 'PRESENT', NULL, NULL),
((SELECT id FROM students WHERE email = 'salma.tahiri@email.com'), (SELECT id FROM groups WHERE name = 'Web Dev Bootcamp'), '2026-02-21', 'PRESENT', 'Excused absence', NULL),
((SELECT id FROM students WHERE email = 'omar.haddad@email.com'), (SELECT id FROM groups WHERE name = 'Python for Data Science - Cohort 1'), '2026-02-22', 'PRESENT', NULL, NULL),
((SELECT id FROM students WHERE email = 'dina.bouachr@email.com'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group B'), '2026-02-22', 'ABSENT', 'Student request', NULL),
((SELECT id FROM students WHERE email = 'walid.elamrani@email.com'), (SELECT id FROM groups WHERE name = 'Marketing Pro 2026'), '2026-02-24', 'PRESENT', NULL, NULL),
((SELECT id FROM students WHERE email = 'malak.ghrab@email.com'), (SELECT id FROM groups WHERE name = 'Accounting Basics - Group B'), '2026-02-26', 'PRESENT', 'Late by 5 min', NULL),
((SELECT id FROM students WHERE email = 'radouane.lachgar@email.com'), (SELECT id FROM groups WHERE name = 'Web Dev Bootcamp'), '2026-02-28', 'PRESENT', NULL, NULL),
((SELECT id FROM students WHERE email = 'yasmin.zahra@email.com'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), '2026-03-01', 'PRESENT', NULL, NULL),
((SELECT id FROM students WHERE email = 'fahim.belhaj@email.com'), (SELECT id FROM groups WHERE name = 'Python for Data Science - Cohort 1'), '2026-03-03', 'PRESENT', NULL, NULL),
((SELECT id FROM students WHERE email = 'khadija.rguibi@email.com'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group B'), '2026-03-05', 'PRESENT', NULL, NULL),
((SELECT id FROM students WHERE email = 'saad.hernandez@email.com'), (SELECT id FROM groups WHERE name = 'Web Dev Bootcamp'), '2026-03-07', 'PRESENT', NULL, NULL),
((SELECT id FROM students WHERE email = 'brahim.daoudi@email.com'), (SELECT id FROM groups WHERE name = 'Marketing Pro 2026'), '2026-03-09', 'PRESENT', 'Excused', NULL),
((SELECT id FROM students WHERE email = 'amira.benkhaled@email.com'), (SELECT id FROM groups WHERE name = 'Python for Data Science - Cohort 1'), '2026-03-11', 'ABSENT', 'Sick leave', NULL),
((SELECT id FROM students WHERE email = 'tarik.cherkaoui@email.com'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), '2026-03-13', 'PRESENT', NULL, NULL),
((SELECT id FROM students WHERE email = 'noura.tazi.2@email.com'), (SELECT id FROM groups WHERE name = 'Java Beginners - Group B'), '2026-03-15', 'PRESENT', NULL, NULL),
((SELECT id FROM students WHERE email = 'imane.benya@email.com'), (SELECT id FROM groups WHERE name = 'Marketing Pro 2026'), '2026-03-17', 'PRESENT', NULL, NULL),
((SELECT id FROM students WHERE email = 'younes.fariq@email.com'), (SELECT id FROM groups WHERE name = 'Accounting Basics - Group A'), '2026-03-18', 'PRESENT', NULL, NULL),
((SELECT id FROM students WHERE email = 'fahim.belhaj@email.com'), (SELECT id FROM groups WHERE name = 'Python for Data Science - Cohort 1'), '2026-03-19', 'PRESENT', NULL, NULL);

-- =====================================================
-- Add more tasks (total will be 25+ tasks)
-- =====================================================
INSERT INTO tasks (title, description, assigned_to, priority, status, due_date, entity_type, entity_id, created_by) VALUES
('Process enrollment for Yasmin Zahra', 'Student enrolled in Python course, verify documents', NULL, 'HIGH', 'OPEN', '2026-03-20', 'student', (SELECT id FROM students WHERE email = 'yasmin.zahra@email.com'), NULL),
('Update course materials for Web Dev', 'Add new React hooks content', NULL, 'MEDIUM', 'OPEN', '2026-03-18', 'course', (SELECT id FROM courses WHERE title = 'Web Development'), NULL),
('Follow up with lead Mohamed Safi', 'Schedule demo for Java course', NULL, 'HIGH', 'OPEN', '2026-03-15', 'lead', (SELECT id FROM leads WHERE email = 'mohamed.safi@email.com'), NULL),
('Send payment reminder to Fahim Belhaj', 'Student has pending fees', NULL, 'MEDIUM', 'OPEN', '2026-03-16', 'student', (SELECT id FROM students WHERE email = 'fahim.belhaj@email.com'), NULL),
('Prepare attendance report for February', 'Generate monthly attendance summary', NULL, 'LOW', 'OPEN', '2026-03-31', 'group', (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), NULL),
('Schedule conference for Python Week 3', 'Book BigBlueButton session', NULL, 'HIGH', 'OPEN', '2026-03-22', 'course', (SELECT id FROM courses WHERE title = 'Python for Data Science'), NULL),
('Send welcome email to new enrollees', 'Batch welcome 10 new students', NULL, 'MEDIUM', 'OPEN', '2026-03-25', 'student', NULL, NULL),
('Update trainer profiles', 'Add new certifications to profile', NULL, 'LOW', 'OPEN', '2026-04-01', 'trainer', (SELECT id FROM trainers WHERE email = 'miriam.ait-said@test.com'), NULL),
('Process lead referral from Younes Zian', 'New lead referral follow-up', NULL, 'MEDIUM', 'OPEN', '2026-03-18', 'lead', (SELECT id FROM leads WHERE email = 'younes.zian@protonmail.com'), NULL),
('Schedule group session for Web Dev', 'Create conference for Day 10', NULL, 'HIGH', 'OPEN', '2026-03-14', 'group', (SELECT id FROM groups WHERE name = 'Web Dev Bootcamp'), NULL),
('Review salary adjustments', 'Process trainer salary reviews', NULL, 'MEDIUM', 'OPEN', '2026-03-28', 'trainer', NULL, NULL),
('Send payment confirmation to receipts', 'Email all completed payment confirmations', NULL, 'LOW', 'OPEN', '2026-03-20', 'payment', NULL, NULL),
('Update course capacity counts', 'Refresh statistics in database', NULL, 'LOW', 'OPEN', '2026-03-22', 'course', NULL, NULL),
('Generate enrollment report Q1', 'Export enrollment data for Q1', NULL, 'MEDIUM', 'OPEN', '2026-03-30', 'course', (SELECT id FROM courses WHERE title = 'Java Programming'), NULL),
('Send feedback survey to graduates', 'Email completed students', NULL, 'LOW', 'OPEN', '2026-04-15', 'student', NULL, NULL),
('Update notification templates', 'Refresh email content', NULL, 'LOW', 'OPEN', '2026-03-25', 'notification', NULL, NULL),
('Process pending refunds', 'Handle partial refund requests', NULL, 'HIGH', 'OPEN', '2026-03-18', 'payment', NULL, NULL),
('Schedule conference for Marketing Pro', 'Week 4 - Advanced Strategies', NULL, 'HIGH', 'OPEN', '2026-04-05', 'group', (SELECT id FROM groups WHERE name = 'Marketing Pro 2026'), NULL),
('Create course completion certificates', 'Generate certificates for graduates', NULL, 'MEDIUM', 'OPEN', '2026-03-28', 'enrollment', NULL, NULL),
('Update frontend dashboard stats', 'Refresh statistics for admin view', NULL, 'LOW', 'OPEN', '2026-03-20', 'course', NULL, NULL),
('Schedule conference for Java Week 4', 'OOP Advanced Concepts', NULL, 'HIGH', 'OPEN', '2026-03-24', 'group', (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), NULL),
('Send reminder to overdue payments', 'Follow up with unpaid balances', NULL, 'MEDIUM', 'OPEN', '2026-03-19', 'payment', NULL, NULL),
('Update group session recordings', 'Upload new BBB recordings', NULL, 'LOW', 'OPEN', '2026-04-01', 'conference', NULL, NULL),
('Process conference feedback', 'Collect student feedback forms', NULL, 'LOW', 'OPEN', '2026-04-10', 'conference', NULL, NULL),
('Generate trainer performance report', 'Monthly trainer metrics', NULL, 'MEDIUM', 'OPEN', '2026-03-31', 'trainer', NULL, NULL);

-- =====================================================
-- Add more conferences (total will be 25+ conferences)
-- =====================================================
INSERT INTO conferences (title, description, meeting_id, bbb_meeting_url, bbb_attendee_url, bbb_moderator_url, group_id, trainer_id, scheduled_date, duration_minutes, status) VALUES
('Java Programming - Week 4 Session', 'Java Advanced Topics', 'conf-java-week4-001', 'http://bbb.example.com/moderator/java-week4', 'http://bbb.example.com/attendee/java-week4', 'http://bbb.example.com/attendee/java-week4-attend', (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), (SELECT id FROM trainers WHERE email = 'ahmed.benali@test.com'), '2026-03-24 10:00:00', 90, 'SCHEDULED'),
('Java Programming - Week 4 Session - Group B', 'Java Advanced Topics (Evening)', 'conf-java-week4-b-001', 'http://bbb.example.com/moderator/java-week4-b', 'http://bbb.example.com/attendee/java-week4-b', 'http://bbb.example.com/attendee/java-week4-b-attend', (SELECT id FROM groups WHERE name = 'Java Beginners - Group B'), (SELECT id FROM trainers WHERE email = 'ahmed.benali@test.com'), '2026-03-24 18:00:00', 90, 'SCHEDULED'),
('Python Data Science - Week 3', 'Advanced Pandas and Visualization', 'conf-python-week3-001', 'http://bbb.example.com/moderator/python-week3', 'http://bbb.example.com/attendee/python-week3', 'http://bbb.example.com/attendee/python-week3-attend', (SELECT id FROM groups WHERE name = 'Python for Data Science - Cohort 1'), (SELECT id FROM trainers WHERE email = 'fatima.zahra@test.com'), '2026-03-23 09:00:00', 120, 'SCHEDULED'),
('Python Data Science - Week 3 Evening', 'Advanced Pandas and Visualization', 'conf-python-week3-e-001', 'http://bbb.example.com/moderator/python-week3-e', 'http://bbb.example.com/attendee/python-week3-e', 'http://bbb.example.com/attendee/python-week3-e-attend', (SELECT id FROM groups WHERE name = 'Python for Data Science - Cohort 1'), (SELECT id FROM trainers WHERE email = 'fatima.zahra@test.com'), '2026-03-23 14:00:00', 120, 'SCHEDULED'),
('Web Dev Bootcamp - Day 10', 'Advanced React Patterns', 'conf-webdev-day10-001', 'http://bbb.example.com/moderator/webdev-day10', 'http://bbb.example.com/attendee/webdev-day10', 'http://bbb.example.com/attendee/webdev-day10-attend', (SELECT id FROM groups WHERE name = 'Web Dev Bootcamp'), (SELECT id FROM trainers WHERE email = 'omar.khalil@test.com'), '2026-03-12 14:00:00', 180, 'ENDED'),
('Web Dev Bootcamp - Day 9', 'Node.js Backend Development', 'conf-webdev-day9-001', 'http://bbb.example.com/moderator/webdev-day9', 'http://bbb.example.com/attendee/webdev-day9', 'http://bbb.example.com/attendee/webdev-day9-attend', (SELECT id FROM groups WHERE name = 'Web Dev Bootcamp'), (SELECT id FROM trainers WHERE email = 'omar.khalil@test.com'), '2026-03-10 14:00:00', 180, 'ENDED'),
('Marketing Pro 2026 - Workshop 2', 'Digital Advertising Strategies', 'conf-marketing-wk2-001', 'http://bbb.example.com/moderator/marketing-wk2', 'http://bbb.example.com/attendee/marketing-wk2', 'http://bbb.example.com/attendee/marketing-wk2-attend', (SELECT id FROM groups WHERE name = 'Marketing Pro 2026'), (SELECT id FROM trainers WHERE email = 'sara.mezghiche@test.com'), '2026-03-26 14:00:00', 120, 'SCHEDULED'),
('Accounting Fundamentals - Week 4', 'Financial Statements', 'conf-accounting-wk4-001', 'http://bbb.example.com/moderator/accounting-wk4', 'http://bbb.example.com/attendee/accounting-wk4', 'http://bbb.example.com/attendee/accounting-wk4-attend', (SELECT id FROM groups WHERE name = 'Accounting Basics - Group A'), (SELECT id FROM trainers WHERE email = 'youssef.bennajma@test.com'), '2026-03-18 10:00:00', 90, 'SCHEDULED'),
('Cloud Computing - Week 2', 'AWS EC2 and S3', 'conf-cloud-wk2-001', 'http://bbb.example.com/moderator/cloud-wk2', 'http://bbb.example.com/attendee/cloud-wk2', 'http://bbb.example.com/attendee/cloud-wk2-attend', (SELECT id FROM groups WHERE name = 'Cloud Computing - Cohort 1'), (SELECT id FROM trainers WHERE email = 'oum.wafaa@test.com'), '2026-03-25 10:00:00', 90, 'SCHEDULED'),
('Java Programming - Week 2 Advanced', 'Java OOP Advanced', 'conf-java-adv-wk2-001', 'http://bbb.example.com/moderator/java-adv-wk2', 'http://bbb.example.com/attendee/java-adv-wk2', 'http://bbb.example.com/attendee/java-adv-wk2-attend', (SELECT id FROM groups WHERE name = 'Java Beginners - Group B'), (SELECT id FROM trainers WHERE email = 'ahmed.benali@test.com'), '2026-03-26 18:00:00', 90, 'SCHEDULED'),
('Python for Data Science - Week 1 Review', 'Week 1 Review and Q&A', 'conf-python-review-001', 'http://bbb.example.com/moderator/python-review', 'http://bbb.example.com/attendee/python-review', 'http://bbb.example.com/attendee/python-review-attend', (SELECT id FROM groups WHERE name = 'Python for Data Science - Cohort 1'), (SELECT id FROM trainers WHERE email = 'fatima.zahra@test.com'), '2026-03-17 09:00:00', 60, 'SCHEDULED'),
('Digital Marketing - Week 3', 'SEO and Content Strategy', 'conf-marketing-wk3-001', 'http://bbb.example.com/moderator/marketing-wk3', 'http://bbb.example.com/attendee/marketing-wk3', 'http://bbb.example.com/attendee/marketing-wk3-attend', (SELECT id FROM groups WHERE name = 'Marketing Pro 2026'), (SELECT id FROM trainers WHERE email = 'sara.mezghiche@test.com'), '2026-03-21 14:00:00', 90, 'SCHEDULED'),
('Web Development - Week 4', 'CSS Grid and Flexbox Deep Dive', 'conf-webdev-wk4-001', 'http://bbb.example.com/moderator/webdev-wk4', 'http://bbb.example.com/attendee/webdev-wk4', 'http://bbb.example.com/attendee/webdev-wk4-attend', (SELECT id FROM groups WHERE name = 'Web Dev Bootcamp'), (SELECT id FROM trainers WHERE email = 'omar.khalil@test.com'), '2026-03-16 14:00:00', 90, 'SCHEDULED'),
('Java Programming - Week 3 Review', 'Week 3 Review and Q&A', 'conf-java-review-001', 'http://bbb.example.com/moderator/java-review', 'http://bbb.example.com/attendee/java-review', 'http://bbb.example.com/attendee/java-review-attend', (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), (SELECT id FROM trainers WHERE email = 'ahmed.benali@test.com'), '2026-03-17 10:00:00', 60, 'SCHEDULED'),
('Marketing Pro 2026 - Analytics', 'Google Analytics Workshop', 'conf-marketing-analytics-001', 'http://bbb.example.com/moderator/marketing-analytics', 'http://bbb.example.com/attendee/marketing-analytics', 'http://bbb.example.com/attendee/marketing-analytics-attend', (SELECT id FROM groups WHERE name = 'Marketing Pro 2026'), (SELECT id FROM trainers WHERE email = 'sara.mezghiche@test.com'), '2026-03-27 14:00:00', 90, 'SCHEDULED'),
('Project Management - Intro Session', 'Agile Fundamentals', 'conf-pm-intro-001', 'http://bbb.example.com/moderator/pm-intro', 'http://bbb.example.com/attendee/pm-intro', 'http://bbb.example.com/attendee/pm-intro-attend', (SELECT id FROM groups WHERE name = 'Project Management - Group A'), (SELECT id FROM trainers WHERE email = 'redouane.amghar@test.com'), '2026-03-19 10:00:00', 60, 'SCHEDULED'),
('UX/UI Design - Workshop 1', 'Figma Design Principles', 'conf-ux-wk1-001', 'http://bbb.example.com/moderator/ux-wk1', 'http://bbb.example.com/attendee/ux-wk1', 'http://bbb.example.com/attendee/ux-wk1-attend', (SELECT id FROM groups WHERE name = 'UX/UI Design - Cohort 1'), (SELECT id FROM trainers WHERE email = 'miriam.ait-said@test.com'), '2026-03-20 14:00:00', 120, 'SCHEDULED'),
('Machine Learning - Python Week 1', 'Introduction to ML', 'conf-ml-wk1-001', 'http://bbb.example.com/moderator/ml-wk1', 'http://bbb.example.com/attendee/ml-wk1', 'http://bbb.example.com/attendee/ml-wk1-attend', (SELECT id FROM groups WHERE name = 'ML with Python - Cohort 1'), (SELECT id FROM trainers WHERE email = 'fatima.zahra@test.com'), '2026-03-01 09:00:00', 120, 'SCHEDULED'),
('Cybersecurity - Threat Analysis', 'Modern security threats', 'conf-cyber-wk2-001', 'http://bbb.example.com/moderator/cyber-wk2', 'http://bbb.example.com/attendee/cyber-wk2', 'http://bbb.example.com/attendee/cyber-wk2-attend', (SELECT id FROM groups WHERE name = 'Cybersecurity - Group A'), (SELECT id FROM trainers WHERE email = 'soufiane.ramdani@test.com'), '2026-03-15 10:00:00', 90, 'SCHEDULED'),
('DevOps - CI/CD Pipeline', 'Building automated pipelines', 'conf-devops-wk3-001', 'http://bbb.example.com/moderator/devops-wk3', 'http://bbb.example.com/attendee/devops-wk3', 'http://bbb.example.com/attendee/devops-wk3-attend', (SELECT id FROM groups WHERE name = 'DevOps Masterclass - Group A'), (SELECT id FROM trainers WHERE email = 'karim.essadki@test.com'), '2026-03-22 14:00:00', 120, 'SCHEDULED'),
('Machine Learning - Python Week 2', 'Supervised Learning', 'conf-ml-wk2-001', 'http://bbb.example.com/moderator/ml-wk2', 'http://bbb.example.com/attendee/ml-wk2', 'http://bbb.example.com/attendee/ml-wk2-attend', (SELECT id FROM groups WHERE name = 'ML with Python - Cohort 1'), (SELECT id FROM trainers WHERE email = 'fatima.zahra@test.com'), '2026-03-02 09:00:00', 120, 'SCHEDULED'),
('Cybersecurity - Threat Analysis 2', 'Network defense', 'conf-cyber-wk2-002', 'http://bbb.example.com/moderator/cyber-wk2-2', 'http://bbb.example.com/attendee/cyber-wk2-2', 'http://bbb.example.com/attendee/cyber-wk2-2-attend', (SELECT id FROM groups WHERE name = 'Cybersecurity - Group A'), (SELECT id FROM trainers WHERE email = 'soufiane.ramdani@test.com'), '2026-03-16 10:00:00', 90, 'SCHEDULED'),
('UX/UI Design - Workshop 2', 'Design Systems', 'conf-ux-wk2-001', 'http://bbb.example.com/moderator/ux-wk2', 'http://bbb.example.com/attendee/ux-wk2', 'http://bbb.example.com/attendee/ux-wk2-attend', (SELECT id FROM groups WHERE name = 'UX/UI Design - Cohort 1'), (SELECT id FROM trainers WHERE email = 'miriam.ait-said@test.com'), '2026-03-21 14:00:00', 120, 'SCHEDULED'),
('Financial Accounting - Week 4', 'Corporate Finance', 'conf-fin-wk4-001', 'http://bbb.example.com/moderator/fin-wk4', 'http://bbb.example.com/attendee/fin-wk4', 'http://bbb.example.com/attendee/fin-wk4-attend', (SELECT id FROM groups WHERE name = 'Accounting Basics - Group A'), (SELECT id FROM trainers WHERE email = 'youssef.bennajma@test.com'), '2026-03-19 10:00:00', 90, 'SCHEDULED'),
('Cloud Computing - Week 3', 'AWS Lambda and Serverless', 'conf-cloud-wk3-001', 'http://bbb.example.com/moderator/cloud-wk3', 'http://bbb.example.com/attendee/cloud-wk3', 'http://bbb.example.com/attendee/cloud-wk3-attend', (SELECT id FROM groups WHERE name = 'Cloud Computing - Cohort 1'), (SELECT id FROM trainers WHERE email = 'oum.wafaa@test.com'), '2026-03-26 10:00:00', 90, 'SCHEDULED'),
('SEO & Content Marketing - Week 2', 'Content Strategy', 'conf-seo-wk2-001', 'http://bbb.example.com/moderator/seo-wk2', 'http://bbb.example.com/attendee/seo-wk2', 'http://bbb.example.com/attendee/seo-wk2-attend', (SELECT id FROM groups WHERE name = 'SEO & Content Marketing - Group A'), (SELECT id FROM trainers WHERE email = 'hicham.fassi@test.com'), '2026-03-20 14:00:00', 90, 'SCHEDULED'),
('Data Visualization - Week 1', 'Tableau Fundamentals', 'conf-dv-wk1-001', 'http://bbb.example.com/moderator/dv-wk1', 'http://bbb.example.com/attendee/dv-wk1', 'http://bbb.example.com/attendee/dv-wk1-attend', (SELECT id FROM groups WHERE name = 'Data Visualization - Cohort 1'), (SELECT id FROM trainers WHERE email = 'leila.ghassemi@test.com'), '2026-03-18 09:00:00', 90, 'SCHEDULED');

-- =====================================================
-- Add users for trainers and students (needed for notifications FK)
-- =====================================================
-- Password hash for "student123" / "trainer123" / "admin123"
-- bcrypt: $2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i

-- Admin user (if not exists)
INSERT INTO users (username, email, password, first_name, last_name, phone, role_id, is_active) VALUES
('admin', 'admin@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Admin', 'User', '+212 6 0000 0000', 1, TRUE)
ON CONFLICT (email) DO NOTHING;

-- Trainer users
INSERT INTO users (username, email, password, first_name, last_name, phone, role_id, is_active) VALUES
('ahmed.benali', 'ahmed.benali@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Ahmed', 'Benali', '+212 6 1234 5678', 4, TRUE),
('fatima.zahra', 'fatima.zahra@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Fatima', 'Zahra', '+212 6 2345 6789', 4, TRUE),
('omar.khalil', 'omar.khalil@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Omar', 'Khalil', '+212 6 3456 7890', 4, TRUE),
('sara.mezghiche', 'sara.mezghiche@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Sara', 'Mezghiche', '+212 6 4567 8901', 4, TRUE),
('youssef.bennajma', 'youssef.bennajma@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Youssef', 'Bennajma', '+212 6 5678 9012', 4, TRUE),
('miriam.ait-said', 'miriam.ait-said@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Miriam', 'Ait Said', '+212 6 1111 8888', 4, TRUE),
('yamina.tazi', 'yamina.tazi@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Yamina', 'Tazi', '+212 6 2222 9999', 4, TRUE),
('oum.wafaa', 'oum.wafaa@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Oum', 'Wafaa', '+212 6 3333 1111', 4, TRUE),
('soufiane.ramdani', 'soufiane.ramdani@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Soufiane', 'Ramdani', '+212 6 4444 2222', 4, TRUE),
('leila.ghassemi', 'leila.ghassemi@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Leila', 'Ghassemi', '+212 6 5555 3333', 4, TRUE),
('karim.essadki', 'karim.essadki@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Karim', 'Essadki', '+212 6 6666 4444', 4, TRUE),
('noura.berrada', 'noura.berrada@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Noura', 'Berrada', '+212 6 7777 5555', 4, TRUE),
('redouane.amghar', 'redouane.amghar@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Redouane', 'Amghar', '+212 6 8888 6666', 4, TRUE),
('chaimaa.alaoui', 'chaimaa.alaoui@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Chaimaa', 'El Alaoui', '+212 6 9999 7777', 4, TRUE),
('hicham.fassi', 'hicham.fassi@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Hicham', 'Fassi', '+212 6 1010 8888', 4, TRUE),
('abdelilah.refaat', 'abdelilah.refaat@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Abdelilah', 'Refaat', '+212 6 1111 9999', 4, TRUE),
('samira.hernandez', 'samira.hernandez@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Samira', 'Hernandez', '+212 6 2222 1111', 4, TRUE),
('walid.bennani', 'walid.bennani@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Walid', 'Bennani', '+212 6 1111 2222', 4, TRUE),
('nour.elamrani', 'nour.elamrani@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Nour', 'El Amrani', '+212 6 3333 4444', 4, TRUE),
('yamina.refaat', 'yamina.refaat@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Yamina', 'Refaat', '+212 6 5555 6666', 4, TRUE),
('hassan.ghassemi', 'hassan.ghassemi@test.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Hassan', 'Ghassemi', '+212 6 7777 8888', 4, TRUE)
ON CONFLICT (email) DO NOTHING;

-- Additional student users (V7 has 8, adding more for notifications)
INSERT INTO users (username, email, password, first_name, last_name, phone, role_id, is_active) VALUES
('imane.benya', 'imane.benya@email.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Imane', 'Benya', '+212600000009', 6, TRUE),
('younes.fariq', 'younes.fariq@email.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Younes', 'Fariq', '+212600000010', 6, TRUE),
('ayoub.mansouri', 'ayoub.mansouri@email.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Ayoub', 'Mansouri', '+212600000011', 6, TRUE),
('salma.tahiri', 'salma.tahiri@email.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Salma', 'Tahiri', '+212600000012', 6, TRUE),
('omar.haddad', 'omar.haddad@email.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Omar', 'Haddad', '+212600000013', 6, TRUE),
('dina.bouachr', 'dina.bouachr@email.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Dina', 'Bouachr', '+212600000014', 6, TRUE),
('walid.elamrani', 'walid.elamrani@email.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Walid', 'El Amrani', '+212600000015', 6, TRUE),
('malak.ghrab', 'malak.ghrab@email.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Malak', 'Ghrab', '+212600000016', 6, TRUE),
('radouane.lachgar', 'radouane.lachgar@email.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Radouane', 'Lachgar', '+212600000017', 6, TRUE),
('yasmin.zahra', 'yasmin.zahra@email.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Yasmin', 'Zahra', '+212600000018', 6, TRUE),
('fahim.belhaj', 'fahim.belhaj@email.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Fahim', 'Belhaj', '+212600000019', 6, TRUE),
('khadija.rguibi', 'khadija.rguibi@email.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Khadija', 'Rguibi', '+212600000020', 6, TRUE),
('saad.hernandez', 'saad.hernandez@email.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Saad', 'Hernandez', '+212600000021', 6, TRUE),
('noura.tazi', 'noura.tazi.2@email.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Noura', 'Tazi', '+212600000022', 6, TRUE),
('brahim.daoudi', 'brahim.daoudi@email.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Brahim', 'Daoudi', '+212600000023', 6, TRUE),
('amira.benkhaled', 'amira.benkhaled@email.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Amira', 'Benkhaled', '+212600000024', 6, TRUE),
('youssef.bennajma2', 'youssef.bennajma.2@email.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Youssef', 'Bennajma', '+212600000025', 6, TRUE),
('lina.elmalki', 'lina.elmalki@email.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Lina', 'El Malki', '+212600000026', 6, TRUE),
('tarik.cherkaoui', 'tarik.cherkaoui@email.com', '$2b$10$Al/Ns1y8fOZal1Khmcbqc..dfIYEAk6/023zBIO0MmnTJxkLSZx1i', 'Tarik', 'Cherkaoui', '+212600000027', 6, TRUE)
ON CONFLICT (email) DO NOTHING;

-- =====================================================
-- Add more notifications (total will be 35+ notifications)
-- All user_id references now point to existing users
-- =====================================================
INSERT INTO notifications (user_id, type, title, message, related_entity_type, related_entity_id, is_read, created_at) VALUES
((SELECT id FROM users WHERE email = 'admin@test.com'), 'ENROLLMENT', 'New Enrollment Alert', 'Student Yasmin Zahra enrolled in Python course', 'student', (SELECT id FROM students WHERE email = 'yasmin.zahra@email.com'), false, '2026-03-20 10:00:00'),
((SELECT id FROM users WHERE email = 'admin@test.com'), 'PAYMENT', 'Payment Received', 'REC-015 completed for Salma Tahiri', 'student', (SELECT id FROM students WHERE email = 'salma.tahiri@email.com'), false, '2026-02-20 14:30:00'),
((SELECT id FROM users WHERE email = 'ahmed.benali@test.com'), 'ATTENDANCE', 'Attendance Alert', '3 students marked absent today', 'group', (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), true, '2026-03-18 09:00:00'),
((SELECT id FROM users WHERE email = 'fatima.zahra@test.com'), 'EVENT', 'Conference Scheduled', 'New session: Python Week 3', 'course', (SELECT id FROM courses WHERE title = 'Python for Data Science'), true, '2026-03-15 08:00:00'),
((SELECT id FROM users WHERE email = 'admin@test.com'), 'REMINDER', 'Task Due Soon', 'Welcome emails due today', 'task', NULL, false, '2026-03-25 00:00:00'),
((SELECT id FROM users WHERE email = 'admin@test.com'), 'LEAD_UPDATE', 'Lead Status Update', 'Lead Mohamed Safi changed to CONTACTED', 'lead', (SELECT id FROM leads WHERE email = 'mohamed.safi@email.com'), true, '2026-03-18 11:00:00'),
((SELECT id FROM users WHERE email = 'admin@test.com'), 'COURSE_UPDATE', 'Course Capacity Alert', 'Java Programming 80% full', 'course', (SELECT id FROM courses WHERE title = 'Java Programming'), true, '2026-03-19 09:00:00'),
((SELECT id FROM users WHERE email = 'admin@test.com'), 'ENROLLMENT', 'Enrollment Completed', 'Yasmin Zahra fully paid', 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'yasmin.zahra@email.com')), true, '2026-03-20 16:00:00'),
((SELECT id FROM users WHERE email = 'admin@test.com'), 'REMINDER', 'Payment Reminder', 'Overdue balance: Fahim Belhaj', 'student', (SELECT id FROM students WHERE email = 'fahim.belhaj@email.com'), false, '2026-03-18 08:00:00'),
((SELECT id FROM users WHERE email = 'yasmin.zahra@email.com'), 'SYSTEM', 'New Student Registration', 'Welcome to training center system!', 'student', (SELECT id FROM students WHERE email = 'tarik.cherkaoui@email.com'), true, '2026-03-15 09:00:00'),
((SELECT id FROM users WHERE email = 'yasmin.zahra@email.com'), 'EVENT', 'Conference Ended', 'Session recorded and available', 'conference', (SELECT id FROM conferences WHERE title = 'Web Dev Bootcamp - Day 9'), true, '2026-03-10 18:00:00'),
((SELECT id FROM users WHERE email = 'yasmin.zahra@email.com'), 'COURSE_UPDATE', 'Group Session Ready', 'New materials uploaded', 'group', (SELECT id FROM groups WHERE name = 'Python for Data Science - Cohort 1'), true, '2026-03-22 10:00:00'),
((SELECT id FROM users WHERE email = 'admin@test.com'), 'COURSE_UPDATE', 'Trainer Assignment', 'New trainer: Miriam Ait Said for UX Design', 'trainer', (SELECT id FROM trainers WHERE email = 'miriam.ait-said@test.com'), true, '2026-03-10 14:00:00'),
((SELECT id FROM users WHERE email = 'admin@test.com'), 'SYSTEM', 'System Maintenance', 'Scheduled downtime: 2 hours tomorrow', NULL, NULL, true, '2026-03-26 00:00:00'),
((SELECT id FROM users WHERE email = 'yasmin.zahra@email.com'), 'SYSTEM', 'New Feature Available', 'Student dashboard updated', NULL, NULL, true, '2026-03-20 12:00:00'),
((SELECT id FROM users WHERE email = 'admin@test.com'), 'REPORT', 'Quarterly Report Ready', 'Q1 enrollment statistics available', 'course', NULL, true, '2026-03-31 08:00:00'),
((SELECT id FROM users WHERE email = 'yasmin.zahra@email.com'), 'REMINDER', 'Feedback Request', 'Rate your Java course experience', 'student', (SELECT id FROM students WHERE email = 'samir.benbouzid@email.com'), false, '2026-03-25 10:00:00'),
((SELECT id FROM users WHERE email = 'yasmin.zahra@email.com'), 'DOCUMENT', 'Certificate Available', 'Download your course completion', 'enrollment', NULL, false, '2026-03-28 09:00:00'),
((SELECT id FROM users WHERE email = 'yasmin.zahra@email.com'), 'GROUP_UPDATE', 'Group Changes', 'Marketing Pro schedule updated', 'group', (SELECT id FROM groups WHERE name = 'Marketing Pro 2026'), true, '2026-03-22 08:00:00'),
((SELECT id FROM users WHERE email = 'yasmin.zahra@email.com'), 'SYSTEM', 'Security Notice', 'Password reset required', 'student', (SELECT id FROM students WHERE email = 'khadija.rguibi@email.com'), false, '2026-03-19 08:00:00'),
((SELECT id FROM users WHERE email = 'sara.mezghiche@test.com'), 'COURSE_UPDATE', 'New Course Available', 'Machine Learning with Python now open', 'course', (SELECT id FROM courses WHERE title = 'Machine Learning with Python'), true, '2026-03-01 00:00:00'),
((SELECT id FROM users WHERE email = 'ahmed.benali@test.com'), 'REMINDER', 'Trainer Feedback', 'Rate your instructor experience', 'trainer', (SELECT id FROM trainers WHERE email = 'ahmed.benali@test.com'), false, '2026-03-30 10:00:00'),
((SELECT id FROM users WHERE email = 'admin@test.com'), 'REMINDER', 'Payment Plan Due', 'Installment due next week', 'enrollment', (SELECT id FROM enrollments WHERE student_id = (SELECT id FROM students WHERE email = 'samir.benbouzid@email.com')), false, '2026-03-26 08:00:00'),
((SELECT id FROM users WHERE email = 'admin@test.com'), 'EVENT', 'Session Recording Available', 'Watch Java Week 3 session', 'conference', (SELECT id FROM conferences WHERE title = 'Java Programming - Week 3 Session'), true, '2026-01-23 10:00:00'),
((SELECT id FROM users WHERE email = 'admin@test.com'), 'SYSTEM', 'Account Alert', 'Review your student profile', 'student', (SELECT id FROM students WHERE email = 'brahim.daoudi@email.com'), false, '2026-03-29 08:00:00'),
((SELECT id FROM users WHERE email = 'youssef.bennajma@test.com'), 'REMINDER', 'Course Reminder', 'Enrollments closing soon', 'course', (SELECT id FROM courses WHERE title = 'Financial Accounting'), false, '2026-03-31 08:00:00'),
((SELECT id FROM users WHERE email = 'fatima.zahra@test.com'), 'EVENT', 'Live Session Started', 'Java Week 4 in progress', 'conference', (SELECT id FROM conferences WHERE title = 'Java Programming - Week 4 Session'), false, '2026-03-24 10:15:00'),
((SELECT id FROM users WHERE email = 'admin@test.com'), 'SYSTEM', 'New Feature: Bulk Operations', 'Try advanced filters now', NULL, NULL, false, '2026-03-28 09:00:00'),
((SELECT id FROM users WHERE email = 'sara.mezghiche@test.com'), 'COURSE_UPDATE', 'Capacity Alert', 'Cloud Computing 90% full', 'course', (SELECT id FROM courses WHERE title = 'Cloud Computing Fundamentals'), true, '2026-03-25 11:00:00'),
((SELECT id FROM users WHERE email = 'yasmin.zahra@email.com'), 'REMINDER', 'Assignment Due', 'Weekly report submission', 'student', (SELECT id FROM students WHERE email = 'yasmin.zahra@email.com'), false, '2026-03-27 23:59:00'),
((SELECT id FROM users WHERE email = 'ahmed.benali@test.com'), 'SYSTEM', 'Performance Update', 'Student dashboard optimized', 'student', NULL, true, '2026-03-30 14:00:00'),
((SELECT id FROM users WHERE email = 'admin@test.com'), 'REPORT', 'Attendance Summary', 'Weekly attendance report ready', 'group', (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), true, '2026-03-21 16:00:00'),
((SELECT id FROM users WHERE email = 'miriam.ait-said@test.com'), 'REMINDER', 'Group Workshop', 'UX session materials ready', 'conference', (SELECT id FROM conferences WHERE title = 'UX/UI Design - Workshop 1'), false, '2026-03-20 09:00:00'),
((SELECT id FROM users WHERE email = 'admin@test.com'), 'SYSTEM', 'Maintenance Complete', 'Platform updated successfully', NULL, NULL, true, '2026-03-29 06:00:00'),
((SELECT id FROM users WHERE email = 'admin@test.com'), 'ENROLLMENT', 'New Enrollment: Fahim Belhaj', 'Student enrolled in Python course', 'student', (SELECT id FROM students WHERE email = 'fahim.belhaj@email.com'), false, '2026-03-20 08:00:00'),
((SELECT id FROM users WHERE email = 'admin@test.com'), 'PAYMENT', 'Payment: 3000 MAD received', 'REC-030 processed for Yasmin Zahra', 'student', (SELECT id FROM students WHERE email = 'yasmin.zahra@email.com'), true, '2026-03-21 14:00:00'),
((SELECT id FROM users WHERE email = 'fatima.zahra@test.com'), 'EVENT', 'Live Session Started', 'Java Week 4 in progress', 'conference', (SELECT id FROM conferences WHERE title = 'Java Programming - Week 4 Session'), false, '2026-03-24 10:15:00'),
((SELECT id FROM users WHERE email = 'fatima.zahra@test.com'), 'COURSE_UPDATE', 'Course Materials Updated', 'Python course materials refreshed', 'course', (SELECT id FROM courses WHERE title = 'Python for Data Science'), true, '2026-03-22 11:00:00'),
((SELECT id FROM users WHERE email = 'admin@test.com'), 'SYSTEM', 'Security Alert', 'Unauthorized login attempt detected', 'student', (SELECT id FROM students WHERE email = 'khadija.rguibi@email.com'), false, '2026-03-20 03:00:00'),
((SELECT id FROM users WHERE email = 'youssef.bennajma@test.com'), 'REMINDER', 'Fee Payment Due', 'Student payment overdue: Dina Bouachr', 'student', (SELECT id FROM students WHERE email = 'dina.bouachr@email.com'), false, '2026-03-22 08:00:00'),
((SELECT id FROM users WHERE email = 'admin@test.com'), 'REPORT', 'Weekly Group Report', 'Java Beginners Group A stats', 'group', (SELECT id FROM groups WHERE name = 'Java Beginners - Group A'), true, '2026-03-22 16:00:00');

-- =====================================================
-- Update all counts
-- =====================================================
UPDATE courses SET current_enrollment = (SELECT COUNT(*) FROM enrollments WHERE course_id = courses.id AND status = 'ACTIVE');
UPDATE groups SET current_students = (SELECT COUNT(*) FROM enrollments WHERE group_id = groups.id AND status = 'ACTIVE');