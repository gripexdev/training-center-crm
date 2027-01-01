package com.trainingcenter.service;

import com.trainingcenter.dto.ConferenceDTO;
import com.trainingcenter.entity.Conference;
import com.trainingcenter.entity.ConferenceStatus;
import com.trainingcenter.repository.ConferenceRepository;
import com.trainingcenter.util.EnumUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@Transactional
public class ConferenceService {

    @Autowired
    private ConferenceRepository conferenceRepository;

    @Autowired
    private BigBlueButtonService bbbService;

    public Page<Conference> getAllConferences(Pageable pageable) {
        return conferenceRepository.findAll(pageable);
    }

    public Page<Conference> searchConferences(String search, Pageable pageable) {
        return conferenceRepository.search(search, pageable);
    }

    public Page<Conference> searchConferencesByGroupIds(String search, List<Long> groupIds, Pageable pageable) {
        return conferenceRepository.searchByGroupIds(search, groupIds, pageable);
    }

    public Optional<Conference> getConferenceById(Long id) {
        return conferenceRepository.findById(id);
    }

    public Optional<Conference> getConferenceByMeetingId(String meetingId) {
        return conferenceRepository.findByMeetingId(meetingId);
    }

    public Conference createConference(ConferenceDTO dto, Long trainerId) {
        // Generate a meeting ID if not provided
        String meetingId = dto.getMeetingId();
        if (meetingId == null || meetingId.isBlank()) {
            meetingId = "conf-" + System.currentTimeMillis();
        }

        // Validate meeting ID uniqueness
        if (conferenceRepository.existsByMeetingId(meetingId)) {
            throw new IllegalArgumentException("Meeting ID already exists: " + meetingId);
        }

        Conference conference = new Conference();
        conference.setTitle(dto.getTitle());
        conference.setDescription(dto.getDescription());
        conference.setMeetingId(meetingId);
        conference.setGroupId(dto.getGroupId() != null ? Long.parseLong(dto.getGroupId()) : null);
        conference.setTrainerId(trainerId);
        // Allow scheduled date to be null (unscheduled conference)
        conference.setScheduledDate(dto.getScheduledDate());
        conference.setDurationMinutes(dto.getDurationMinutes());
        conference.setStatus(EnumUtils.toConferenceStatus(dto.getStatus()));

        // Create meeting in BigBlueButton (if BBB is available)
        // Use default duration of 60 minutes if not specified for BBB API
        Integer bbbDuration = dto.getDurationMinutes() != null ? dto.getDurationMinutes() : 60;
        String attendeePin = "1111";
        String moderatorPin = "2222";
        try {
            Map<String, Object> bbbResponse = bbbService.createMeeting(
                conference.getMeetingId(),
                conference.getTitle(),
                attendeePin,
                moderatorPin,
                bbbDuration,
                "Welcome to " + conference.getTitle()
            );

            // Extract BBB URLs from response
            if (bbbResponse != null) {
                conference.setBbbMeetingUrl((String) bbbResponse.get("meetingUrl"));
                conference.setBbbAttendeeUrl((String) bbbResponse.get("attendeeUrl"));
                conference.setBbbModeratorUrl((String) bbbResponse.get("moderatorUrl"));
            }
        } catch (Exception e) {
            // BigBlueButton not available — propagate the error so the caller knows the conference
            // could not be created on the real BBB server. No mock fallback URLs.
            System.err.println("BigBlueButton meeting creation failed: " + e.getMessage());
            throw new IllegalStateException("Failed to create meeting in BigBlueButton: " + e.getMessage(), e);
        }

        return conferenceRepository.save(conference);
    }

    public Conference updateConference(Long id, ConferenceDTO dto, Long trainerId) {
        Conference conference = conferenceRepository.findById(id)
            .orElseThrow(() -> new IllegalArgumentException("Conference not found with id: " + id));

        // Check if meeting ID is being changed and if it conflicts
        if (dto.getMeetingId() != null && !dto.getMeetingId().equals(conference.getMeetingId())) {
            if (conferenceRepository.existsByMeetingId(dto.getMeetingId())) {
                throw new IllegalArgumentException("Meeting ID already exists: " + dto.getMeetingId());
            }
            conference.setMeetingId(dto.getMeetingId());
        }

        conference.setTitle(dto.getTitle());
        conference.setDescription(dto.getDescription());
        conference.setGroupId(dto.getGroupId() != null ? Long.parseLong(dto.getGroupId()) : null);
        if (trainerId != null) {
            conference.setTrainerId(trainerId);
        }
        // Allow scheduled date to be set to null (unscheduled conference) or updated
        conference.setScheduledDate(dto.getScheduledDate());
        conference.setDurationMinutes(dto.getDurationMinutes() != null ? dto.getDurationMinutes() : conference.getDurationMinutes());
        conference.setStatus(EnumUtils.toConferenceStatus(dto.getStatus()));

        return conferenceRepository.save(conference);
    }

