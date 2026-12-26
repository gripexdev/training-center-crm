package com.trainingcenter.entity;

public enum LeadStatus {
    NEW("New"),
    CONTACTED("Contacted"),
    INTERESTED("Interested"),
    MEETING_SCHEDULED("Meeting Scheduled"),
    REGISTRATION_PENDING("Registration Pending"),
    ENROLLED("Enrolled"),
    LOST("Lost");

    private final String label;

    LeadStatus(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
