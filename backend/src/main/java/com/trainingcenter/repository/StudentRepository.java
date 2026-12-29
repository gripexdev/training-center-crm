package com.trainingcenter.repository;

import com.trainingcenter.entity.Student;
import com.trainingcenter.entity.StudentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    @Query("SELECT s FROM Student s WHERE s.status = :status")
    List<Student> findByStatus(@Param("status") StudentStatus status);

    @Query("SELECT s FROM Student s WHERE s.firstName LIKE :name OR s.lastName LIKE :name")
    List<Student> searchByName(@Param("name") String name);

    @Query("SELECT s FROM Student s WHERE s.email = :email")
    Optional<Student> findByEmail(@Param("email") String email);

    @Query("SELECT s FROM Student s WHERE s.userId = (SELECT u.id FROM User u WHERE u.username = :username)")
    Optional<Student> findByUserUsername(@Param("username") String username);

    @Query("SELECT s FROM Student s WHERE s.phone = :phone")
    Optional<Student> findByPhone(@Param("phone") String phone);
}