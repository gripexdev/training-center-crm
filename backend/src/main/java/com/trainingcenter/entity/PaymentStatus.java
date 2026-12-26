package com.trainingcenter.entity;

public enum PaymentStatus {
    PENDING("Pending"),
    PARTIAL("Partial"),
    COMPLETED("Completed"),
    REFUNDED("Refunded"),
    CANCELLED("Cancelled");

    private final String label;

    PaymentStatus(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
