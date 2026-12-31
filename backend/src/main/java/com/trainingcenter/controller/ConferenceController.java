package com.trainingcenter.controller;

import com.trainingcenter.dto.ConferenceDTO;
import com.trainingcenter.entity.Conference;
import com.trainingcenter.repository.EnrollmentRepository;
import com.trainingcenter.repository.StudentRepository;
import com.trainingcenter.service.ConferenceService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/conferences")
public class ConferenceController {

    @Autowired
    private ConferenceService conferenceService;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @GetMapping("")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<List<Conference>> getAllConferences(Authentication authentication) {
        // Students only see conferences for groups they are enrolled in
        boolean isStudent = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_STUDENT"));
        if (isStudent) {
            Long studentId = studentRepository.findByUserUsername(authentication.getName())
                    .map(s -> s.getId())
                    .orElse(null);
            if (studentId == null) {
                return ResponseEntity.ok(List.of());
            }
            List<Long> groupIds = enrollmentRepository.findByStudentId(studentId).stream()
                    .map(e -> e.getGroupId())
                    .filter(java.util.Objects::nonNull)
                    .toList();
            if (groupIds.isEmpty()) {
                return ResponseEntity.ok(List.of());
            }
            return ResponseEntity.ok(conferenceService.getConferencesByGroups(groupIds));
        }
        return ResponseEntity.ok(conferenceService.getAllConferences());
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<Conference> getConferenceById(@PathVariable Long id) {
        return conferenceService.getConferenceById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER')")
    public ResponseEntity<Conference> createConference(@Valid @RequestBody ConferenceDTO conferenceDTO,
                                                     Authentication authentication) {
        // Use trainerId from DTO if provided, otherwise use null (will be set from BBB meeting creator)
        Long trainerId = conferenceDTO.getTrainerId();
        Conference conference = conferenceService.createConference(conferenceDTO, trainerId);
        return ResponseEntity.status(HttpStatus.CREATED).body(conference);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER')")
    public ResponseEntity<Conference> updateConference(@PathVariable Long id,
                                                       @Valid @RequestBody ConferenceDTO conferenceDTO,
                                                     Authentication authentication) {
        Long trainerId = conferenceDTO.getTrainerId();
        Conference conference = conferenceService.updateConference(id, conferenceDTO, trainerId);
        return ResponseEntity.ok(conference);
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER')")
    public ResponseEntity<Void> deleteConference(@PathVariable Long id) {
        conferenceService.deleteConference(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/trainer")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER')")
    public ResponseEntity<List<Conference>> getConferencesByTrainer(Authentication authentication) {
        // Return all conferences for now - trainer filtering can be added later
        return ResponseEntity.ok(conferenceService.getAllConferences());
    }

    @GetMapping("/group/{groupId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<List<Conference>> getConferencesByGroup(@PathVariable Long groupId) {
        return ResponseEntity.ok(conferenceService.getConferencesByGroup(groupId));
    }

    @GetMapping("/{id}/join-url")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<Map<String, String>> getJoinUrl(@PathVariable Long id,
                                                          @RequestParam(defaultValue = "attendee") String role,
                                                          @RequestParam(required = false) String displayName,
                                                          Authentication authentication) {
        // Security: students can only ever join as attendees, regardless of the requested role
        boolean isStudent = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_STUDENT"));
        if (isStudent) {
            role = "attendee";
        }
        // Students may only join conferences of groups they are enrolled in
        if (isStudent) {
            Long studentId = studentRepository.findByEmail(authentication.getName())
                    .map(s -> s.getId())
                    .orElse(null);
            // authentication.getName() returns username; fall back to lookup by user email
            if (studentId == null) {
                studentId = studentRepository.findByUserUsername(authentication.getName())
                        .map(s -> s.getId())
                        .orElse(null);
            }
            Long groupId = conferenceService.getConferenceById(id)
                    .map(Conference::getGroupId)
                    .orElse(null);
            if (groupId == null || studentId == null ||
                    !enrollmentRepository.existsByStudentIdAndGroupId(studentId, groupId)) {
                return ResponseEntity.status(HttpStatus.FORBIDDEN).build();
            }
        }
        String username = displayName != null && !displayName.isBlank() ? displayName : authentication.getName();
        String joinUrl = conferenceService.generateJoinUrl(id, username, role, displayName);
        return ResponseEntity.ok(Map.of("joinUrl", joinUrl));
    }

    @PostMapping("/{id}/end")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER')")
    public ResponseEntity<Map<String, Object>> endConference(@PathVariable Long id,
                                                             @RequestParam String moderatorPin) {
        Map<String, Object> result = conferenceService.endConference(id, moderatorPin);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/{id}/meeting-info")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<Map<String, Object>> getMeetingInfo(@PathVariable Long id) {
        Map<String, Object> info = conferenceService.getMeetingInfo(id);
        return ResponseEntity.ok(info);
    }

    @GetMapping("/bbb-status")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER')")
    public ResponseEntity<Map<String, Boolean>> checkBbbStatus() {
        boolean reachable = conferenceService.isBbbServerReachable();
        return ResponseEntity.ok(Map.of("reachable", reachable));
    }

    @GetMapping("/{id}/recordings")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<List<Map<String, Object>>> getRecordings(@PathVariable Long id) {
        List<Map<String, Object>> recordings = conferenceService.getRecordingsByMeetingId(id);
        return ResponseEntity.ok(recordings);
    }

    @PostMapping("/{id}/recordings/{recordingId}/publish")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER')")
    public ResponseEntity<Map<String, Object>> publishRecording(@PathVariable Long id,
                                                                 @PathVariable String recordingId) {
        Map<String, Object> result = conferenceService.publishRecording(id, recordingId);
        if (result == null) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
        return ResponseEntity.ok(result);
    }
}