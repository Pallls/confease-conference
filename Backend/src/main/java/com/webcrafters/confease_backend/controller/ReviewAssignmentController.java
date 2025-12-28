package com.webcrafters.confease_backend.controller;

import com.webcrafters.confease_backend.model.ReviewAssignment;
import com.webcrafters.confease_backend.repository.ReviewAssignmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/assignments")
@CrossOrigin(origins = "http://localhost:4200")
public class ReviewAssignmentController {

    @Autowired
    private ReviewAssignmentRepository assignmentRepository;

    // ✅ reviewer dashboard
    @GetMapping("/reviewer/{id:\\d+}")
    public List<ReviewAssignment> getByReviewer(@PathVariable Long id) {
        return assignmentRepository.findByReviewer(id);
    }

    // ✅ submit review
    @PutMapping("/{id}/submit")
    public ResponseEntity<?> markAsSubmitted(@PathVariable Long id) {
        return assignmentRepository.findById(id)
                .map(a -> {
                    a.setStatus("reviewed"); // ✅ Changed from "SUBMITTED" to "reviewed"
                    assignmentRepository.save(a);
                    return ResponseEntity.ok().build();
                })
                .orElse(ResponseEntity.notFound().build());
    }
}