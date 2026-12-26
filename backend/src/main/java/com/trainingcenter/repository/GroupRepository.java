package com.trainingcenter.repository;

import com.trainingcenter.entity.Group;
import com.trainingcenter.entity.enums.GroupStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface GroupRepository extends JpaRepository<Group, Long> {

    List<Group> findByCourseId(Long courseId);

    List<Group> findByTrainerId(Long trainerId);

    List<Group> findByStatus(GroupStatus status);
}