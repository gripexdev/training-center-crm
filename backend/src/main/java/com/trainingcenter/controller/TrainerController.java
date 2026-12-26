package com.trainingcenter.controller;

import com.trainingcenter.entity.Trainer;
import com.trainingcenter.repository.TrainerRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/trainers")
public class TrainerController {

    @Autowired
    private TrainerRepository trainerRepository;

    @GetMapping("/public")
    public ResponseEntity<List<Trainer>> getAllTrainers() {
        return ResponseEntity.ok(trainerRepository.findAll());
    }

    @GetMapping("/public/{id}")
    public ResponseEntity<Optional<Trainer>> getTrainerById(@PathVariable Long id) {
        return ResponseEntity.ok(trainerRepository.findById(id));
    }

    @PostMapping("/public")
    public ResponseEntity<Trainer> createTrainer(@RequestBody Trainer trainer) {
        return ResponseEntity.ok(trainerRepository.save(trainer));
    }

    @PutMapping("/public/{id}")
    public ResponseEntity<Trainer> updateTrainer(@PathVariable Long id, @RequestBody Trainer trainerDetails) {
        return trainerRepository.findById(id).map(trainer -> {
            trainer.setFirstName(trainerDetails.getFirstName());
            trainer.setLastName(trainerDetails.getLastName());
            trainer.setEmail(trainerDetails.getEmail());
            trainer.setPhone(trainerDetails.getPhone());
            trainer.setSpecialization(trainerDetails.getSpecialization());
            trainer.setBio(trainerDetails.getBio());
            trainer.setHireDate(trainerDetails.getHireDate());
            trainer.setStatus(trainerDetails.getStatus());
            trainer.setWorkingSchedule(trainerDetails.getWorkingSchedule());
            trainer.setSalaryMad(trainerDetails.getSalaryMad());
            final Trainer updatedTrainer = trainerRepository.save(trainer);
            return ResponseEntity.ok(updatedTrainer);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/public/{id}")
    public ResponseEntity<Void> deleteTrainer(@PathVariable Long id) {
        if (trainerRepository.existsById(id)) {
            trainerRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}