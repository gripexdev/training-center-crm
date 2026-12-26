package com.trainingcenter.repository;

import com.trainingcenter.entity.TaskNote;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface TaskNoteRepository extends JpaRepository<TaskNote, Long> {

    List<TaskNote> findByTaskId(Long taskId);
}