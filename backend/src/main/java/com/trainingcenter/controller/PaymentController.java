package com.trainingcenter.controller;

import com.trainingcenter.entity.Payment;
import com.trainingcenter.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/payments")
public class PaymentController {

    @Autowired
    private PaymentRepository paymentRepository;

    @GetMapping("/public")
    public ResponseEntity<List<Payment>> getAllPayments() {
        return ResponseEntity.ok(paymentRepository.findAll());
    }

    @GetMapping("/public/{id}")
    public ResponseEntity<Payment> getPaymentById(@PathVariable Long id) {
        return paymentRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/public")
    public ResponseEntity<Payment> createPayment(@RequestBody Payment payment) {
        return ResponseEntity.ok(paymentRepository.save(payment));
    }

    @PutMapping("/public/{id}")
    public ResponseEntity<Payment> updatePayment(@PathVariable Long id, @RequestBody Payment paymentDetails) {
        return paymentRepository.findById(id).map(payment -> {
            payment.setStudentId(paymentDetails.getStudentId());
            payment.setLeadId(paymentDetails.getLeadId());
            payment.setRelatedEntityType(paymentDetails.getRelatedEntityType());
            payment.setRelatedEntityId(paymentDetails.getRelatedEntityId());
            payment.setAmountMad(paymentDetails.getAmountMad());
            payment.setPaymentMethod(paymentDetails.getPaymentMethod());
            payment.setPaymentDate(paymentDetails.getPaymentDate());
            payment.setDueDate(paymentDetails.getDueDate());
            payment.setDescription(paymentDetails.getDescription());
            payment.setReceiptNumber(paymentDetails.getReceiptNumber());
            payment.setStatus(paymentDetails.getStatus());
            payment.setTransactionId(paymentDetails.getTransactionId());
            final Payment updatedPayment = paymentRepository.save(payment);
            return ResponseEntity.ok(updatedPayment);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/public/{id}")
    public ResponseEntity<Void> deletePayment(@PathVariable Long id) {
        if (paymentRepository.existsById(id)) {
            paymentRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}