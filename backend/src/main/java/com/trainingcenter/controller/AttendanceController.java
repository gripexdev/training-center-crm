package com.trainingcenter.controller;

import com.trainingcenter.dto.AttendanceDTO;
import com.trainingcenter.dto.PaginatedResponse;
import com.trainingcenter.entity.Attendance;
import com.trainingcenter.entity.AttendanceStatus;
import com.trainingcenter.repository.AttendanceRepository;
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
@RequestMapping("/api/attendance")
public class AttendanceController {

    @Autowired
    private AttendanceRepository attendanceRepository;

    @GetMapping("")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<PaginatedResponse<Attendance>> getAllAttendance(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "sessionDate") String sort,
            @RequestParam(defaultValue = "desc") String direction,
            @RequestParam(required = false) String search) {
        Sort.Direction dir = direction.equalsIgnoreCase("asc") ? Sort.Direction.ASC : Sort.Direction.DESC;
        Pageable pageable = PageRequest.of(page, size, Sort.by(dir, sort));
        Page<Attendance> attendance;
        if (search != null && !search.isEmpty()) {
            attendance = attendanceRepository.search(search, pageable);
        } else {
            attendance = attendanceRepository.findAll(pageable);
        }
        return ResponseEntity.ok(PaginatedResponse.from(attendance));
    }

    @GetMapping("/student/{studentId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STUDENT')")
    public ResponseEntity<PaginatedResponse<Attendance>> getAttendanceByStudentId(
            @PathVariable Long studentId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "sessionDate") String sort,
            @RequestParam(defaultValue = "desc") String direction) {
        Sort.Direction dir = direction.equalsIgnoreCase("asc") ? Sort.Direction.ASC : Sort.Direction.DESC;
        Pageable pageable = PageRequest.of(page, size, Sort.by(dir, sort));
        Page<Attendance> attendance = attendanceRepository.findByStudentId(studentId, pageable);
        return ResponseEntity.ok(PaginatedResponse.from(attendance));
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