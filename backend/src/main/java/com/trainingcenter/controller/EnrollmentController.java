package com.trainingcenter.controller;

import com.trainingcenter.entity.Enrollment;
import com.trainingcenter.repository.EnrollmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/enrollments")
public class EnrollmentController {

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @GetMapping("/public")
    public ResponseEntity<List<Enrollment>> getAllEnrollments() {
        return ResponseEntity.ok(enrollmentRepository.findAll());
    }

    @GetMapping("/public/{id}")
    public ResponseEntity<Enrollment> getEnrollmentById(@PathVariable Long id) {
        return enrollmentRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/public")
    public ResponseEntity<Enrollment> createEnrollment(@RequestBody Enrollment enrollment) {
        return ResponseEntity.ok(enrollmentRepository.save(enrollment));
    }

    @PutMapping("/public/{id}")
    public ResponseEntity<Enrollment> updateEnrollment(@PathVariable Long id, @RequestBody Enrollment enrollmentDetails) {
        return enrollmentRepository.findById(id).map(enrollment -> {
            enrollment.setStudentId(enrollmentDetails.getStudentId());
            enrollment.setCourseId(enrollmentDetails.getCourseId());
            enrollment.setGroupId(enrollmentDetails.getGroupId());
            enrollment.setEnrollmentDate(enrollmentDetails.getEnrollmentDate());
            enrollment.setStatus(enrollmentDetails.getStatus());
            enrollment.setPaidFeesMad(enrollmentDetails.getPaidFeesMad());
            enrollment.setRemainingFeesMad(enrollmentDetails.getRemainingFeesMad());
            enrollment.setInstallmentPlan(enrollmentDetails.getInstallmentPlan());
            final Enrollment updatedEnrollment = enrollmentRepository.save(enrollment);
            return ResponseEntity.ok(updatedEnrollment);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/public/{id}")
    public ResponseEntity<Void> deleteEnrollment(@PathVariable Long id) {
        if (enrollmentRepository.existsById(id)) {
            enrollmentRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}