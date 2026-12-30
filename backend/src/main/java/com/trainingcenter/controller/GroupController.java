package com.trainingcenter.controller;

import com.trainingcenter.dto.GroupDTO;
import com.trainingcenter.entity.Group;
import com.trainingcenter.entity.GroupStatus;
import com.trainingcenter.entity.Trainer;
import com.trainingcenter.repository.GroupRepository;
import com.trainingcenter.repository.TrainerRepository;
import com.trainingcenter.util.EnumUtils;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/groups")
public class GroupController {

    @Autowired
    private GroupRepository groupRepository;

    @Autowired
    private TrainerRepository trainerRepository;

    @GetMapping("")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<List<Group>> getAllGroups() {
        return ResponseEntity.ok(groupRepository.findAll());
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<Group> getGroupById(@PathVariable Long id) {
        return groupRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PostMapping("")
    public ResponseEntity<Group> createGroup(@Valid @RequestBody GroupDTO groupDTO) {
        Group group = mapToEntity(groupDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(groupRepository.save(group));
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PutMapping("/{id}")
    public ResponseEntity<Group> updateGroup(@PathVariable Long id, @Valid @RequestBody GroupDTO groupDTO) {
        return groupRepository.findById(id).map(group -> {
            group.setName(groupDTO.getName());
            group.setDescription(groupDTO.getDescription());
            group.setCourseId(groupDTO.getCourseId());
            if (groupDTO.getTrainerId() != null) {
                Optional<Trainer> trainerOpt = trainerRepository.findById(groupDTO.getTrainerId());
                trainerOpt.ifPresent(trainer -> group.setTrainerId(trainer.getId()));
            }
            group.setStartDate(groupDTO.getStartDate());
            group.setEndDate(groupDTO.getEndDate());
            group.setWeeklySchedule(groupDTO.getWeeklySchedule());
            group.setClassroom(groupDTO.getClassroom());
            group.setCapacity(groupDTO.getCapacity());
            group.setCurrentStudents(groupDTO.getCurrentStudents());
            group.setStatus(EnumUtils.toGroupStatus(groupDTO.getStatus()));
            final Group updatedGroup = groupRepository.save(group);
            return ResponseEntity.ok(updatedGroup);
        }).orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteGroup(@PathVariable Long id) {
        if (groupRepository.existsById(id)) {
            groupRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    private Group mapToEntity(GroupDTO dto) {
        Group group = new Group();
        group.setName(dto.getName());
        group.setDescription(dto.getDescription());
        group.setCourseId(dto.getCourseId());
        if (dto.getTrainerId() != null) {
            Optional<Trainer> trainerOpt = trainerRepository.findById(dto.getTrainerId());
            trainerOpt.ifPresent(trainer -> group.setTrainerId(trainer.getId()));
        }
        group.setStartDate(dto.getStartDate());
        group.setEndDate(dto.getEndDate());
        group.setWeeklySchedule(dto.getWeeklySchedule());
        group.setClassroom(dto.getClassroom());
        group.setCapacity(dto.getCapacity());
        group.setCurrentStudents(dto.getCurrentStudents());
        group.setStatus(EnumUtils.toGroupStatus(dto.getStatus()));
        return group;
    }
}