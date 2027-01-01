package com.trainingcenter.repository;

import com.trainingcenter.entity.Enrollment;
import com.trainingcenter.entity.EnrollmentStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {

    Page<Enrollment> findAll(Pageable pageable);

    Page<Enrollment> findByStudentId(Long studentId, Pageable pageable);

    Page<Enrollment> findByCourseId(Long courseId, Pageable pageable);

    Page<Enrollment> findByGroupId(Long groupId, Pageable pageable);

    Page<Enrollment> findByStatus(EnrollmentStatus status, Pageable pageable);

    boolean existsByStudentIdAndGroupId(Long studentId, Long groupId);

    List<Enrollment> findByStudentId(Long studentId);

    @Query("SELECT e FROM Enrollment e JOIN e.student s JOIN e.course c LEFT JOIN Group g ON e.groupId = g.id WHERE LOWER(CONCAT(s.firstName, ' ', s.lastName)) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(s.email) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(c.title) LIKE LOWER(CONCAT('%', :search, '%')) OR (g IS NOT NULL AND LOWER(g.name) LIKE LOWER(CONCAT('%', :search, '%'))) OR LOWER(e.status) LIKE LOWER(CONCAT('%', :search, '%'))")
    Page<Enrollment> search(@Param("search") String search, Pageable pageable);
}