package com.trainingcenter.controller;

import com.trainingcenter.dto.TaskDTO;
import com.trainingcenter.entity.Priority;
import com.trainingcenter.entity.Task;
import com.trainingcenter.entity.TaskStatus;
import com.trainingcenter.repository.TaskRepository;
import com.trainingcenter.util.EnumUtils;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/tasks")
public class TaskController {

    @Autowired
    private TaskRepository taskRepository;

    @GetMapping("")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<List<Task>> getAllTasks() {
        return ResponseEntity.ok(taskRepository.findAll());
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<Task> getTaskById(@PathVariable Long id) {
        return taskRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PostMapping("")
    public ResponseEntity<Task> createTask(@Valid @RequestBody TaskDTO taskDTO) {
        Task task = mapToEntity(taskDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(taskRepository.save(task));
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PutMapping("/{id}")
    public ResponseEntity<Task> updateTask(@PathVariable Long id, @Valid @RequestBody TaskDTO taskDTO) {
        return taskRepository.findById(id).map(task -> {
            task.setTitle(taskDTO.getTitle());
            task.setDescription(taskDTO.getDescription());
            task.setAssignedTo(taskDTO.getAssignedTo());
            task.setDueDate(taskDTO.getDueDate());
            task.setStatus(EnumUtils.toTaskStatus(taskDTO.getStatus()));
            task.setPriority(EnumUtils.toPriority(taskDTO.getPriority()));
            task.setEntityType(taskDTO.getEntityType());
            task.setEntityId(taskDTO.getEntityId());
            final Task updatedTask = taskRepository.save(task);
            return ResponseEntity.ok(updatedTask);
        }).orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTask(@PathVariable Long id) {
        if (taskRepository.existsById(id)) {
            taskRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    private Task mapToEntity(TaskDTO dto) {
        Task task = new Task();
        task.setTitle(dto.getTitle());
        task.setDescription(dto.getDescription());
        task.setAssignedTo(dto.getAssignedTo());
        task.setDueDate(dto.getDueDate());
        task.setStatus(EnumUtils.toTaskStatus(dto.getStatus()));
        task.setPriority(EnumUtils.toPriority(dto.getPriority()));
        task.setEntityType(dto.getEntityType());
        task.setEntityId(dto.getEntityId());
        return task;
    }
}