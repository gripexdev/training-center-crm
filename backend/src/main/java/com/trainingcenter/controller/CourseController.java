package com.trainingcenter.controller;

import com.trainingcenter.dto.CourseDTO;
import com.trainingcenter.entity.Course;
import com.trainingcenter.repository.CourseRepository;
import com.trainingcenter.util.EnumUtils;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    @Autowired
    private CourseRepository courseRepository;

    @GetMapping("")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<List<Course>> getAllCourses() {
        return ResponseEntity.ok(courseRepository.findAll());
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<Course> getCourseById(@PathVariable Long id) {
        return courseRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PostMapping("")
    public ResponseEntity<Course> createCourse(@Valid @RequestBody CourseDTO courseDTO) {
        Course course = new Course();
        course.setTitle(courseDTO.getTitle());
        course.setDescription(courseDTO.getDescription());
        course.setCategory(courseDTO.getCategory());
        course.setLevel(courseDTO.getLevel());
        course.setDurationWeeks(courseDTO.getDurationWeeks());
        course.setDurationHours(courseDTO.getDurationHours());
        course.setPriceMad(courseDTO.getPriceMad());
        course.setCapacity(courseDTO.getCapacity());
        course.setTrainerId(courseDTO.getTrainerId());
        course.setStatus(EnumUtils.toCourseStatus(courseDTO.getStatus()));
        return ResponseEntity.ok(courseRepository.save(course));
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PutMapping("/{id}")
    public ResponseEntity<Course> updateCourse(@PathVariable Long id, @Valid @RequestBody CourseDTO courseDTO) {
        return courseRepository.findById(id).map(course -> {
            course.setTitle(courseDTO.getTitle());
            course.setDescription(courseDTO.getDescription());
            course.setCategory(courseDTO.getCategory());
            course.setLevel(courseDTO.getLevel());
            course.setDurationWeeks(courseDTO.getDurationWeeks());
            course.setDurationHours(courseDTO.getDurationHours());
            course.setPriceMad(courseDTO.getPriceMad());
            course.setCapacity(courseDTO.getCapacity());
            course.setTrainerId(courseDTO.getTrainerId());
            final Course updatedCourse = courseRepository.save(course);
            return ResponseEntity.ok(updatedCourse);
        }).orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCourse(@PathVariable Long id) {
        if (courseRepository.existsById(id)) {
            courseRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}