package com.trainingcenter.repository;

import com.trainingcenter.entity.Lead;
import com.trainingcenter.entity.LeadStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface LeadRepository extends JpaRepository<Lead, Long> {

    Page<Lead> findAll(Pageable pageable);

    Page<Lead> findByStatus(@Param("status") LeadStatus status, Pageable pageable);

    @Query("SELECT l FROM Lead l WHERE LOWER(CONCAT(l.firstName, ' ', l.lastName)) LIKE LOWER(CONCAT('%', :name, '%')) OR LOWER(l.firstName) LIKE LOWER(CONCAT('%', :name, '%')) OR LOWER(l.lastName) LIKE LOWER(CONCAT('%', :name, '%')) OR LOWER(l.email) LIKE LOWER(CONCAT('%', :name, '%'))")
    Page<Lead> search(@Param("name") String name, Pageable pageable);

    @Query("SELECT l FROM Lead l WHERE l.email = :email")
    Optional<Lead> findByEmail(@Param("email") String email);

    Page<Lead> findBySource(@Param("source") String source, Pageable pageable);

    Page<Lead> findByAssignedTo(@Param("userId") Long userId, Pageable pageable);

    @Query("SELECT l FROM Lead l WHERE l.followUpDate <= :date AND l.status != :status")
    Page<Lead> findOverdueFollowUps(@Param("date") LocalDate date, @Param("status") LeadStatus status, Pageable pageable);
}