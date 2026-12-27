package com.trainingcenter.entity;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

@Entity
@Table(name = "trainers")
public class Trainer {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @NotBlank
    @Size(max = 100)
    @Column(name = "first_name", nullable = false)
    private String firstName;

    @NotBlank
    @Size(max = 100)
    @Column(name = "last_name", nullable = false)
    private String lastName;

    @Size(max = 100)
    @Column(name = "email")
    private String email;

    @Size(max = 20)
    @Column(name = "phone")
    private String phone;

    @Column(name = "specialization")
    private String specialization;

    @Column(name = "bio")
    private String bio;

    @Column(name = "profile_photo_url")
    private String profilePhotoUrl;

    @Column(name = "hire_date")
    private LocalDate hireDate;

    @Column(name = "status", length = 20)
    @Enumerated(EnumType.STRING)
    private TrainerStatus status = TrainerStatus.ACTIVE;

    @Column(name = "working_schedule")
    private String workingSchedule; // JSON format

    @Column(name = "salary_mad", precision = 12, scale = 2)
    private BigDecimal salaryMad;

    @Column(name = "created_at", nullable = false, updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @JsonIgnore
    @OneToMany(mappedBy = "assignedTrainer", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private Set<Course> assignedCourses = new HashSet<>();

    @JsonIgnore
    @OneToMany(mappedBy = "assignedTrainer", cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    private Set<Group> assignedGroups = new HashSet<>();

    @PrePersist
    protected void onCreate() {
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
        if (status == null) {
            status = TrainerStatus.ACTIVE;
        }
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }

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
    public String getSpecialization() { return specialization; }
    public void setSpecialization(String specialization) { this.specialization = specialization; }
    public String getBio() { return bio; }
    public void setBio(String bio) { this.bio = bio; }
    public String getProfilePhotoUrl() { return profilePhotoUrl; }
    public void setProfilePhotoUrl(String profilePhotoUrl) { this.profilePhotoUrl = profilePhotoUrl; }
    public LocalDate getHireDate() { return hireDate; }
    public void setHireDate(LocalDate hireDate) { this.hireDate = hireDate; }
    public TrainerStatus getStatus() { return status; }
    public void setStatus(TrainerStatus status) { this.status = status; }
    public String getWorkingSchedule() { return workingSchedule; }
    public void setWorkingSchedule(String workingSchedule) { this.workingSchedule = workingSchedule; }
    public BigDecimal getSalaryMad() { return salaryMad; }
    public void setSalaryMad(BigDecimal salaryMad) { this.salaryMad = salaryMad; }
    public LocalDateTime getCreatedAt() { return createdAt; }
    public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
    public LocalDateTime getUpdatedAt() { return updatedAt; }
    public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
    public Set<Course> getAssignedCourses() { return assignedCourses; }
    public void setAssignedCourses(Set<Course> assignedCourses) { this.assignedCourses = assignedCourses; }
    public Set<Group> getAssignedGroups() { return assignedGroups; }
    public void setAssignedGroups(Set<Group> assignedGroups) { this.assignedGroups = assignedGroups; }
}
