package com.trainingcenter.entity;

public enum ConferenceStatus {
    SCHEDULED("Scheduled"),
    RUNNING("Running"),
    ENDED("Ended"),
    CANCELLED("Cancelled");

    private final String label;

    ConferenceStatus(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}