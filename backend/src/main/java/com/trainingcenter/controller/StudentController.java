package com.trainingcenter.controller;

import com.trainingcenter.dto.StudentDTO;
import com.trainingcenter.entity.Student;
import com.trainingcenter.repository.StudentRepository;
import com.trainingcenter.util.EnumUtils;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
public class StudentController {

    @Autowired
    private StudentRepository studentRepository;

    @GetMapping("")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STUDENT')")
    public ResponseEntity<List<Student>> getAllStudents() {
        return ResponseEntity.ok(studentRepository.findAll());
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STUDENT')")
    public ResponseEntity<Student> getStudentById(@PathVariable Long id) {
        return studentRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/by-email")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STUDENT', 'TRAINER')")
    public ResponseEntity<Student> getStudentByEmail(@RequestParam String email) {
        return studentRepository.findByEmail(email)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PostMapping("")
    public ResponseEntity<Student> createStudent(@Valid @RequestBody StudentDTO studentDTO) {
        Student student = new Student();
        student.setFirstName(studentDTO.getFirstName());
        student.setLastName(studentDTO.getLastName());
        student.setEmail(studentDTO.getEmail());
        student.setPhone(studentDTO.getPhone());
        student.setAddress(studentDTO.getAddress());
        student.setCity(studentDTO.getCity());
        student.setPostalCode(studentDTO.getPostalCode());
        student.setCountry(studentDTO.getCountry());
        student.setDateOfBirth(studentDTO.getDateOfBirth());
        student.setGender(studentDTO.getGender());
        student.setProfilePhotoUrl(studentDTO.getProfilePhotoUrl());
        student.setStatus(EnumUtils.toStudentStatus(studentDTO.getStatus()));
        student.setLevel(studentDTO.getLevel());
        student.setRegistrationDate(studentDTO.getRegistrationDate());
        student.setNationalId(studentDTO.getNationalId());
        student.setEmergencyContactName(studentDTO.getEmergencyContactName());
        student.setEmergencyContactPhone(studentDTO.getEmergencyContactPhone());
        student.setParentContactName(studentDTO.getParentContactName());
        student.setParentContactPhone(studentDTO.getParentContactPhone());
        return ResponseEntity.ok(studentRepository.save(student));
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PutMapping("/{id}")
    public ResponseEntity<Student> updateStudent(@PathVariable Long id, @Valid @RequestBody StudentDTO studentDTO) {
        return studentRepository.findById(id).map(student -> {
            student.setFirstName(studentDTO.getFirstName());
            student.setLastName(studentDTO.getLastName());
            student.setEmail(studentDTO.getEmail());
            student.setPhone(studentDTO.getPhone());
            student.setAddress(studentDTO.getAddress());
            student.setCity(studentDTO.getCity());
            student.setPostalCode(studentDTO.getPostalCode());
            student.setCountry(studentDTO.getCountry());
            student.setDateOfBirth(studentDTO.getDateOfBirth());
            student.setGender(studentDTO.getGender());
            student.setProfilePhotoUrl(studentDTO.getProfilePhotoUrl());
            student.setStatus(EnumUtils.toStudentStatus(studentDTO.getStatus()));
            student.setLevel(studentDTO.getLevel());
            // Preserve registrationDate if not provided in update
            if (studentDTO.getRegistrationDate() != null) {
                student.setRegistrationDate(studentDTO.getRegistrationDate());
            }
            student.setNationalId(studentDTO.getNationalId());
            student.setEmergencyContactName(studentDTO.getEmergencyContactName());
            student.setEmergencyContactPhone(studentDTO.getEmergencyContactPhone());
            final Student updatedStudent = studentRepository.save(student);
            return ResponseEntity.ok(updatedStudent);
        }).orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {
        if (studentRepository.existsById(id)) {
            studentRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}