package com.trainingcenter.repository;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import com.trainingcenter.entity.Conference;
import com.trainingcenter.entity.ConferenceStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ConferenceRepository extends JpaRepository<Conference, Long> {

    Page<Conference> findAll(Pageable pageable);

    List<Conference> findByTrainerId(Long trainerId);

    List<Conference> findByGroupId(Long groupId);

    List<Conference> findByGroupIdIn(List<Long> groupIds);

    Page<Conference> findByGroupIdIn(List<Long> groupIds, Pageable pageable);

    Page<Conference> findByGroupId(Long groupId, Pageable pageable);

    List<Conference> findByStatus(ConferenceStatus status);

    Optional<Conference> findByMeetingId(String meetingId);

    boolean existsByMeetingId(String meetingId);

    @Query("SELECT c FROM Conference c WHERE LOWER(c.title) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(c.description) LIKE LOWER(CONCAT('%', :search, '%'))")
    Page<Conference> search(@Param("search") String search, Pageable pageable);

    @Query("SELECT c FROM Conference c WHERE c.groupId IN :groupIds AND (LOWER(c.title) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(c.description) LIKE LOWER(CONCAT('%', :search, '%')))")
    Page<Conference> searchByGroupIds(@Param("search") String search, @Param("groupIds") List<Long> groupIds, Pageable pageable);
}