package com.trainingcenter.controller;

import com.trainingcenter.dto.AttendanceDTO;
import com.trainingcenter.entity.Attendance;
import com.trainingcenter.entity.AttendanceStatus;
import com.trainingcenter.repository.AttendanceRepository;
import com.trainingcenter.util.EnumUtils;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    @Autowired
    private AttendanceRepository attendanceRepository;

    @GetMapping("")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<List<Attendance>> getAllAttendance() {
        return ResponseEntity.ok(attendanceRepository.findAll());
    }

    @GetMapping("/student/{studentId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STUDENT')")
    public ResponseEntity<List<Attendance>> getAttendanceByStudentId(@PathVariable Long studentId) {
        return ResponseEntity.ok(attendanceRepository.findByStudentId(studentId));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<Attendance> getAttendanceById(@PathVariable Long id) {
        return attendanceRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PostMapping("")
    public ResponseEntity<Attendance> createAttendance(@Valid @RequestBody AttendanceDTO attendanceDTO) {
        Attendance attendance = mapToEntity(attendanceDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(attendanceRepository.save(attendance));
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PutMapping("/{id}")
    public ResponseEntity<Attendance> updateAttendance(@PathVariable Long id, @Valid @RequestBody AttendanceDTO attendanceDTO) {
        return attendanceRepository.findById(id).map(attendance -> {
            attendance.setStudentId(attendanceDTO.getStudentId());
            attendance.setGroupId(attendanceDTO.getGroupId());
            attendance.setSessionDate(attendanceDTO.getSessionDate());
            attendance.setStatus(EnumUtils.toAttendanceStatus(attendanceDTO.getStatus()));
            attendance.setNotes(attendanceDTO.getNotes());
            attendance.setRecordedBy(attendanceDTO.getRecordedBy());
            final Attendance updatedAttendance = attendanceRepository.save(attendance);
            return ResponseEntity.ok(updatedAttendance);
        }).orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAttendance(@PathVariable Long id) {
        if (attendanceRepository.existsById(id)) {
            attendanceRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    private Attendance mapToEntity(AttendanceDTO dto) {
        Attendance attendance = new Attendance();
        attendance.setStudentId(dto.getStudentId());
        attendance.setGroupId(dto.getGroupId());
        attendance.setSessionDate(dto.getSessionDate());
        attendance.setStatus(EnumUtils.toAttendanceStatus(dto.getStatus()));
        attendance.setNotes(dto.getNotes());
        attendance.setRecordedBy(dto.getRecordedBy());
        return attendance;
    }
}