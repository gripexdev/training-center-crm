package com.trainingcenter.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "conferences")
public class Conference {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Size(max = 200)
    @Column(name = "title", nullable = false)
    private String title;

    @Column(name = "description", length = 1000)
    private String description;

    @Size(max = 100)
    @Column(name = "meeting_id", unique = true, updatable = false)
    private String meetingId;

    @Column(name = "bbb_meeting_url", length = 500)
    private String bbbMeetingUrl;

    @Column(name = "bbb_attendee_url", length = 500)
    private String bbbAttendeeUrl;

    @Column(name = "bbb_moderator_url", length = 500)
    private String bbbModeratorUrl;

    @Column(name = "group_id")
    private Long groupId;

    @Column(name = "trainer_id")
    private Long trainerId;

    @Column(name = "scheduled_date")
    private LocalDateTime scheduledDate;

    @Column(name = "duration_minutes")
    private Integer durationMinutes;

    @Column(name = "recording_id", length = 255)
    private String recordingId;

    @Column(name = "recording_url", length = 1000)
    private String recordingUrl;

    @Column(name = "status", length = 20, nullable = false)
    @Enumerated(EnumType.STRING)
    private ConferenceStatus status = ConferenceStatus.SCHEDULED;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at", nullable = false)
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (status == null) {
            status = ConferenceStatus.SCHEDULED;
        }
        if (durationMinutes == null) {
            durationMinutes = 60;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
        if (status == null) {
            status = ConferenceStatus.SCHEDULED;
        }
    }

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getMeetingId() { return meetingId; }
    public void setMeetingId(String meetingId) { this.meetingId = meetingId; }

    public String getBbbMeetingUrl() { return bbbMeetingUrl; }
    public void setBbbMeetingUrl(String bbbMeetingUrl) { this.bbbMeetingUrl = bbbMeetingUrl; }

    public String getBbbAttendeeUrl() { return bbbAttendeeUrl; }
    public void setBbbAttendeeUrl(String bbbAttendeeUrl) { this.bbbAttendeeUrl = bbbAttendeeUrl; }

    public String getBbbModeratorUrl() { return bbbModeratorUrl; }
    public void setBbbModeratorUrl(String bbbModeratorUrl) { this.bbbModeratorUrl = bbbModeratorUrl; }

    public Long getGroupId() { return groupId; }
    public void setGroupId(Long groupId) { this.groupId = groupId; }

    public Long getTrainerId() { return trainerId; }
    public void setTrainerId(Long trainerId) { this.trainerId = trainerId; }

    public LocalDateTime getScheduledDate() { return scheduledDate; }
    public void setScheduledDate(LocalDateTime scheduledDate) { this.scheduledDate = scheduledDate; }

    public Integer getDurationMinutes() { return durationMinutes; }
    public void setDurationMinutes(Integer durationMinutes) { this.durationMinutes = durationMinutes; }

    public String getRecordingId() { return recordingId; }
    public void setRecordingId(String recordingId) { this.recordingId = recordingId; }

    public String getRecordingUrl() { return recordingUrl; }
    public void setRecordingUrl(String recordingUrl) { this.recordingUrl = recordingUrl; }

    public ConferenceStatus getStatus() { return status; }
    public void setStatus(ConferenceStatus status) { this.status = status; }

    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }

    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}