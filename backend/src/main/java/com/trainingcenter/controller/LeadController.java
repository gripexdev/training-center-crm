package com.trainingcenter.controller;

import com.trainingcenter.entity.Lead;
import com.trainingcenter.repository.LeadRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/leads")
public class LeadController {

    @Autowired
    private LeadRepository leadRepository;

    @GetMapping("/public")
    public ResponseEntity<List<Lead>> getAllLeads() {
        return ResponseEntity.ok(leadRepository.findAll());
    }

    @GetMapping("/public/{id}")
    public ResponseEntity<Lead> getLeadById(@PathVariable Long id) {
        return leadRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/public")
    public ResponseEntity<Lead> createLead(@RequestBody Lead lead) {
        return ResponseEntity.ok(leadRepository.save(lead));
    }

    @PutMapping("/public/{id}")
    public ResponseEntity<Lead> updateLead(@PathVariable Long id, @RequestBody Lead leadDetails) {
        return leadRepository.findById(id).map(lead -> {
            lead.setFirstName(leadDetails.getFirstName());
            lead.setLastName(leadDetails.getLastName());
            lead.setEmail(leadDetails.getEmail());
            lead.setPhone(leadDetails.getPhone());
            lead.setCompany(leadDetails.getCompany());
            lead.setPosition(leadDetails.getPosition());
            lead.setSource(leadDetails.getSource());
            lead.setStatus(leadDetails.getStatus());
            lead.setAssignedTo(leadDetails.getAssignedTo());
            lead.setFollowUpDate(leadDetails.getFollowUpDate());
            lead.setExpectedConversionDate(leadDetails.getExpectedConversionDate());
            lead.setNotes(leadDetails.getNotes());
            lead.setInteractionHistory(leadDetails.getInteractionHistory());
            lead.setLostReason(leadDetails.getLostReason());
            final Lead updatedLead = leadRepository.save(lead);
            return ResponseEntity.ok(updatedLead);
        }).orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/public/{id}")
    public ResponseEntity<Void> deleteLead(@PathVariable Long id) {
        if (leadRepository.existsById(id)) {
            leadRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }
}