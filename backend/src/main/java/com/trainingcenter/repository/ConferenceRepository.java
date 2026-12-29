package com.trainingcenter.repository;

import com.trainingcenter.entity.Conference;
import com.trainingcenter.entity.ConferenceStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ConferenceRepository extends JpaRepository<Conference, Long> {

    List<Conference> findByTrainerId(Long trainerId);

    List<Conference> findByGroupId(Long groupId);

    List<Conference> findByGroupIdIn(List<Long> groupIds);

    List<Conference> findByStatus(ConferenceStatus status);

    Optional<Conference> findByMeetingId(String meetingId);

    boolean existsByMeetingId(String meetingId);
}