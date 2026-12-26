package com.trainingcenter.repository;

import com.trainingcenter.entity.Installment;
import com.trainingcenter.entity.enums.InstallmentStatus;
import java.time.LocalDate;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface InstallmentRepository extends JpaRepository<Installment, Long> {

    List<Installment> findByPaymentId(Long paymentId);

    List<Installment> findByDueDate(LocalDate dueDate);

    List<Installment> findByStatus(InstallmentStatus status);
}