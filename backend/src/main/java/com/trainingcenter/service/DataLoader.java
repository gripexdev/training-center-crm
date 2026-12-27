package com.trainingcenter.service;

import com.trainingcenter.entity.Course;
import com.trainingcenter.entity.Role;
import com.trainingcenter.entity.Trainer;
import com.trainingcenter.entity.TrainerStatus;
import com.trainingcenter.entity.User;
import com.trainingcenter.entity.CourseStatus;
import com.trainingcenter.repository.CourseRepository;
import com.trainingcenter.repository.RoleRepository;
import com.trainingcenter.repository.TrainerRepository;
import com.trainingcenter.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.stream.Stream;

@Configuration
public class DataLoader {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final TrainerRepository trainerRepository;
    private final CourseRepository courseRepository;
    private final PasswordEncoder passwordEncoder;

    @Autowired
    public DataLoader(RoleRepository roleRepository,
                       UserRepository userRepository,
                       TrainerRepository trainerRepository,
                       CourseRepository courseRepository,
                       PasswordEncoder passwordEncoder) {
        this.roleRepository = roleRepository;
        this.userRepository = userRepository;
        this.trainerRepository = trainerRepository;
        this.courseRepository = courseRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Bean
    CommandLineRunner loadData() {
        return args -> {
            // Seed roles if they don't exist
            Stream.of("ADMIN", "MANAGER", "RECEPTIONIST", "TRAINER", "ACCOUNTANT")
                .forEach(roleName -> {
                    if (roleRepository.findByName(roleName).isEmpty()) {
                        Role role = new Role();
                        role.setName(roleName);
                        role.setDescription(roleName + " role");
                        roleRepository.save(role);
                    }
                });

            // Seed admin user if not exists
            if (userRepository.findByUsername("admin").isEmpty()) {
                Role adminRole = roleRepository.findByName("ADMIN").orElseThrow();
                User admin = new User();
                admin.setUsername("admin");
                admin.setEmail("admin@trainingcenter.ma");
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setFirstName("Admin");
                admin.setLastName("User");
                admin.setPhone("+212600000000");
                admin.setRoleId(adminRole.getId());
                admin.setActive(true);
                userRepository.save(admin);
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

            System.out.println("Database seeded successfully!");
        };
    }
}