package com.trainingcenter.repository;

import com.trainingcenter.entity.Attendance;
import java.time.LocalDate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    Optional<Attendance> findByStudentIdAndGroupIdAndSessionDate(Long studentId, Long groupId, LocalDate sessionDate);

    List<Attendance> findByStudentId(Long studentId);
}