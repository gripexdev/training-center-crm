package com.trainingcenter.repository;

import com.trainingcenter.entity.Student;
import com.trainingcenter.entity.StudentStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    Page<Student> findAll(Pageable pageable);

    Page<Student> findByStatus(@Param("status") StudentStatus status, Pageable pageable);

    @Query("SELECT s FROM Student s WHERE LOWER(CONCAT(s.firstName, ' ', s.lastName)) LIKE LOWER(CONCAT('%', :name, '%')) OR LOWER(s.firstName) LIKE LOWER(CONCAT('%', :name, '%')) OR LOWER(s.lastName) LIKE LOWER(CONCAT('%', :name, '%')) OR LOWER(s.email) LIKE LOWER(CONCAT('%', :name, '%'))")
    Page<Student> search(@Param("name") String name, Pageable pageable);

    @Query("SELECT s FROM Student s WHERE s.email = :email")
    Optional<Student> findByEmail(@Param("email") String email);

    @Query("SELECT s FROM Student s WHERE s.userId = (SELECT u.id FROM User u WHERE u.username = :username)")
    Optional<Student> findByUserUsername(@Param("username") String username);

    @Query("SELECT s FROM Student s WHERE s.phone = :phone")
    Optional<Student> findByPhone(@Param("phone") String phone);
}