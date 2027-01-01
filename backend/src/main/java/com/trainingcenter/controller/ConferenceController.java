package com.trainingcenter.controller;

import com.trainingcenter.dto.ConferenceDTO;
import com.trainingcenter.dto.PaginatedResponse;
import com.trainingcenter.entity.Conference;
import com.trainingcenter.entity.User;
import com.trainingcenter.repository.EnrollmentRepository;
import com.trainingcenter.repository.StudentRepository;
import com.trainingcenter.repository.UserRepository;
import com.trainingcenter.service.ConferenceService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;

@RestController
@RequestMapping("/api/conferences")
public class ConferenceController {

    @Autowired
    private ConferenceService conferenceService;

    @Autowired
    private StudentRepository studentRepository;

    @Autowired
    private EnrollmentRepository enrollmentRepository;

    @Autowired
    private UserRepository userRepository;

    @GetMapping("")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<PaginatedResponse<Conference>> getAllConferences(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "scheduledDate") String sort,
            @RequestParam(defaultValue = "desc") String direction,
            @RequestParam(required = false) String search,
            Authentication authentication) {
        Sort.Direction dir = direction.equalsIgnoreCase("asc") ? Sort.Direction.ASC : Sort.Direction.DESC;
        Pageable pageable = PageRequest.of(page, size, Sort.by(dir, sort));

        // Students only see conferences for groups they are enrolled in
        boolean isStudent = authentication.getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("ROLE_STUDENT"));
        if (isStudent) {
            Long studentId = studentRepository.findByUserUsername(authentication.getName())
                    .map(s -> s.getId())
                    .orElse(null);
            if (studentId == null) {
                return ResponseEntity.ok(PaginatedResponse.empty());
            }
            List<Long> groupIds = enrollmentRepository.findByStudentId(studentId).stream()
                    .map(e -> e.getGroupId())
                    .filter(java.util.Objects::nonNull)
                    .toList();
            if (groupIds.isEmpty()) {
                return ResponseEntity.ok(PaginatedResponse.empty());
            }
            Page<Conference> conferences;
            if (search != null && !search.isEmpty()) {
                conferences = conferenceService.searchConferencesByGroupIds(search, groupIds, pageable);
            } else {
                conferences = conferenceService.getConferencesByGroups(groupIds, pageable);
            }
            return ResponseEntity.ok(PaginatedResponse.from(conferences));
        }
        Page<Conference> conferences;
        if (search != null && !search.isEmpty()) {
            conferences = conferenceService.searchConferences(search, pageable);
        } else {
            conferences = conferenceService.getAllConferences(pageable);
        }
        return ResponseEntity.ok(PaginatedResponse.from(conferences));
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
    public ResponseEntity<PaginatedResponse<Conference>> getConferencesByTrainer(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "startDate") String sort,
            @RequestParam(defaultValue = "desc") String direction,
            Authentication authentication) {
        // Return all conferences for now - trainer filtering can be added later
        Sort.Direction dir = direction.equalsIgnoreCase("asc") ? Sort.Direction.ASC : Sort.Direction.DESC;
        Pageable pageable = PageRequest.of(page, size, Sort.by(dir, sort));
        Page<Conference> conferences = conferenceService.getAllConferences(pageable);
        return ResponseEntity.ok(PaginatedResponse.from(conferences));
    }

    @GetMapping("/group/{groupId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<PaginatedResponse<Conference>> getConferencesByGroup(
            @PathVariable Long groupId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "scheduledDate") String sort,
            @RequestParam(defaultValue = "desc") String direction) {
        Sort.Direction dir = direction.equalsIgnoreCase("asc") ? Sort.Direction.ASC : Sort.Direction.DESC;
        Pageable pageable = PageRequest.of(page, size, Sort.by(dir, sort));
        Page<Conference> conferences = conferenceService.getConferencesByGroup(groupId, pageable);
        return ResponseEntity.ok(PaginatedResponse.from(conferences));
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
            // authentication.getName() returns username; first try lookup by username
            Long studentId = studentRepository.findByUserUsername(authentication.getName())
                    .map(s -> s.getId())
                    .orElse(null);
            // Fall back to lookup by email if username not found
            if (studentId == null) {
                studentId = studentRepository.findByEmail(authentication.getName())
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
        // Decode displayName for checksum calculation (frontend sends encodeURIComponent)
        String decodedDisplayName = displayName != null
                ? URLDecoder.decode(displayName, StandardCharsets.UTF_8)
                : null;

        // If displayName is not provided, fetch it from the database using the authenticated user's info
        if (decodedDisplayName == null || decodedDisplayName.isBlank()) {
            String username = authentication.getName();
            User user = userRepository.findByUsername(username).orElseGet(() ->
                    userRepository.findByEmail(username).orElse(null));
            if (user != null) {
                decodedDisplayName = buildDisplayName(user);
            } else {
                decodedDisplayName = username;
            }
        }

        // Use the displayName (either from param or from database)
        String joinUrl = conferenceService.generateJoinUrl(id, authentication.getName(), role, decodedDisplayName);
        return ResponseEntity.ok(Map.of("joinUrl", joinUrl));
    }

    private String buildDisplayName(User user) {
        StringBuilder sb = new StringBuilder();
        if (user.getFirstName() != null && !user.getFirstName().isBlank()) {
            sb.append(user.getFirstName());
        }
        if (user.getLastName() != null && !user.getLastName().isBlank()) {
            if (sb.length() > 0) sb.append(' ');
            sb.append(user.getLastName());
        }
        return sb.length() > 0 ? sb.toString() : user.getEmail();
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