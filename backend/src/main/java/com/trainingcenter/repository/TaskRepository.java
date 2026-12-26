package com.trainingcenter.repository;

import com.trainingcenter.entity.Task;
import com.trainingcenter.entity.enums.TaskStatus;
import com.trainingcenter.entity.enums.Priority;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {

    List<Task> findByAssignedTo(Long assignedTo);

    List<Task> findByEntityType(String entityType);

    List<Task> findByStatus(TaskStatus status);

    List<Task> findByPriority(Priority priority);
}