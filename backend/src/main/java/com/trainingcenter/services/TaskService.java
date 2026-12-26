package com.trainingcenter.services;

import com.trainingcenter.dtos.TaskDTO;
import java.util.List;

public interface TaskService {

    TaskDTO createTask(TaskDTO taskDTO);

    TaskDTO getTaskById(Long id);

    List<TaskDTO> getAllTasks();

    List<TaskDTO> getTasksByEntity(Long entityId, String entityType);

    TaskDTO updateTaskStatus(Long id, String status);

    void deleteTask(Long id);
}