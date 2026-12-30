package com.trainingcenter.repository;

import com.trainingcenter.entity.Course;
import com.trainingcenter.entity.CourseStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface CourseRepository extends JpaRepository<Course, Long> {

    List<Course> findByStatus(CourseStatus status);

    List<Course> findByTrainerId(Long trainerId);

    List<Course> findByCategory(String category);

    boolean existsByTrainerId(Long trainerId);
}