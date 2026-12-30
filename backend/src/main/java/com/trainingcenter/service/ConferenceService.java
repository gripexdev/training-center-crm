package com.trainingcenter.service;

import com.trainingcenter.dto.ConferenceDTO;
import com.trainingcenter.entity.Conference;
import com.trainingcenter.entity.ConferenceStatus;
import com.trainingcenter.repository.ConferenceRepository;
import com.trainingcenter.util.EnumUtils;
import org.springframework.beans.factory.annotation.Autowired;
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

    public List<Conference> getAllConferences() {
        return conferenceRepository.findAll();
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
        // Set default scheduled date if not provided (1 hour from now)
        if (dto.getScheduledDate() != null) {
            conference.setScheduledDate(dto.getScheduledDate());
        } else {
            conference.setScheduledDate(LocalDateTime.now().plusHours(1));
        }
        conference.setDurationMinutes(dto.getDurationMinutes() != null ? dto.getDurationMinutes() : 60);
        conference.setStatus(EnumUtils.toConferenceStatus(dto.getStatus()));

        // Create meeting in BigBlueButton (if BBB is available)
        String attendeePin = "1111";
        String moderatorPin = "2222";
        try {
            Map<String, Object> bbbResponse = bbbService.createMeeting(
                conference.getMeetingId(),
                conference.getTitle(),
                attendeePin,
                moderatorPin,
                conference.getDurationMinutes(),
                "Welcome to " + conference.getTitle()
            );

            // Extract BBB URLs from response
            if (bbbResponse != null) {
                conference.setBbbMeetingUrl((String) bbbResponse.get("meetingUrl"));
                conference.setBbbAttendeeUrl((String) bbbResponse.get("attendeeUrl"));
                conference.setBbbModeratorUrl((String) bbbResponse.get("moderatorUrl"));
            }
        } catch (Exception e) {
            // BBB not available - use placeholder URLs for development
            System.err.println("BBB not available, using placeholder URLs: " + e.getMessage());
            conference.setBbbMeetingUrl("http://bbb.example.com/moderator/" + conference.getMeetingId());
            conference.setBbbAttendeeUrl("http://bbb.example.com/attendee/" + conference.getMeetingId());
            conference.setBbbModeratorUrl("http://bbb.example.com/moderator/" + conference.getMeetingId());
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
        // Set default scheduled date if not provided (1 hour from now)
        if (dto.getScheduledDate() != null) {
            conference.setScheduledDate(dto.getScheduledDate());
        } else if (conference.getScheduledDate() == null) {
            conference.setScheduledDate(LocalDateTime.now().plusHours(1));
        }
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

    public List<Conference> getConferencesByGroup(Long groupId) {
        return conferenceRepository.findByGroupId(groupId);
    }

    public List<Conference> getConferencesByGroups(List<Long> groupIds) {
        return conferenceRepository.findByGroupIdIn(groupIds);
    }

    /**
     * Generates a join URL for a user to enter the conference.
     * role can be "attendee" (for students) or "moderator" (for trainers/admins).
     */
    public String generateJoinUrl(Long conferenceId, String username, String role) {
        Conference conference = conferenceRepository.findById(conferenceId)
            .orElseThrow(() -> new IllegalArgumentException("Conference not found with id: " + conferenceId));

        // If we already have a BBB URL, return it
        if ("moderator".equals(role) && conference.getBbbModeratorUrl() != null) {
            return conference.getBbbModeratorUrl();
        }
        if ("attendee".equals(role) && conference.getBbbAttendeeUrl() != null) {
            return conference.getBbbAttendeeUrl();
        }

        // Otherwise generate a fresh join URL (if BBB is available)
        String userId = "user_" + conferenceId + "_" + System.currentTimeMillis();
        try {
            return bbbService.getJoinUrl(conference.getMeetingId(), username, role, userId);
        } catch (Exception e) {
            // BBB not available - return placeholder URL
            return "http://bbb.example.com/attendee/" + conference.getMeetingId();
        }
    }

    public Map<String, Object> endConference(Long conferenceId, String moderatorPin) {
        Conference conference = conferenceRepository.findById(conferenceId)
            .orElseThrow(() -> new IllegalArgumentException("Conference not found with id: " + conferenceId));

        Map<String, Object> result;
        try {
            result = bbbService.endMeeting(conference.getMeetingId(), moderatorPin);
        } catch (Exception e) {
            // BBB not available - return fake result
            result = new HashMap<>();
            result.put("turnOffTerminals", true);
            result.put("shutdown", true);
            result.put("end", true);
            result.put("event", "end");
        }
        conference.setStatus(ConferenceStatus.ENDED);
        conferenceRepository.save(conference);
        return result;
    }

    public Map<String, Object> getMeetingInfo(Long conferenceId) {
        Conference conference = conferenceRepository.findById(conferenceId)
            .orElseThrow(() -> new IllegalArgumentException("Conference not found with id: " + conferenceId));

        try {
            return bbbService.getMeetingInfo(conference.getMeetingId());
        } catch (Exception e) {
            // BBB not available - return placeholder info
            Map<String, Object> fakeInfo = new HashMap<>();
            fakeInfo.put("running", conference.getStatus() == ConferenceStatus.RUNNING);
            fakeInfo.put("attendees", 0);
            fakeInfo.put("moderators", 0);
            fakeInfo.put("duration", conference.getDurationMinutes());
            fakeInfo.put("meetingId", conference.getMeetingId());
            return fakeInfo;
        }
    }

    public boolean isBbbServerReachable() {
        return bbbService.isServerReachable();
    }
}