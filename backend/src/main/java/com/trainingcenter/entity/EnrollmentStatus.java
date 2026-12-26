package com.trainingcenter.entity;

public enum EnrollmentStatus {
    ACTIVE("Active"),
    COMPLETED("Completed"),
    WITHDRAWN("Withdrawn"),
    TRANSFERRED("Transferred");

    private final String label;

    EnrollmentStatus(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
