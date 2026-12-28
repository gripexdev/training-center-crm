package com.trainingcenter.util;

import com.trainingcenter.entity.*;

/**
 * Utility class for converting String values to their corresponding Enum types.
 * Handles case-insensitive matching and returns defaults for null/empty values.
 */
public class EnumUtils {

    public static Priority toPriority(String value) {
        if (value == null || value.trim().isEmpty()) {
            return Priority.MEDIUM;
        }
        try {
            return Priority.valueOf(value.toUpperCase().replace("-", "_"));
        } catch (IllegalArgumentException e) {
            return Priority.MEDIUM;
        }
    }

    public static TaskStatus toTaskStatus(String value) {
        if (value == null || value.trim().isEmpty()) {
            return TaskStatus.OPEN;
        }
        try {
            return TaskStatus.valueOf(value.toUpperCase().replace("-", "_"));
        } catch (IllegalArgumentException e) {
            return TaskStatus.OPEN;
        }
    }

    public static EnrollmentStatus toEnrollmentStatus(String value) {
        if (value == null || value.trim().isEmpty()) {
            return EnrollmentStatus.ACTIVE;
        }
        try {
            return EnrollmentStatus.valueOf(value.toUpperCase().replace("-", "_"));
        } catch (IllegalArgumentException e) {
            return EnrollmentStatus.ACTIVE;
        }
    }

    public static GroupStatus toGroupStatus(String value) {
        if (value == null || value.trim().isEmpty()) {
            return GroupStatus.ACTIVE;
        }
        try {
            return GroupStatus.valueOf(value.toUpperCase().replace("-", "_"));
        } catch (IllegalArgumentException e) {
            return GroupStatus.ACTIVE;
        }
    }

    public static PaymentStatus toPaymentStatus(String value) {
        if (value == null || value.trim().isEmpty()) {
            return PaymentStatus.PENDING;
        }
        try {
            return PaymentStatus.valueOf(value.toUpperCase().replace("-", "_"));
        } catch (IllegalArgumentException e) {
            return PaymentStatus.PENDING;
        }
    }

    public static AttendanceStatus toAttendanceStatus(String value) {
        if (value == null || value.trim().isEmpty()) {
            return AttendanceStatus.PRESENT;
        }
        try {
            return AttendanceStatus.valueOf(value.toUpperCase().replace("-", "_"));
        } catch (IllegalArgumentException e) {
            return AttendanceStatus.PRESENT;
        }
    }

    public static LeadStatus toLeadStatus(String value) {
        if (value == null || value.trim().isEmpty()) {
            return LeadStatus.NEW;
        }
        try {
            return LeadStatus.valueOf(value.toUpperCase().replace("-", "_"));
        } catch (IllegalArgumentException e) {
            return LeadStatus.NEW;
        }
    }

    public static PaymentMethod toPaymentMethod(String value) {
        if (value == null || value.trim().isEmpty()) {
            return PaymentMethod.CASH;
        }
        try {
            return PaymentMethod.valueOf(value.toUpperCase().replace("-", "_"));
        } catch (IllegalArgumentException e) {
            return PaymentMethod.CASH;
        }
    }

    public static TrainerStatus toTrainerStatus(String value) {
        if (value == null || value.trim().isEmpty()) {
            return TrainerStatus.ACTIVE;
        }
        try {
            return TrainerStatus.valueOf(value.toUpperCase().replace("-", "_"));
        } catch (IllegalArgumentException e) {
            return TrainerStatus.ACTIVE;
        }
    }

    public static CourseStatus toCourseStatus(String value) {
        if (value == null || value.trim().isEmpty()) {
            return CourseStatus.ACTIVE;
        }
        try {
            return CourseStatus.valueOf(value.toUpperCase().replace("-", "_"));
        } catch (IllegalArgumentException e) {
            return CourseStatus.ACTIVE;
        }
    }

    public static StudentStatus toStudentStatus(String value) {
        if (value == null || value.trim().isEmpty()) {
            return StudentStatus.ACTIVE;
        }
        try {
            return StudentStatus.valueOf(value.toUpperCase().replace("-", "_"));
        } catch (IllegalArgumentException e) {
            return StudentStatus.ACTIVE;
        }
    }

    public static ConferenceStatus toConferenceStatus(String value) {
        if (value == null || value.trim().isEmpty()) {
            return ConferenceStatus.SCHEDULED;
        }
        try {
            return ConferenceStatus.valueOf(value.toUpperCase().replace("-", "_"));
        } catch (IllegalArgumentException e) {
            return ConferenceStatus.SCHEDULED;
        }
    }

    private EnumUtils() {
        // Utility class - prevent instantiation
    }
}