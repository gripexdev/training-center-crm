package com.trainingcenter.service;

import com.trainingcenter.entity.*;
import com.trainingcenter.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.stream.Stream;

@Configuration
public class DataLoader {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final TrainerRepository trainerRepository;
    private final StudentRepository studentRepository;
    private final LeadRepository leadRepository;
    private final CourseRepository courseRepository;
    private final GroupRepository groupRepository;
    private final EnrollmentRepository enrollmentRepository;
    private final PaymentRepository paymentRepository;
    private final AttendanceRepository attendanceRepository;
    private final TaskRepository taskRepository;
    private final NotificationRepository notificationRepository;
    private final PasswordEncoder passwordEncoder;

    @Autowired
    public DataLoader(RoleRepository roleRepository,
                      UserRepository userRepository,
                      TrainerRepository trainerRepository,
                      StudentRepository studentRepository,
                      LeadRepository leadRepository,
                      CourseRepository courseRepository,
                      GroupRepository groupRepository,
                      EnrollmentRepository enrollmentRepository,
                      PaymentRepository paymentRepository,
                      AttendanceRepository attendanceRepository,
                      TaskRepository taskRepository,
                      NotificationRepository notificationRepository,
                      PasswordEncoder passwordEncoder) {
        this.roleRepository = roleRepository;
        this.userRepository = userRepository;
        this.trainerRepository = trainerRepository;
        this.studentRepository = studentRepository;
        this.leadRepository = leadRepository;
        this.courseRepository = courseRepository;
        this.groupRepository = groupRepository;
        this.enrollmentRepository = enrollmentRepository;
        this.paymentRepository = paymentRepository;
        this.attendanceRepository = attendanceRepository;
        this.taskRepository = taskRepository;
        this.notificationRepository = notificationRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Bean
    CommandLineRunner loadData() {
        return args -> {
            // Seed roles if they don't exist
            Stream.of("ADMIN", "MANAGER", "RECEPTIONIST", "TRAINER", "ACCOUNTANT", "STUDENT")
                    .forEach(roleName -> {
                        if (roleRepository.findByName(roleName).isEmpty()) {
                            Role role = new Role();
                            role.setName(roleName);
                            role.setDescription(roleName + " role");
                            roleRepository.save(role);
                        }
                    });

            // Seed admin user if not exists - ensure admin@training.local exists with correct credentials
            // Find by email to ensure we update any existing admin user
            User adminUser = userRepository.findByEmail("admin@training.local").orElse(null);
            Role adminRole = roleRepository.findByName("ADMIN").orElseThrow();
            if (adminUser == null) {
                adminUser = new User();
                adminUser.setUsername("admin");
            }
            adminUser.setEmail("admin@training.local");
            adminUser.setPassword(passwordEncoder.encode("Admin123"));
            adminUser.setFirstName("Admin");
            adminUser.setLastName("User");
            adminUser.setPhone("+212600000000");
            adminUser.setRoleId(adminRole.getId());
            adminUser.setActive(true);
            userRepository.save(adminUser);

            // Seed trainer user if not exists - ensure trainer@training.local exists with correct credentials
            // Find by email to ensure we update any existing trainer user
            User trainerUser = userRepository.findByEmail("trainer@training.local").orElse(null);
            Role trainerRole = roleRepository.findByName("TRAINER").orElseThrow();
            if (trainerUser == null) {
                trainerUser = new User();
                trainerUser.setUsername("trainer");
            }
            trainerUser.setEmail("trainer@training.local");
            trainerUser.setPassword(passwordEncoder.encode("Trainer123"));
            trainerUser.setFirstName("Trainer");
            trainerUser.setLastName("User");
            trainerUser.setPhone("+212600000001");
            trainerUser.setRoleId(trainerRole.getId());
            trainerUser.setActive(true);
            userRepository.save(trainerUser);

            // Seed student user if not exists - ensure student@training.local exists with correct credentials
            User studentUser = userRepository.findByEmail("student@training.local").orElse(null);
            Role studentRole = roleRepository.findByName("STUDENT").orElseThrow();
            if (studentUser == null) {
                studentUser = new User();
                studentUser.setUsername("student");
            }
            studentUser.setEmail("student@training.local");
            studentUser.setPassword(passwordEncoder.encode("Student123"));
            studentUser.setFirstName("Student");
            studentUser.setLastName("User");
            studentUser.setPhone("+212600000002");
            studentUser.setRoleId(studentRole.getId());
            studentUser.setActive(true);
            userRepository.save(studentUser);

            // Create Student entity for the user so frontend can fetch enrolled courses
            if (studentRepository.findByEmail("student@training.local").isEmpty()) {
                Student studentEntity = new Student();
                studentEntity.setFirstName("Student");
                studentEntity.setLastName("User");
                studentEntity.setEmail("student@training.local");
                studentEntity.setPhone("+212600000002");
                studentEntity.setAddress("123 Student Street");
                studentEntity.setCity("Casablanca");
                studentEntity.setPostalCode("20000");
                studentEntity.setCountry("Maroc");
                studentEntity.setDateOfBirth(LocalDate.of(1995, 6, 15));
                studentEntity.setGender("Male");
                studentEntity.setLevel("BEGINNER");
                studentEntity.setStatus(StudentStatus.ACTIVE);
                studentRepository.save(studentEntity);
            }

            // Create Trainer entity for the user so frontend can fetch courses via /api/trainers/by-email
            Trainer trainerEntity = trainerRepository.findByEmail("trainer@training.local").orElseGet(() -> {
                Trainer t = new Trainer();
                t.setFirstName("Trainer");
                t.setLastName("User");
                t.setEmail("trainer@training.local");
                t.setPhone("+212600000001");
                t.setSpecialization("General Training");
                t.setBio("Primary trainer account for course management");
                t.setHireDate(LocalDate.now());
                t.setStatus(TrainerStatus.ACTIVE);
                t.setSalaryMad(new BigDecimal("35000.00"));
                return t;
            });
            Trainer savedTrainer = trainerRepository.save(trainerEntity);

            // Ensure trainer has at least one course assigned
            boolean trainerHasCourse = courseRepository.existsByTrainerId(savedTrainer.getId());
            if (!trainerHasCourse) {
                Course course1 = new Course();
                course1.setTitle("Java Full Stack Development");
                course1.setDescription("Complete Java full stack training covering Spring Boot, REST API, and React");
                course1.setCategory("Programming");
                course1.setLevel("BEGINNER");
                course1.setDurationWeeks(12);
                course1.setDurationHours(120);
                course1.setPriceMad(new BigDecimal("35000.00"));
                course1.setCapacity(20);
                course1.setTrainerId(savedTrainer.getId());
                course1.setStatus(CourseStatus.ACTIVE);
                courseRepository.save(course1);
            }

            // Seed sample trainers if not exist
            if (trainerRepository.count() == 0) {
                Trainer trainer1 = new Trainer();
                trainer1.setFirstName("Mohamed");
                trainer1.setLastName("Alami");
                trainer1.setEmail("mohamed.alami@trainingcenter.ma");
                trainer1.setPhone("+212600000001");
                trainer1.setSpecialization("Java Development");
                trainer1.setBio("Experienced Java trainer with 5 years experience");
                trainer1.setHireDate(LocalDate.of(2023, 1, 15));
                trainer1.setStatus(TrainerStatus.ACTIVE);
                trainer1.setSalaryMad(new BigDecimal("45000.00"));
                Trainer savedTrainer1 = trainerRepository.save(trainer1);

                Trainer trainer2 = new Trainer();
                trainer2.setFirstName("Fatima");
                trainer2.setLastName("Zahra");
                trainer2.setEmail("fatima.zahra@trainingcenter.ma");
                trainer2.setPhone("+212600000002");
                trainer2.setSpecialization("Frontend Development");
                trainer2.setBio("Specialist in React and modern frontend technologies");
                trainer2.setHireDate(LocalDate.of(2023, 2, 20));
                trainer2.setStatus(TrainerStatus.ACTIVE);
                trainer2.setSalaryMad(new BigDecimal("42000.00"));
                Trainer savedTrainer2 = trainerRepository.save(trainer2);

                // Seed sample courses
                Course course1 = new Course();
                course1.setTitle("Java Full Stack Development");
                course1.setDescription("Complete Java full stack training covering Spring Boot, REST API, and React");
                course1.setCategory("Programming");
                course1.setLevel("BEGINNER");
                course1.setDurationWeeks(12);
                course1.setDurationHours(120);
                course1.setPriceMad(new BigDecimal("35000.00"));
                course1.setCapacity(20);
                course1.setTrainerId(savedTrainer1.getId());
                course1.setStatus(CourseStatus.ACTIVE);
                courseRepository.save(course1);

                Course course2 = new Course();
                course2.setTitle("Python for Data Science");
                course2.setDescription("Learn Python for data analysis, machine learning and AI");
                course2.setCategory("Data Science");
                course2.setLevel("INTERMEDIATE");
                course2.setDurationWeeks(10);
                course2.setDurationHours(90);
                course2.setPriceMad(new BigDecimal("28000.00"));
                course2.setCapacity(15);
                course2.setTrainerId(savedTrainer1.getId());
                course2.setStatus(CourseStatus.ACTIVE);
                courseRepository.save(course2);

                Course course3 = new Course();
                course3.setTitle("Web Development Bootcamp");
                course3.setDescription("Complete web development from HTML to deployment");
                course3.setCategory("Web");
                course3.setLevel("BEGINNER");
                course3.setDurationWeeks(8);
                course3.setDurationHours(80);
                course3.setPriceMad(new BigDecimal("20000.00"));
                course3.setCapacity(25);
                course3.setTrainerId(savedTrainer2.getId());
                course3.setStatus(CourseStatus.ACTIVE);
                courseRepository.save(course3);
            }

            // Seed students if not exist
            if (studentRepository.count() == 0) {
                Student student1 = new Student();
                student1.setFirstName("Ahmed");
                student1.setLastName("Elami");
                student1.setEmail("ahmed.elami@trainingcenter.ma");
                student1.setPhone("+212600000003");
                student1.setAddress("12 Avenue Hassan II");
                student1.setCity("Casablanca");
                student1.setPostalCode("20000");
                student1.setCountry("Maroc");
                student1.setDateOfBirth(LocalDate.of(2000, 5, 15));
                student1.setGender("Male");
                student1.setStatus(StudentStatus.ACTIVE);
                student1.setLevel("BEGINNER");
                student1.setEmergencyContactName("Said Elami");
                student1.setEmergencyContactPhone("+212600000010");
                student1.setNationalId("AABB112233");
                student1.setParentContactName("Mohamed Elami");
                student1.setParentContactPhone("+212600000009");
                studentRepository.save(student1);

                Student student2 = new Student();
                student2.setFirstName("Laila");
                student2.setLastName("Bennani");
                student2.setEmail("laila.bennani@trainingcenter.ma");
                student2.setPhone("+212600000004");
                student2.setAddress("8 Rue Mohamed V");
                student2.setCity("Rabat");
                student2.setPostalCode("10000");
                student2.setCountry("Maroc");
                student2.setDateOfBirth(LocalDate.of(1998, 9, 20));
                student2.setGender("Female");
                student2.setStatus(StudentStatus.ACTIVE);
                student2.setLevel("INTERMEDIATE");
                student2.setEmergencyContactName("Fatima Bennani");
                student2.setEmergencyContactPhone("+212600000011");
                student2.setNationalId("CCDD334455");
                student2.setParentContactName("Abdellah Bennani");
                student2.setParentContactPhone("+212600000008");
                studentRepository.save(student2);

                Student student3 = new Student();
                student3.setFirstName("Youssef");
                student3.setLastName("Charrouf");
                student3.setEmail("youssef.charrouf@trainingcenter.ma");
                student3.setPhone("+212600000005");
                student3.setAddress("15 Boulevard Anfa");
                student3.setCity("Tanger");
                student3.setPostalCode("90000");
                student3.setCountry("Maroc");
                student3.setDateOfBirth(LocalDate.of(2001, 2, 10));
                student3.setGender("Male");
                student3.setStatus(StudentStatus.ACTIVE);
                student3.setLevel("ADVANCED");
                student3.setEmergencyContactName("Amina Charrouf");
                student3.setEmergencyContactPhone("+212600000012");
                student3.setNationalId("EEFF556677");
                student3.setParentContactName("Karim Charrouf");
                student3.setParentContactPhone("+212600000007");
                studentRepository.save(student3);
            }

            // Seed leads if not exist
            if (leadRepository.count() == 0) {
                User createdByAdmin = userRepository.findByUsername("admin").orElseThrow();

                Lead lead1 = new Lead();
                lead1.setFirstName("Imane");
                lead1.setLastName("Skouri");
                lead1.setEmail("imane.skouri@trainingcenter.ma");
                lead1.setPhone("+212600000013");
                lead1.setCompany("Tech Solutions");
                lead1.setPosition("Director");
                lead1.setSource("WEBSITE");
                lead1.setStatus(LeadStatus.NEW);
                lead1.setAssignedTo(createdByAdmin.getId());
                lead1.setCreatedBy(createdByAdmin);
                lead1.setFollowUpDate(LocalDate.now().plusDays(7));
                lead1.setExpectedConversionDate(LocalDate.now().plusMonths(3));
                lead1.setNotes("Interested in Java training for team");
                lead1.setInteractionHistory("Initial contact via website form on 2026-01-15");
                leadRepository.save(lead1);

                Lead lead2 = new Lead();
                lead2.setFirstName("Karim");
                lead2.setLastName("Bennis");
                lead2.setEmail("karim.bennis@trainingcenter.ma");
                lead2.setPhone("+212600000014");
                lead2.setCompany("Training Agency");
                lead2.setPosition("Manager");
                lead2.setSource("REFERRAL");
                lead2.setStatus(LeadStatus.CONTACTED);
                lead2.setAssignedTo(createdByAdmin.getId());
                lead2.setCreatedBy(createdByAdmin);
                lead2.setFollowUpDate(LocalDate.now().plusDays(3));
                lead2.setExpectedConversionDate(LocalDate.now().plusMonths(2));
                lead2.setNotes("Good fit for Python course");
                lead2.setInteractionHistory("Phone call on 2026-01-18, callback scheduled");
                leadRepository.save(lead2);

                Lead lead3 = new Lead();
                lead3.setFirstName("Samira");
                lead3.setLastName("El Mansouri");
                lead3.setEmail("samira.elm@trainingcenter.ma");
                lead3.setPhone("+212600000015");
                lead3.setCompany("University");
                lead3.setPosition("Professor");
                lead3.setSource("EVENT");
                lead3.setStatus(LeadStatus.INTERESTED);
                lead3.setAssignedTo(createdByAdmin.getId());
                lead3.setCreatedBy(createdByAdmin);
                lead3.setFollowUpDate(LocalDate.now().plusDays(5));
                lead3.setExpectedConversionDate(LocalDate.now().plusMonths(1));
                lead3.setNotes("Looking for corporate training solution");
                lead3.setInteractionHistory("Met at training expo on 2026-01-20");
                leadRepository.save(lead3);
            }

            // Seed groups if not exist (need courses and trainers)
            if (groupRepository.count() == 0 && trainerRepository.count() > 0 && courseRepository.count() > 0) {
                Long trainerId = trainerRepository.findAll().iterator().next().getId();
                Long courseId = courseRepository.findAll().iterator().next().getId();

                Group group1 = new Group();
                group1.setName("Java Bootcamp Morning");
                group1.setDescription("Morning Java full stack bootcamp");
                group1.setCourseId(courseId);
                group1.setTrainerId(trainerId);
                group1.setStartDate(LocalDate.now().plusMonths(1));
                group1.setEndDate(LocalDate.now().plusMonths(3));
                group1.setWeeklySchedule("Monday to Friday, 9:00-13:00");
                group1.setClassroom("Room A1");
                group1.setCapacity(20);
                group1.setCurrentStudents(0);
                group1.setStatus(GroupStatus.ACTIVE);
                groupRepository.save(group1);

                Group group2 = new Group();
                group2.setName("Python Data Science Intensive");
                group2.setDescription("Intensive Python for data science training");
                group2.setCourseId(courseId);
                group2.setTrainerId(trainerId);
                group2.setStartDate(LocalDate.now().plusMonths(2));
                group2.setEndDate(LocalDate.now().plusMonths(3));
                group2.setWeeklySchedule("Tuesday to Thursday, 14:00-18:00");
                group2.setClassroom("Room B2");
                group2.setCapacity(15);
                group2.setCurrentStudents(0);
                group2.setStatus(GroupStatus.ACTIVE);
                groupRepository.save(group2);
            }

            // Seed enrollments if not exist (need students and courses)
            if (enrollmentRepository.count() == 0 && studentRepository.count() > 0 && courseRepository.count() > 0) {
                Long studentId = studentRepository.findAll().iterator().next().getId();
                Long courseId = courseRepository.findAll().iterator().next().getId();

                Enrollment enrollment1 = new Enrollment();
                enrollment1.setStudentId(studentId);
                enrollment1.setCourseId(courseId);
                enrollment1.setEnrollmentDate(LocalDate.now().minusMonths(1));
                enrollment1.setStatus(EnrollmentStatus.ACTIVE);
                enrollment1.setPaidFeesMad(new BigDecimal("15000.00"));
                enrollment1.setRemainingFeesMad(new BigDecimal("20000.00"));
                enrollment1.setInstallmentPlan("3 installments");
                enrollmentRepository.save(enrollment1);

                Enrollment enrollment2 = new Enrollment();
                enrollment2.setStudentId(studentId);
                enrollment2.setCourseId(courseId);
                enrollment2.setEnrollmentDate(LocalDate.now().minusMonths(1));
                enrollment2.setStatus(EnrollmentStatus.ACTIVE);
                enrollment2.setPaidFeesMad(new BigDecimal("15000.00"));
                enrollment2.setRemainingFeesMad(new BigDecimal("20000.00"));
                enrollment2.setInstallmentPlan("3 installments");
                enrollmentRepository.save(enrollment2);
            }

            // Seed payments if not exist (need students)
            if (paymentRepository.count() == 0 && studentRepository.count() > 0) {
                Long studentId = studentRepository.findAll().iterator().next().getId();

                Payment payment1 = new Payment();
                payment1.setStudentId(studentId);
                payment1.setAmountMad(new BigDecimal("15000.00"));
                payment1.setPaymentMethod(PaymentMethod.CARD);
                payment1.setPaymentDate(LocalDate.now().minusMonths(1));
                payment1.setDueDate(LocalDate.now().plusMonths(1));
                payment1.setDescription("Course deposit payment");
                payment1.setReceiptNumber("RCPT-001");
                payment1.setStatus(PaymentStatus.COMPLETED);
                paymentRepository.save(payment1);

                Payment payment2 = new Payment();
                payment2.setStudentId(studentId);
                payment2.setAmountMad(new BigDecimal("15000.00"));
                payment2.setPaymentMethod(PaymentMethod.BANK_TRANSFER);
                payment2.setPaymentDate(LocalDate.now().minusMonths(2));
                payment2.setDueDate(LocalDate.now());
                payment2.setDescription("Course installment 2");
                payment2.setReceiptNumber("RCPT-002");
                payment2.setStatus(PaymentStatus.PARTIAL);
                paymentRepository.save(payment2);
            }

            // Seed attendance if not exist (need students and groups)
            if (attendanceRepository.count() == 0 && studentRepository.count() > 0 && groupRepository.count() > 0) {
                Long studentId = studentRepository.findAll().iterator().next().getId();
                Long groupId = groupRepository.findAll().iterator().next().getId();

                Attendance attendance1 = new Attendance();
                attendance1.setStudentId(studentId);
                attendance1.setGroupId(groupId);
                attendance1.setSessionDate(LocalDate.now().minusDays(1));
                attendance1.setStatus(AttendanceStatus.PRESENT);
                attendance1.setNotes("On time");
                attendanceRepository.save(attendance1);

                Attendance attendance2 = new Attendance();
                attendance2.setStudentId(studentId);
                attendance2.setGroupId(groupId);
                attendance2.setSessionDate(LocalDate.now().minusDays(2));
                attendance2.setStatus(AttendanceStatus.LATE);
                attendanceRepository.save(attendance2);
            }

            // Seed tasks if not exist (need users)
            if (taskRepository.count() == 0 && userRepository.count() > 0) {
                User user = userRepository.findByUsername("admin").orElseThrow();

                Task task1 = new Task();
                task1.setTitle("Setup production database");
                task1.setDescription("Configure PostgreSQL database with proper constraints");
                task1.setAssignedTo(user.getId());
                task1.setDueDate(LocalDate.now().plusDays(7));
                task1.setStatus(TaskStatus.OPEN);
                task1.setPriority(Priority.HIGH);
                task1.setEntityType("database");
                task1.setEntityId(1L);
                taskRepository.save(task1);

                Task task2 = new Task();
                task2.setTitle("Seed test data");
                task2.setDescription("Insert real student/lead/group data into database");
                task2.setAssignedTo(user.getId());
                task2.setDueDate(LocalDate.now().plusDays(14));
                task2.setStatus(TaskStatus.OPEN);
                task2.setPriority(Priority.MEDIUM);
                task2.setEntityType("seed");
                task2.setEntityId(1L);
                taskRepository.save(task2);
            }

            // Seed notifications if not exist
            if (notificationRepository.count() == 0) {
                User user = userRepository.findByUsername("admin").orElseThrow();

                Notification notification1 = new Notification();
                notification1.setUserId(user.getId());
                notification1.setType("registration");
                notification1.setTitle("Welcome to Training Center");
                notification1.setMessage("Thank you for registering with our training center. Your account is now active.");
                notification1.setRead(false);
                notificationRepository.save(notification1);

                Notification notification2 = new Notification();
                notification2.setUserId(user.getId());
                notification2.setType("followup");
                notification2.setTitle("Follow-up Required");
                notification2.setMessage("Follow up with lead Imane Skouri about Java training course.");
                notification2.setRead(false);
                notificationRepository.save(notification2);
            }

            System.out.println("Database seeded successfully!");
        };
    }
}