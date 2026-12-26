package com.trainingcenter.entity;

public enum InstallmentStatus {
    PENDING("Pending"),
    PARTIAL("Partial"),
    COMPLETED("Completed"),
    OVERDUE("Overdue");

    private final String label;

    InstallmentStatus(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
