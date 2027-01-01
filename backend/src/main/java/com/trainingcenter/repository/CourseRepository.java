package com.trainingcenter.repository;

import com.trainingcenter.entity.Course;
import com.trainingcenter.entity.CourseStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {

    Page<Course> findAll(Pageable pageable);

    Page<Course> findByStatus(CourseStatus status, Pageable pageable);

    Page<Course> findByTrainerId(Long trainerId, Pageable pageable);

    @Query("SELECT c FROM Course c WHERE LOWER(c.title) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(c.description) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(c.category) LIKE LOWER(CONCAT('%', :search, '%'))")
    Page<Course> search(@Param("search") String search, Pageable pageable);

    Page<Course> findByCategory(String category, Pageable pageable);

    boolean existsByTrainerId(Long trainerId);
}