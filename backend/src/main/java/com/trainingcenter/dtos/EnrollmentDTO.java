package com.trainingcenter.dtos;

import jakarta.validation.constraints.*;
import java.time.LocalDate;
import java.math.BigDecimal;

public class EnrollmentDTO {

    private Long id;

    private Long studentId;

    private Long courseId;

    private Long groupId;

    private LocalDate enrollmentDate;

    private String status;

    @DecimalMin("0")
    private BigDecimal paidFeesMad;

    @DecimalMin("0")
    private BigDecimal remainingFeesMad;

    private String installmentPlan;

    // Getters and setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public Long getStudentId() { return studentId; }
    public void setStudentId(Long studentId) { this.studentId = studentId; }
    public Long getCourseId() { return courseId; }
    public void setCourseId(Long courseId) { this.courseId = courseId; }
    public Long getGroupId() { return groupId; }
    public void setGroupId(Long groupId) { this.groupId = groupId; }
    public LocalDate getEnrollmentDate() { return enrollmentDate; }
    public void setEnrollmentDate(LocalDate enrollmentDate) { this.enrollmentDate = enrollmentDate; }
    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }
    public BigDecimal getPaidFeesMad() { return paidFeesMad; }
    public void setPaidFeesMad(BigDecimal paidFeesMad) { this.paidFeesMad = paidFeesMad; }
    public BigDecimal getRemainingFeesMad() { return remainingFeesMad; }
    public void setRemainingFeesMad(BigDecimal remainingFeesMad) { this.remainingFeesMad = remainingFeesMad; }
    public String getInstallmentPlan() { return installmentPlan; }
    public void setInstallmentPlan(String installmentPlan) { this.installmentPlan = installmentPlan; }
}