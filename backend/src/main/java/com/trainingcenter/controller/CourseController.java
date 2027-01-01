package com.trainingcenter.controller;

import com.trainingcenter.dto.CourseDTO;
import com.trainingcenter.dto.PaginatedResponse;
import com.trainingcenter.entity.Course;
import com.trainingcenter.entity.Trainer;
import com.trainingcenter.repository.CourseRepository;
import com.trainingcenter.repository.TrainerRepository;
import com.trainingcenter.util.EnumUtils;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/courses")
public class CourseController {

    @Autowired
    private CourseRepository courseRepository;

    @Autowired
    private TrainerRepository trainerRepository;

    @GetMapping("")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<PaginatedResponse<Course>> getAllCourses(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "id") String sort,
            @RequestParam(defaultValue = "asc") String direction,
            @RequestParam(required = false) String search) {

        Sort.Direction dir = direction.equalsIgnoreCase("desc") ? Sort.Direction.DESC : Sort.Direction.ASC;
        Pageable pageable = PageRequest.of(page, size, Sort.by(dir, sort));
        Page<Course> coursePage;
        if (search != null && !search.isEmpty()) {
            coursePage = courseRepository.search(search, pageable);
        } else {
            coursePage = courseRepository.findAll(pageable);
        }
        return ResponseEntity.ok(PaginatedResponse.from(coursePage));
    }


    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<Course> getCourseById(@PathVariable Long id) {
        return courseRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER')")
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
        if (courseDTO.getTrainerId() != null) {
            Optional<Trainer> trainerOpt = trainerRepository.findById(courseDTO.getTrainerId());
            trainerOpt.ifPresent(course::setAssignedTrainer);
        }
        course.setStatus(EnumUtils.toCourseStatus(courseDTO.getStatus()));
        return ResponseEntity.ok(courseRepository.save(course));
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER')")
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
            if (courseDTO.getTrainerId() != null) {
                Optional<Trainer> trainerOpt = trainerRepository.findById(courseDTO.getTrainerId());
                trainerOpt.ifPresent(course::setAssignedTrainer);
            }
            course.setStatus(EnumUtils.toCourseStatus(courseDTO.getStatus()));
            final Course updatedCourse = courseRepository.save(course);
            return ResponseEntity.ok(updatedCourse);
        }).orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCourse(@PathVariable Long id) {
        if (courseRepository.existsById(id)) {
            courseRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}