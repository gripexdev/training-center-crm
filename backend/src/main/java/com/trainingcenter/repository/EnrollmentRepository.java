package com.trainingcenter.repository;

import com.trainingcenter.entity.Enrollment;
import com.trainingcenter.entity.EnrollmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface EnrollmentRepository extends JpaRepository<Enrollment, Long> {

    List<Enrollment> findByStudentId(Long studentId);

    List<Enrollment> findByCourseId(Long courseId);

    List<Enrollment> findByGroupId(Long groupId);

    List<Enrollment> findByStatus(EnrollmentStatus status);

    boolean existsByStudentIdAndGroupId(Long studentId, Long groupId);
}