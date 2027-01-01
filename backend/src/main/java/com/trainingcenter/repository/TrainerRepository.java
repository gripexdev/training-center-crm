package com.trainingcenter.repository;

import com.trainingcenter.entity.Trainer;
import com.trainingcenter.entity.TrainerStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface TrainerRepository extends JpaRepository<Trainer, Long> {

    Page<Trainer> findAll(Pageable pageable);

    Page<Trainer> findByStatus(TrainerStatus status, Pageable pageable);

    @Query("SELECT t FROM Trainer t WHERE LOWER(t.firstName) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(t.lastName) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(t.email) LIKE LOWER(CONCAT('%', :search, '%'))")
    Page<Trainer> search(@Param("search") String search, Pageable pageable);

    Optional<Trainer> findByEmail(String email);
}