package com.trainingcenter.repository;

import com.trainingcenter.entity.Task;
import com.trainingcenter.entity.TaskStatus;
import com.trainingcenter.entity.Priority;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

    Page<Task> findAll(Pageable pageable);

    Page<Task> findByAssignedTo(Long assignedTo, Pageable pageable);

    Page<Task> findByEntityType(String entityType, Pageable pageable);

    Page<Task> findByStatus(TaskStatus status, Pageable pageable);

    Page<Task> findByPriority(Priority priority, Pageable pageable);

    @Query("SELECT t FROM Task t WHERE LOWER(t.title) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(t.description) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(t.descriptionArabic) LIKE LOWER(CONCAT('%', :search, '%'))")
    Page<Task> search(@Param("search") String search, Pageable pageable);
}