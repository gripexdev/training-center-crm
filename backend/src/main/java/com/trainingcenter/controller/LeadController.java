package com.trainingcenter.controller;

import com.trainingcenter.dto.LeadDTO;
import com.trainingcenter.dto.PaginatedResponse;
import com.trainingcenter.entity.Lead;
import com.trainingcenter.entity.LeadStatus;
import com.trainingcenter.repository.LeadRepository;
import com.trainingcenter.util.EnumUtils;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/leads")
public class LeadController {

    @Autowired
    private LeadRepository leadRepository;

    @GetMapping("")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'LEAD')")
    public ResponseEntity<PaginatedResponse<Lead>> getAllLeads(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "createdAt") String sort,
            @RequestParam(defaultValue = "desc") String direction,
            @RequestParam(required = false) String search) {
        Sort.Direction dir = direction.equalsIgnoreCase("asc") ? Sort.Direction.ASC : Sort.Direction.DESC;
        Pageable pageable = PageRequest.of(page, size, Sort.by(dir, sort));
        Page<Lead> leads;
        if (search != null && !search.isEmpty()) {
            leads = leadRepository.search(search, pageable);
        } else {
            leads = leadRepository.findAll(pageable);
        }
        return ResponseEntity.ok(PaginatedResponse.from(leads));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'LEAD')")
    public ResponseEntity<Lead> getLeadById(@PathVariable Long id) {
        return leadRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PostMapping("")
    public ResponseEntity<Lead> createLead(@Valid @RequestBody LeadDTO leadDTO) {
        Lead lead = mapToEntity(leadDTO);
        return ResponseEntity.status(HttpStatus.CREATED).body(leadRepository.save(lead));
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @PutMapping("/{id}")
    public ResponseEntity<Lead> updateLead(@PathVariable Long id, @Valid @RequestBody LeadDTO leadDTO) {
        return leadRepository.findById(id).map(lead -> {
            lead.setFirstName(leadDTO.getFirstName());
            lead.setLastName(leadDTO.getLastName());
            lead.setEmail(leadDTO.getEmail());
            lead.setPhone(leadDTO.getPhone());
            lead.setCompany(leadDTO.getCompany());
            lead.setPosition(leadDTO.getPosition());
            lead.setSource(leadDTO.getSource());
            lead.setStatus(EnumUtils.toLeadStatus(leadDTO.getStatus()));
            lead.setAssignedTo(leadDTO.getAssignedTo());
            lead.setFollowUpDate(leadDTO.getFollowUpDate());
            lead.setExpectedConversionDate(leadDTO.getExpectedConversionDate());
            lead.setNotes(leadDTO.getNotes());
            lead.setInteractionHistory(leadDTO.getInteractionHistory());
            lead.setLostReason(leadDTO.getLostReason());
            final Lead updatedLead = leadRepository.save(lead);
            return ResponseEntity.ok(updatedLead);
        }).orElse(ResponseEntity.notFound().build());
    }

    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER')")
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteLead(@PathVariable Long id) {
        if (leadRepository.existsById(id)) {
            leadRepository.deleteById(id);
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    private Lead mapToEntity(LeadDTO dto) {
        Lead lead = new Lead();
        lead.setFirstName(dto.getFirstName());
        lead.setLastName(dto.getLastName());
        lead.setEmail(dto.getEmail());
        lead.setPhone(dto.getPhone());
        lead.setCompany(dto.getCompany());
        lead.setPosition(dto.getPosition());
        lead.setSource(dto.getSource());
        lead.setStatus(EnumUtils.toLeadStatus(dto.getStatus()));
        lead.setAssignedTo(dto.getAssignedTo());
        lead.setFollowUpDate(dto.getFollowUpDate());
        lead.setExpectedConversionDate(dto.getExpectedConversionDate());
        lead.setNotes(dto.getNotes());
        lead.setInteractionHistory(dto.getInteractionHistory());
        lead.setLostReason(dto.getLostReason());
        return lead;
    }
}