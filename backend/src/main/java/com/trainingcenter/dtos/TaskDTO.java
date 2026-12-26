package com.trainingcenter.dtos;

import jakarta.validation.constraints.*;
import java.time.LocalDate;
import java.math.BigDecimal;

public class TaskDTO {

    private Long id;

    private Long assignedTo;

    @Size(max = 100)
    private String title;

    private String description;

    private String entityType;

    private Long entityId;

    private String status;

    private String priority;

    private LocalDate dueDate;

    private LocalDate completedDate;

    private BigDecimal budgetMad;

    @Size(max = 200)
    private String notes;

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getAssignedTo() { return assignedTo; }
    public void setAssignedTo(Long assignedTo) { this.assignedTo = assignedTo; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public String getEntityType() { return entityType; }
    public void setEntityType(String entityType) { this.entityType = entityType; }
    public Long getEntityId() { return entityId; }
    public void setEntityId(Long entityId) { this.entityId = entityId; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public String getPriority() { return priority; }
    public void setPriority(String priority) { this.priority = priority; }
    public LocalDate getDueDate() { return dueDate; }
    public void setDueDate(LocalDate dueDate) { this.dueDate = dueDate; }
    public LocalDate getCompletedDate() { return completedDate; }
    public void setCompletedDate(LocalDate completedDate) { this.completedDate = completedDate; }
    public BigDecimal getBudgetMad() { return budgetMad; }
    public void setBudgetMad(BigDecimal budgetMad) { this.budgetMad = budgetMad; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
}