    public void deleteConference(Long id) {
        if (!conferenceRepository.existsById(id)) {
            throw new IllegalArgumentException("Conference not found with id: " + id);
        }
        conferenceRepository.deleteById(id);
    }

    public List<Conference> getConferencesByTrainer(Long trainerId) {
        return conferenceRepository.findByTrainerId(trainerId);
    }

    public Page<Conference> getConferencesByGroup(Long groupId, Pageable pageable) {
        return conferenceRepository.findByGroupId(groupId, pageable);
    }

    public Page<Conference> getConferencesByGroups(List<Long> groupIds, Pageable pageable) {
        return conferenceRepository.findByGroupIdIn(groupIds, pageable);
    }

    /**
     * Generates a join URL for a user to enter the conference.
     * role can be "attendee" (for students) or "moderator" (for trainers/admins).
     * displayName is used for the user's display name in the meeting (falls back to username if null).
     *
     * Always generates a fresh, signed BigBlueButton join URL via the BBB API so the user
     * enters the real conference with their own name — never a stored or mock URL.
     */
    public String generateJoinUrl(Long conferenceId, String username, String role, String displayName) {
        Conference conference = conferenceRepository.findById(conferenceId)
            .orElseThrow(() -> new IllegalArgumentException("Conference not found with id: " + conferenceId));

        // Use displayName if provided, otherwise fall back to username
        String name = (displayName != null && !displayName.isBlank()) ? displayName : username;

        // Always generate a fresh, signed BigBlueButton join URL via the real BBB API.
        // No mock fallback: users must enter the real conference with their own name.
        String userId = "user_" + conferenceId + "_" + System.currentTimeMillis();
        return bbbService.getJoinUrl(conference.getMeetingId(), name, role, userId);
    }

    public Map<String, Object> endConference(Long conferenceId, String moderatorPin) {
        Conference conference = conferenceRepository.findById(conferenceId)
            .orElseThrow(() -> new IllegalArgumentException("Conference not found with id: " + conferenceId));

        Map<String, Object> result = bbbService.endMeeting(conference.getMeetingId(), moderatorPin);
        conference.setStatus(ConferenceStatus.ENDED);
        conferenceRepository.save(conference);
        return result;
    }

    public Map<String, Object> getMeetingInfo(Long conferenceId) {
        Conference conference = conferenceRepository.findById(conferenceId)
            .orElseThrow(() -> new IllegalArgumentException("Conference not found with id: " + conferenceId));

        return bbbService.getMeetingInfo(conference.getMeetingId());
    }

    public boolean isBbbServerReachable() {
        return bbbService.isServerReachable();
    }

    /**
     * Gets recordings for a specific conference's meeting.
     * Extracts the recordings array from BBB API response.
     */
    @SuppressWarnings("unchecked")
    public List<Map<String, Object>> getRecordingsByMeetingId(Long conferenceId) {
        Conference conference = conferenceRepository.findById(conferenceId)
            .orElseThrow(() -> new IllegalArgumentException("Conference not found with id: " + conferenceId));

        try {
            Map<String, Object> response = bbbService.getRecordings(conference.getMeetingId());
            // BBB getRecordings returns {"recordings": [...], "listReply": {...}}
            if (response != null && response.containsKey("recordings")) {
                Object recordingsObj = response.get("recordings");
                if (recordingsObj instanceof List) {
                    return (List<Map<String, Object>>) recordingsObj;
                }
            }
            return List.of();
        } catch (Exception e) {
            // BBB not available - return empty list
            System.err.println("BBB getRecordings failed for meeting " + conference.getMeetingId() + ": " + e.getMessage());
            return List.of();
        }
    }

    /**
     * Publishes a recording to make it publicly available.
     * Returns the recording info if successful, or null if failed.
     */
    public Map<String, Object> publishRecording(Long conferenceId, String recordingId) {
        Conference conference = conferenceRepository.findById(conferenceId)
            .orElseThrow(() -> new IllegalArgumentException("Conference not found with id: " + conferenceId));

        try {
            Map<String, Object> recordingInfo = bbbService.publishRecording(recordingId);
            if (recordingInfo != null && (Boolean) recordingInfo.getOrDefault("released", false)) {
                conference.setRecordingId(recordingId);
                conference.setRecordingUrl((String) recordingInfo.get("download"));
            }
            return recordingInfo;
        } catch (Exception e) {
            System.err.println("BBB publishRecording failed for recording " + recordingId + ": " + e.getMessage());
            return null;
        }
    }
}