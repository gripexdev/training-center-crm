package com.trainingcenter.controller;

import com.trainingcenter.dto.ConferenceDTO;
import com.trainingcenter.entity.Conference;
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

    @GetMapping("")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<List<Conference>> getAllConferences() {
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
                                                          Authentication authentication) {
        String username = authentication.getName();
        String joinUrl = conferenceService.generateJoinUrl(id, username, role);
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
}