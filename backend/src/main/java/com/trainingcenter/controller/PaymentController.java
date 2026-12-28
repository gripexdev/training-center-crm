package com.trainingcenter.controller;

import com.trainingcenter.dto.PaymentDTO;
import com.trainingcenter.entity.Payment;
import com.trainingcenter.entity.PaymentMethod;
import com.trainingcenter.entity.PaymentStatus;
import com.trainingcenter.repository.PaymentRepository;
import com.trainingcenter.util.EnumUtils;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    @Autowired
    private PaymentRepository paymentRepository;

    @GetMapping("")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<List<Payment>> getAllPayments() {
        return ResponseEntity.ok(paymentRepository.findAll());
    }

    @GetMapping("/student/{studentId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'STUDENT')")
    public ResponseEntity<List<Payment>> getPaymentsByStudentId(@PathVariable Long studentId) {
        return ResponseEntity.ok(paymentRepository.findByStudentId(studentId));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    public ResponseEntity<Payment> getPaymentById(@PathVariable Long id) {
        return paymentRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PostMapping("")
    public ResponseEntity<Payment> createPayment(@Valid @RequestBody PaymentDTO paymentDTO) {
        Payment payment = mapToEntity(paymentDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(paymentRepository.save(payment));
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PutMapping("/{id}")
    public ResponseEntity<Payment> updatePayment(@PathVariable Long id, @Valid @RequestBody PaymentDTO paymentDTO) {
        return paymentRepository.findById(id).map(payment -> {
            payment.setStudentId(paymentDTO.getStudentId());
            payment.setLeadId(paymentDTO.getLeadId());
            payment.setRelatedEntityType(paymentDTO.getRelatedEntityType());
            payment.setRelatedEntityId(paymentDTO.getRelatedEntityId());
            payment.setAmountMad(paymentDTO.getAmountMad());
            payment.setPaymentMethod(EnumUtils.toPaymentMethod(paymentDTO.getPaymentMethod()));
            payment.setPaymentDate(paymentDTO.getPaymentDate());
            payment.setDueDate(paymentDTO.getDueDate());
            payment.setDescription(paymentDTO.getDescription());
            payment.setReceiptNumber(paymentDTO.getReceiptNumber());
            payment.setStatus(EnumUtils.toPaymentStatus(paymentDTO.getStatus()));
            payment.setTransactionId(paymentDTO.getTransactionId());
            final Payment updatedPayment = paymentRepository.save(payment);
            return ResponseEntity.ok(updatedPayment);
        }).orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePayment(@PathVariable Long id) {
        if (paymentRepository.existsById(id)) {
            paymentRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    private Payment mapToEntity(PaymentDTO dto) {
        Payment payment = new Payment();
        payment.setStudentId(dto.getStudentId());
        payment.setLeadId(dto.getLeadId());
        payment.setRelatedEntityType(dto.getRelatedEntityType());
        payment.setRelatedEntityId(dto.getRelatedEntityId());
        payment.setAmountMad(dto.getAmountMad());
        payment.setPaymentMethod(EnumUtils.toPaymentMethod(dto.getPaymentMethod()));
        payment.setPaymentDate(dto.getPaymentDate());
        payment.setDueDate(dto.getDueDate());
        payment.setDescription(dto.getDescription());
        payment.setReceiptNumber(dto.getReceiptNumber());
        payment.setStatus(EnumUtils.toPaymentStatus(dto.getStatus()));
        payment.setTransactionId(dto.getTransactionId());
        return payment;
    }
}