package com.trainingcenter.repository;

import com.trainingcenter.entity.Group;
import com.trainingcenter.entity.GroupStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface GroupRepository extends JpaRepository<Group, Long> {

    Page<Group> findAll(Pageable pageable);

    Page<Group> findByCourseId(Long courseId, Pageable pageable);

    Page<Group> findByTrainerId(Long trainerId, Pageable pageable);

    Page<Group> findByStatus(GroupStatus status, Pageable pageable);

    @Query("SELECT g FROM Group g WHERE LOWER(g.name) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(g.description) LIKE LOWER(CONCAT('%', :search, '%'))")
    Page<Group> search(@Param("search") String search, Pageable pageable);
}