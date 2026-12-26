package com.trainingcenter.controller;

import com.trainingcenter.entity.Attendance;
import com.trainingcenter.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {

    @Autowired
    private AttendanceRepository attendanceRepository;

    @GetMapping("/public")
    public ResponseEntity<List<Attendance>> getAllAttendance() {
        return ResponseEntity.ok(attendanceRepository.findAll());
    }

    @GetMapping("/public/{id}")
    public ResponseEntity<Attendance> getAttendanceById(@PathVariable Long id) {
        return attendanceRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/public")
    public ResponseEntity<Attendance> createAttendance(@RequestBody Attendance attendance) {
        return ResponseEntity.ok(attendanceRepository.save(attendance));
    }

    @PutMapping("/public/{id}")
    public ResponseEntity<Attendance> updateAttendance(@PathVariable Long id, @RequestBody Attendance attendanceDetails) {
        return attendanceRepository.findById(id).map(attendance -> {
            attendance.setStudentId(attendanceDetails.getStudentId());
            attendance.setGroupId(attendanceDetails.getGroupId());
            attendance.setSessionDate(attendanceDetails.getSessionDate());
            attendance.setStatus(attendanceDetails.getStatus());
            attendance.setNotes(attendanceDetails.getNotes());
            attendance.setRecordedBy(attendanceDetails.getRecordedBy());
            final Attendance updatedAttendance = attendanceRepository.save(attendance);
            return ResponseEntity.ok(updatedAttendance);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/public/{id}")
    public ResponseEntity<Object> deleteAttendance(@PathVariable Long id) {
        return attendanceRepository.findById(id).map(attendance -> {
            attendanceRepository.delete(attendance);
            return ResponseEntity.ok().build();
        }).orElse(ResponseEntity.notFound().build());
    }
}