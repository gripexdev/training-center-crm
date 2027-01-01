package com.trainingcenter.repository;

import com.trainingcenter.entity.Payment;
import com.trainingcenter.entity.PaymentStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {

    Page<Payment> findAll(Pageable pageable);

    Page<Payment> findByStudentId(Long studentId, Pageable pageable);

    Page<Payment> findByLeadId(Long leadId, Pageable pageable);

    Page<Payment> findByRelatedEntityTypeAndRelatedEntityId(String relatedEntityType, Long relatedEntityId, Pageable pageable);

    Page<Payment> findByStatus(PaymentStatus status, Pageable pageable);

    @Query("SELECT p FROM Payment p LEFT JOIN p.student s WHERE p.paymentMethod LIKE CONCAT('%', :search, '%') OR LOWER(p.description) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(p.receiptNumber) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(s.firstName) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(s.lastName) LIKE LOWER(CONCAT('%', :search, '%')) OR LOWER(s.email) LIKE LOWER(CONCAT('%', :search, '%')) OR CAST(p.amountMad AS STRING) LIKE CONCAT('%', :search, '%')")
    Page<Payment> search(@Param("search") String search, Pageable pageable);
}