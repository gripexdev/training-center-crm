package com.trainingcenter.controllers;

import com.trainingcenter.dtos.TaskDTO;
import com.trainingcenter.services.TaskService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.Parameter;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/tasks")
@RequiredArgsConstructor
@Tag(name = "Tasks", description = "Task and follow-up management")
public class TaskController {

    private final TaskService taskService;

    @GetMapping("/entity/{entityType}/{entityId}")
    @Operation(summary = "Get tasks for an entity")
    @ApiResponse(responseCode = "200", description = "List of tasks retrieved successfully",
            content = { @Content(schema = @Schema(implementation = TaskDTO.class)) })
    public List<TaskDTO> getTasksByEntity(
            @Parameter(description = "Entity type (student, course, group, etc.)", required = true)
            @PathVariable String entityType,
            @Parameter(description = "Entity ID", required = true)
            @PathVariable Long entityId) {
        return taskService.getTasksByEntity(entityId, entityType);
    }

    @GetMapping
    @Operation(summary = "Get all tasks")
    @ApiResponse(responseCode = "200", description = "List of all tasks retrieved successfully",
            content = { @Content(schema = @Schema(implementation = TaskDTO.class)) })
    public List<TaskDTO> getAllTasks() {
        return taskService.getAllTasks();
    }

    @GetMapping("/{id}")
    @Operation(summary = "Get task by ID")
    @ApiResponse(responseCode = "200", description = "Task retrieved successfully",
            content = { @Content(schema = @Schema(implementation = TaskDTO.class)) })
    public TaskDTO getTaskById(@Parameter(description = "Task ID", required = true) @PathVariable Long id) {
        return taskService.getTaskById(id);
    }

    @PostMapping
    @Operation(summary = "Create task")
    @ApiResponse(responseCode = "201", description = "Task created successfully",
            content = { @Content(schema = @Schema(implementation = TaskDTO.class)) })
    public TaskDTO createTask(@Valid @RequestBody TaskDTO taskDTO) {
        return taskService.createTask(taskDTO);
    }

    @PutMapping("/{id}/status")
    @Operation(summary = "Update task status")
    @ApiResponse(responseCode = "200", description = "Task status updated successfully",
            content = { @Content(schema = @Schema(implementation = TaskDTO.class)) })
    public TaskDTO updateTaskStatus(@Parameter(description = "Task ID", required = true) @PathVariable Long id,
                                    @Parameter(description = "New status", required = true)
                                    @RequestBody String status) {
        return taskService.updateTaskStatus(id, status);
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "Delete task")
    @ApiResponse(responseCode = "204", description = "Task deleted successfully")
    public ResponseEntity<Void> deleteTask(@Parameter(description = "Task ID", required = true) @PathVariable Long id) {
        taskService.deleteTask(id);
        return ResponseEntity.noContent().build();
    }
}