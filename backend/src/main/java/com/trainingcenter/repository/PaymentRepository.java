package com.trainingcenter.repository;

import com.trainingcenter.entity.Payment;
import com.trainingcenter.entity.enums.PaymentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface PaymentRepository extends JpaRepository<Payment, Long> {

    List<Payment> findByStudentId(Long studentId);

    List<Payment> findByLeadId(Long leadId);

    List<Payment> findByRelatedEntityTypeAndRelatedEntityId(String relatedEntityType, Long relatedEntityId);

    List<Payment> findByStatus(PaymentStatus status);
}