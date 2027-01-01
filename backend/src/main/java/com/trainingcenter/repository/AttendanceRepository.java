package com.trainingcenter.repository;

import com.trainingcenter.entity.Attendance;
import java.time.LocalDate;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface AttendanceRepository extends JpaRepository<Attendance, Long> {

    Optional<Attendance> findByStudentIdAndGroupIdAndSessionDate(Long studentId, Long groupId, LocalDate sessionDate);

    Page<Attendance> findAll(Pageable pageable);

    Page<Attendance> findByStudentId(Long studentId, Pageable pageable);

    @Query("SELECT a FROM Attendance a JOIN a.student s JOIN a.group g WHERE LOWER(CONCAT(s.firstName, ' ', s.lastName)) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(s.email) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(g.name) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(a.status) LIKE LOWER(CONCAT('%', :search, '%')) OR CAST(a.sessionDate AS string) LIKE LOWER(CONCAT('%', :search, '%'))")
    Page<Attendance> search(@Param("search") String search, Pageable pageable);
}