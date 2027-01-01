package com.trainingcenter.controller;

import com.trainingcenter.dto.TrainerDTO;
import com.trainingcenter.dto.PaginatedResponse;
import com.trainingcenter.entity.Trainer;
import com.trainingcenter.entity.TrainerStatus;
import com.trainingcenter.repository.TrainerRepository;
import com.trainingcenter.util.EnumUtils;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/trainers")
public class TrainerController {

    @Autowired
    private TrainerRepository trainerRepository;

    @GetMapping("")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<PaginatedResponse<Trainer>> getAllTrainers(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "lastName") String sort,
            @RequestParam(defaultValue = "asc") String direction,
            @RequestParam(required = false) String search) {
        Sort.Direction dir = direction.equalsIgnoreCase("asc") ? Sort.Direction.ASC : Sort.Direction.DESC;
        Pageable pageable = PageRequest.of(page, size, Sort.by(dir, sort));
        Page<Trainer> trainers;
        if (search != null && !search.isEmpty()) {
            trainers = trainerRepository.search(search, pageable);
        } else {
            trainers = trainerRepository.findAll(pageable);
        }
        return ResponseEntity.ok(PaginatedResponse.from(trainers));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<Trainer> getTrainerById(@PathVariable Long id) {
        return trainerRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/by-email")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<Trainer> getTrainerByEmail(@RequestParam String email) {
        return trainerRepository.findByEmail(email)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PostMapping("")
    public ResponseEntity<Trainer> createTrainer(@Valid @RequestBody TrainerDTO trainerDTO) {
        Trainer trainer = mapToEntity(trainerDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(trainerRepository.save(trainer));
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PutMapping("/{id}")
    public ResponseEntity<Trainer> updateTrainer(@PathVariable Long id, @Valid @RequestBody TrainerDTO trainerDTO) {
        return trainerRepository.findById(id).map(trainer -> {
            trainer.setFirstName(trainerDTO.getFirstName());
            trainer.setLastName(trainerDTO.getLastName());
            trainer.setEmail(trainerDTO.getEmail());
            trainer.setPhone(trainerDTO.getPhone());
            trainer.setSpecialization(trainerDTO.getSpecialization());
            trainer.setBio(trainerDTO.getBio());
            trainer.setHireDate(trainerDTO.getHireDate());
            trainer.setStatus(EnumUtils.toTrainerStatus(trainerDTO.getStatus()));
            trainer.setWorkingSchedule(trainerDTO.getWorkingSchedule());
            trainer.setSalaryMad(trainerDTO.getSalaryMad());
            final Trainer updatedTrainer = trainerRepository.save(trainer);
            return ResponseEntity.ok(updatedTrainer);
        }).orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTrainer(@PathVariable Long id) {
        if (trainerRepository.existsById(id)) {
            trainerRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    private Trainer mapToEntity(TrainerDTO dto) {
        Trainer trainer = new Trainer();
        trainer.setFirstName(dto.getFirstName());
        trainer.setLastName(dto.getLastName());
        trainer.setEmail(dto.getEmail());
        trainer.setPhone(dto.getPhone());
        trainer.setSpecialization(dto.getSpecialization());
        trainer.setBio(dto.getBio());
        trainer.setHireDate(dto.getHireDate());
        trainer.setStatus(EnumUtils.toTrainerStatus(dto.getStatus()));
        trainer.setWorkingSchedule(dto.getWorkingSchedule());
        trainer.setSalaryMad(dto.getSalaryMad());
        return trainer;
    }
}