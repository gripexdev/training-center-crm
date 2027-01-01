package com.trainingcenter.controller;

import com.trainingcenter.dto.EnrollmentDTO;
import com.trainingcenter.dto.PaginatedResponse;
import com.trainingcenter.entity.Enrollment;
import com.trainingcenter.entity.EnrollmentStatus;
import com.trainingcenter.repository.EnrollmentRepository;
import com.trainingcenter.util.EnumUtils;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/enrollments")
public class EnrollmentController {

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @GetMapping("")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<PaginatedResponse<Enrollment>> getAllEnrollments(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "enrollmentDate") String sort,
            @RequestParam(defaultValue = "desc") String direction,
            @RequestParam(required = false) String search) {
        Sort.Direction dir = direction.equalsIgnoreCase("asc") ? Sort.Direction.ASC : Sort.Direction.DESC;
        Pageable pageable = PageRequest.of(page, size, Sort.by(dir, sort));
        Page<Enrollment> enrollments;
        if (search != null && !search.isEmpty()) {
            enrollments = enrollmentRepository.search(search, pageable);
        } else {
            enrollments = enrollmentRepository.findAll(pageable);
        }
        return ResponseEntity.ok(PaginatedResponse.from(enrollments));
    }

    @GetMapping("/student/{studentId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STUDENT')")
    public ResponseEntity<PaginatedResponse<Enrollment>> getEnrollmentsByStudentId(
            @PathVariable Long studentId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "enrollmentDate") String sort,
            @RequestParam(defaultValue = "desc") String direction) {
        Sort.Direction dir = direction.equalsIgnoreCase("asc") ? Sort.Direction.ASC : Sort.Direction.DESC;
        Pageable pageable = PageRequest.of(page, size, Sort.by(dir, sort));
        Page<Enrollment> enrollments = enrollmentRepository.findByStudentId(studentId, pageable);
        return ResponseEntity.ok(PaginatedResponse.from(enrollments));
    }

    @GetMapping("/course/{courseId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER')")
    public ResponseEntity<PaginatedResponse<Enrollment>> getEnrollmentsByCourseId(
            @PathVariable Long courseId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "enrollmentDate") String sort,
            @RequestParam(defaultValue = "desc") String direction) {
        Sort.Direction dir = direction.equalsIgnoreCase("asc") ? Sort.Direction.ASC : Sort.Direction.DESC;
        Pageable pageable = PageRequest.of(page, size, Sort.by(dir, sort));
        Page<Enrollment> enrollments = enrollmentRepository.findByCourseId(courseId, pageable);
        return ResponseEntity.ok(PaginatedResponse.from(enrollments));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<Enrollment> getEnrollmentById(@PathVariable Long id) {
        return enrollmentRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PostMapping("")
    public ResponseEntity<Enrollment> createEnrollment(@Valid @RequestBody EnrollmentDTO enrollmentDTO) {
        Enrollment enrollment = mapToEntity(enrollmentDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(enrollmentRepository.save(enrollment));
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PutMapping("/{id}")
    public ResponseEntity<Enrollment> updateEnrollment(@PathVariable Long id, @Valid @RequestBody EnrollmentDTO enrollmentDTO) {
        return enrollmentRepository.findById(id).map(enrollment -> {
            enrollment.setStudentId(enrollmentDTO.getStudentId());
            enrollment.setCourseId(enrollmentDTO.getCourseId());
            enrollment.setGroupId(enrollmentDTO.getGroupId());
            enrollment.setEnrollmentDate(enrollmentDTO.getEnrollmentDate());
            enrollment.setStatus(EnumUtils.toEnrollmentStatus(enrollmentDTO.getStatus()));
            enrollment.setPaidFeesMad(enrollmentDTO.getPaidFeesMad());
            enrollment.setRemainingFeesMad(enrollmentDTO.getRemainingFeesMad());
            enrollment.setInstallmentPlan(enrollmentDTO.getInstallmentPlan());
            final Enrollment updatedEnrollment = enrollmentRepository.save(enrollment);
            return ResponseEntity.ok(updatedEnrollment);
        }).orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEnrollment(@PathVariable Long id) {
        if (enrollmentRepository.existsById(id)) {
            enrollmentRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    private Enrollment mapToEntity(EnrollmentDTO dto) {
        Enrollment enrollment = new Enrollment();
        enrollment.setStudentId(dto.getStudentId());
        enrollment.setCourseId(dto.getCourseId());
        enrollment.setGroupId(dto.getGroupId());
        enrollment.setEnrollmentDate(dto.getEnrollmentDate());
        enrollment.setStatus(EnumUtils.toEnrollmentStatus(dto.getStatus()));
        enrollment.setPaidFeesMad(dto.getPaidFeesMad());
        enrollment.setRemainingFeesMad(dto.getRemainingFeesMad());
        enrollment.setInstallmentPlan(dto.getInstallmentPlan());
        return enrollment;
    }
}