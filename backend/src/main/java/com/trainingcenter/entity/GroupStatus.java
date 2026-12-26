package com.trainingcenter.entity;

public enum GroupStatus {
    ACTIVE("Active"),
    COMPLETED("Completed"),
    ARCHIVED("Archived");

    private final String label;

    GroupStatus(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
