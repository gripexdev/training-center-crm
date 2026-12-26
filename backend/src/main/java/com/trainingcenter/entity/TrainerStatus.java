package com.trainingcenter.entity;

public enum TrainerStatus {
    ACTIVE("Active"),
    INACTIVE("Inactive"),
    ON_LEAVE("On Leave"),
    TERMINATED("Terminated");

    private final String label;

    TrainerStatus(String label) {
        this.label = label;
    }

    public String getLabel() {
        return label;
    }
}
