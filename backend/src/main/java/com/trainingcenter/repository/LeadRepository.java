package com.trainingcenter.repository;

import com.trainingcenter.entity.Lead;
import com.trainingcenter.entity.LeadStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Repository
public interface LeadRepository extends JpaRepository<Lead, Long> {

    @Query("SELECT l FROM Lead l WHERE l.status = :status")
    List<Lead> findByStatus(@Param("status") LeadStatus status);

    @Query("SELECT l FROM Lead l WHERE l.firstName LIKE :name OR l.lastName LIKE :name")
    List<Lead> searchByName(@Param("name") String name);

    @Query("SELECT l FROM Lead l WHERE l.email = :email")
    Optional<Lead> findByEmail(@Param("email") String email);

    @Query("SELECT l FROM Lead l WHERE l.source = :source")
    List<Lead> findBySource(@Param("source") String source);

    @Query("SELECT l FROM Lead l WHERE l.assignedTo = :userId")
    List<Lead> findByAssignedTo(@Param("userId") Long userId);

    @Query("SELECT l FROM Lead l WHERE l.followUpDate <= :date AND l.status != :status")
    List<Lead> findOverdueFollowUps(@Param("date") LocalDate date, @Param("status") LeadStatus status);
}