package com.trainingcenter.controller;

import com.trainingcenter.entity.CourseSection;
import com.trainingcenter.entity.CourseSectionItem;
import com.trainingcenter.repository.CourseSectionItemRepository;
import com.trainingcenter.repository.CourseSectionRepository;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.*;

@RestController
@RequestMapping("/api/course-sections")
public class CourseSectionController {

    @Autowired
    private CourseSectionRepository sectionRepository;

    @Autowired
    private CourseSectionItemRepository itemRepository;

    private static final String UPLOAD_DIR = "uploads/";

    // Get all sections for a course (with sorted items)
    @GetMapping("/course/{courseId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER', 'STUDENT')")
    public ResponseEntity<List<CourseSection>> getSectionsByCourse(@PathVariable Long courseId) {
        List<CourseSection> sections = sectionRepository.findByCourseIdOrderByDisplayOrderAscIdAsc(courseId);
        return ResponseEntity.ok(sections);
    }

    // Create a new section
    @PostMapping("")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER')")
    public ResponseEntity<CourseSection> createSection(@Valid @RequestBody CourseSection section) {
        CourseSection saved = sectionRepository.save(section);
        return ResponseEntity.status(HttpStatus.CREATED).body(saved);
    }

    // Update section
    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER')")
    public ResponseEntity<CourseSection> updateSection(@PathVariable Long id, @RequestBody CourseSection sectionDetails) {
        return sectionRepository.findById(id).map(section -> {
            section.setTitle(sectionDetails.getTitle());
            section.setDescription(sectionDetails.getDescription());
            if (sectionDetails.getDisplayOrder() != null) {
                section.setDisplayOrder(sectionDetails.getDisplayOrder());
            }
            CourseSection updated = sectionRepository.save(section);
            return ResponseEntity.ok(updated);
        }).orElse(ResponseEntity.notFound().build());
    }

    // Delete section
    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER')")
    public ResponseEntity<Void> deleteSection(@PathVariable Long id) {
        if (!sectionRepository.existsById(id)) {
            return ResponseEntity.notFound().build();
        }
        sectionRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // Create item inside section
    @PostMapping("/{sectionId}/items")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER')")
    public ResponseEntity<CourseSectionItem> createSectionItem(@PathVariable Long sectionId,
                                                               @Valid @RequestBody CourseSectionItem item) {
        return sectionRepository.findById(sectionId).map(section -> {
            item.setSectionId(sectionId);
            CourseSectionItem savedItem = itemRepository.save(item);
            return ResponseEntity.status(HttpStatus.CREATED).body(savedItem);
        }).orElse(ResponseEntity.notFound().build());
    }

    // Update section item
    @PutMapping("/items/{itemId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER')")
    public ResponseEntity<CourseSectionItem> updateSectionItem(@PathVariable Long itemId,
                                                               @RequestBody CourseSectionItem itemDetails) {
        return itemRepository.findById(itemId).map(item -> {
            item.setTitle(itemDetails.getTitle());
            item.setDescription(itemDetails.getDescription());
            item.setItemType(itemDetails.getItemType());
            item.setContentUrl(itemDetails.getContentUrl());
            item.setFileName(itemDetails.getFileName());
            item.setFileSize(itemDetails.getFileSize());
            item.setConferenceId(itemDetails.getConferenceId());
            if (itemDetails.getDisplayOrder() != null) {
                item.setDisplayOrder(itemDetails.getDisplayOrder());
            }
            CourseSectionItem updated = itemRepository.save(item);
            return ResponseEntity.ok(updated);
        }).orElse(ResponseEntity.notFound().build());
    }

    // Delete section item
    @DeleteMapping("/items/{itemId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER')")
    public ResponseEntity<Void> deleteSectionItem(@PathVariable Long itemId) {
        if (!itemRepository.existsById(itemId)) {
            return ResponseEntity.notFound().build();
        }
        itemRepository.deleteById(itemId);
        return ResponseEntity.noContent().build();
    }

    // File upload endpoint for course content (images, PDFs, documents, presentations, videos)
    @PostMapping("/upload")
    @PreAuthorize("hasAnyRole('ADMIN', 'MANAGER', 'TRAINER')")
    public ResponseEntity<Map<String, String>> uploadFile(@RequestParam("file") MultipartFile file) {
        if (file.isEmpty()) {
            return ResponseEntity.badRequest().body(Map.of("error", "Please select a file to upload"));
        }

        try {
            File dir = new File(UPLOAD_DIR);
            if (!dir.exists()) {
                dir.mkdirs();
            }

            String originalFilename = file.getOriginalFilename();
            String extension = "";
            if (originalFilename != null && originalFilename.contains(".")) {
                extension = originalFilename.substring(originalFilename.lastIndexOf("."));
            }

            String uniqueFilename = UUID.randomUUID().toString() + extension;
            Path filePath = Paths.get(UPLOAD_DIR, uniqueFilename);
            Files.copy(file.getInputStream(), filePath);

            String fileUrl = "/uploads/" + uniqueFilename;
            String fileSize = formatFileSize(file.getSize());

            Map<String, String> response = new HashMap<>();
            response.put("url", fileUrl);
            response.put("fileName", originalFilename != null ? originalFilename : uniqueFilename);
            response.put("fileSize", fileSize);

            return ResponseEntity.ok(response);
        } catch (IOException e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("error", "Failed to upload file: " + e.getMessage()));
        }
    }

    private String formatFileSize(long bytes) {
        if (bytes < 1024) return bytes + " B";
        int exp = (int) (Math.log(bytes) / Math.log(1024));
        char pre = "KMGTPE".charAt(exp - 1);
        return String.format("%.1f %sB", bytes / Math.pow(1024, exp), pre);
    }
}
