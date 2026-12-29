package com.trainingcenter.service;

import com.trainingcenter.dto.ConferenceDTO;
import com.trainingcenter.entity.Conference;
import com.trainingcenter.entity.ConferenceStatus;
import com.trainingcenter.repository.ConferenceRepository;
import com.trainingcenter.util.EnumUtils;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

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
        // Validate meeting ID uniqueness
        if (conferenceRepository.existsByMeetingId(dto.getMeetingId())) {
            throw new IllegalArgumentException("Meeting ID already exists: " + dto.getMeetingId());
        }

        Conference conference = new Conference();
        conference.setTitle(dto.getTitle());
        conference.setDescription(dto.getDescription());
        conference.setMeetingId(dto.getMeetingId());
        conference.setGroupId(dto.getGroupId() != null ? Long.parseLong(dto.getGroupId()) : null);
        conference.setTrainerId(trainerId);
        conference.setScheduledDate(dto.getScheduledDate());
        conference.setDurationMinutes(dto.getDurationMinutes() != null ? dto.getDurationMinutes() : 60);
        conference.setStatus(EnumUtils.toConferenceStatus(dto.getStatus()));

        // Create meeting in BigBlueButton
        String attendeePin = "1111";
        String moderatorPin = "2222";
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

        // Otherwise generate a fresh join URL
        String userId = "user_" + conferenceId + "_" + System.currentTimeMillis();
        return bbbService.getJoinUrl(conference.getMeetingId(), username, role, userId);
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
}