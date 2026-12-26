package com.trainingcenter.repository;

import com.trainingcenter.entity.GroupSession;
import java.time.LocalDate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface GroupSessionRepository extends JpaRepository<GroupSession, Long> {

    List<GroupSession> findByGroupId(Long groupId);

    List<GroupSession> findBySessionDate(LocalDate sessionDate);
}