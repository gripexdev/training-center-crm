package com.trainingcenter.dto;

import jakarta.validation.constraints.*;
import java.time.LocalDate;

public class LeadDTO {

    private Long id;

    @NotBlank
    @Size(max = 50)
    private String firstName;

    @NotBlank
    @Size(max = 50)
    private String lastName;

    @NotBlank
    @Email
    @Size(max = 100)
    private String email;

    @Size(max = 20)
    private String phone;

    private String company;

    private String position;

    private String source; // Facebook, Instagram, WhatsApp, Phone, Website

    @NotBlank
    private String status; // NEW, CONTACTED, QUALIFIED, LOST, CONVERTED

    private Long assignedTo;

    private LocalDate followUpDate;

    private LocalDate expectedConversionDate;

    private String notes;

    private String interactionHistory;

    private String lostReason;

    private LocalDate convertedToStudentDate;

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getFirstName() { return firstName; }
    public void setFirstName(String firstName) { this.firstName = firstName; }
    public String getLastName() { return lastName; }
    public void setLastName(String lastName) { this.lastName = lastName; }
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    public String getCompany() { return company; }
    public void setCompany(String company) { this.company = company; }
    public String getPosition() { return position; }
    public void setPosition(String position) { this.position = position; }
    public String getSource() { return source; }
    public void setSource(String source) { this.source = source; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public Long getAssignedTo() { return assignedTo; }
    public void setAssignedTo(Long assignedTo) { this.assignedTo = assignedTo; }
    public LocalDate getFollowUpDate() { return followUpDate; }
    public void setFollowUpDate(LocalDate followUpDate) { this.followUpDate = followUpDate; }
    public LocalDate getExpectedConversionDate() { return expectedConversionDate; }
    public void setExpectedConversionDate(LocalDate expectedConversionDate) { this.expectedConversionDate = expectedConversionDate; }
    public String getNotes() { return notes; }
    public void setNotes(String notes) { this.notes = notes; }
    public String getInteractionHistory() { return interactionHistory; }
    public void setInteractionHistory(String interactionHistory) { this.interactionHistory = interactionHistory; }
    public String getLostReason() { return lostReason; }
    public void setLostReason(String lostReason) { this.lostReason = lostReason; }
    public LocalDate getConvertedToStudentDate() { return convertedToStudentDate; }
    public void setConvertedToStudentDate(LocalDate convertedToStudentDate) { this.convertedToStudentDate = convertedToStudentDate; }
}