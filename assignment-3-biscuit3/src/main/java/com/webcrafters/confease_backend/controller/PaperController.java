package com.webcrafters.confease_backend.controller;

import com.webcrafters.confease_backend.model.Paper;
import com.webcrafters.confease_backend.model.Track;
import com.webcrafters.confease_backend.model.User;
import com.webcrafters.confease_backend.repository.PaperRepository;
import com.webcrafters.confease_backend.repository.TrackRepository;
import com.webcrafters.confease_backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import java.net.MalformedURLException;
import java.io.IOException;
import java.nio.file.*;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/papers")
@CrossOrigin(origins = "http://localhost:4200")
public class PaperController {

    @Autowired
    private PaperRepository paperRepository;

    @Autowired
    private TrackRepository trackRepository;

    @Autowired
    private UserRepository userRepository;

    private final Path uploadPath = Paths.get("uploads");

    // Get all papers
    @GetMapping
    public ResponseEntity<List<Paper>> getAllPapers() {
        return ResponseEntity.ok(paperRepository.findAll());
    }

    // Get paper by ID
    @GetMapping("/{id}")
    public ResponseEntity<Paper> getPaperById(@PathVariable Long id) {
        return paperRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // ✅ CREATE PAPER - HANDLES MULTIPART FORM DATA
    @PostMapping
    public ResponseEntity<?> createPaper(
            @RequestParam("title") String title,
            @RequestParam("abstractText") String abstractText,
            @RequestParam("track_id") Long trackId,
            @RequestParam("submitted_by") Long submittedBy,
            @RequestParam("file") MultipartFile file) {
        
        try {
            System.out.println("=== Paper Submission Debug ===");
            System.out.println("Title: " + title);
            System.out.println("Track ID: " + trackId);
            System.out.println("Submitted By: " + submittedBy);
            System.out.println("File: " + (file != null ? file.getOriginalFilename() : "null"));
            
            // Validate inputs
            if (title == null || title.trim().isEmpty()) {
                return ResponseEntity.badRequest().body(createErrorResponse("Title is required"));
            }
            if (trackId == null) {
                return ResponseEntity.badRequest().body(createErrorResponse("Track ID is required"));
            }
            if (submittedBy == null) {
                return ResponseEntity.badRequest().body(createErrorResponse("Submitted By is required"));
            }
            if (file == null || file.isEmpty()) {
                return ResponseEntity.badRequest().body(createErrorResponse("File is required"));
            }

            // ✅ VERIFY TRACK EXISTS
            System.out.println("Checking if track exists...");
            Optional<Track> trackOptional = trackRepository.findById(trackId);
            
            if (trackOptional.isEmpty()) {
                System.err.println("❌ Track ID " + trackId + " NOT FOUND in database!");
                
                // List all available tracks
                List<Track> allTracks = trackRepository.findAll();
                System.err.println("Available tracks in database:");
                allTracks.forEach(t -> System.err.println("  - Track ID: " + t.getTrack_id() + ", Name: " + t.getName()));
                
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(createErrorResponse("Track ID " + trackId + " does not exist. Available tracks: " + 
                              allTracks.stream().map(t -> t.getTrack_id().toString()).collect(Collectors.joining(", "))));
            }
            
            System.out.println("✅ Track found: " + trackOptional.get().getName());
            
            // ✅ VERIFY USER EXISTS
            System.out.println("Checking if user exists...");
            Optional<User> userOptional = userRepository.findById(submittedBy);
            
            if (userOptional.isEmpty()) {
                System.err.println("❌ User ID " + submittedBy + " NOT FOUND in database!");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                        .body(createErrorResponse("User ID " + submittedBy + " does not exist. Please log in again."));
            }
            
            System.out.println("✅ User found: " + userOptional.get().getEmail());

            // Create paper object
            Paper paper = new Paper();
            paper.setTitle(title);
            paper.setAbstractText(abstractText);
            paper.setTrack_id(trackId);
            paper.setSubmitted_by(submittedBy);
            paper.setStatus("submitted");
            paper.setVersion(1);
            paper.setFile_type("PDF");

            // Save file
            saveFile(file);
            paper.setSubmission_file(file.getOriginalFilename());

            // Save to database
            System.out.println("Attempting to save paper...");
            Paper savedPaper = paperRepository.save(paper);
            System.out.println("✅ Paper saved successfully with ID: " + savedPaper.getPaper_id());
            
            return ResponseEntity.status(HttpStatus.CREATED).body(savedPaper);
            
        } catch (DataIntegrityViolationException e) {
            System.err.println("❌ Database constraint violation: " + e.getMessage());
            e.printStackTrace();
            
            String errorMsg = "Foreign key constraint failed. ";
            if (e.getMessage().contains("track_id")) {
                errorMsg += "Track ID " + trackId + " does not exist in the database.";
            } else if (e.getMessage().contains("submitted_by")) {
                errorMsg += "User ID " + submittedBy + " does not exist in the database.";
            } else {
                errorMsg += e.getMessage();
            }
            
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse(errorMsg));
                    
        } catch (IOException e) {
            System.err.println("❌ File upload error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("File upload failed: " + e.getMessage()));
                    
        } catch (Exception e) {
            System.err.println("❌ Unexpected error: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(createErrorResponse("Unexpected error: " + e.getMessage()));
        }
    }

    // ✅ UPDATE PAPER - HANDLES MULTIPART FORM DATA
    @PutMapping("/{id}")
    public ResponseEntity<?> updatePaper(
            @PathVariable Long id,
            @RequestParam("title") String title,
            @RequestParam("abstractText") String abstractText,
            @RequestParam("track_id") Long trackId,
            @RequestParam(value = "file", required = false) MultipartFile file) {

        return paperRepository.findById(id).map(paper -> {
            try {
                System.out.println("=== Paper Update Debug ===");
                System.out.println("Paper ID: " + id);
                System.out.println("Title: " + title);
                System.out.println("Track ID: " + trackId);
                
                paper.setTitle(title);
                paper.setAbstractText(abstractText);
                paper.setTrack_id(trackId);

                if (file != null && !file.isEmpty()) {
                    saveFile(file);
                    paper.setSubmission_file(file.getOriginalFilename());
                    paper.setVersion(paper.getVersion() + 1);
                }

                Paper updatedPaper = paperRepository.save(paper);
                return ResponseEntity.ok((Object) updatedPaper);
                
            } catch (DataIntegrityViolationException e) {
                System.err.println("Database constraint violation on update: " + e.getMessage());
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                        .body((Object) createErrorResponse("Foreign key constraint failed for Track ID " + trackId));
                        
            } catch (IOException e) {
                System.err.println("File upload error on update: " + e.getMessage());
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                        .body((Object) createErrorResponse("File upload failed: " + e.getMessage()));
            }
        }).orElse(ResponseEntity.notFound().build());
    }

    // Delete paper
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deletePaper(@PathVariable Long id) {
        if (!paperRepository.existsById(id)) return ResponseEntity.notFound().build();
        paperRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    // Helper method for file storage
    private void saveFile(MultipartFile file) throws IOException {
        if (!Files.exists(uploadPath)) {
            Files.createDirectories(uploadPath);
        }
        Path filePath = uploadPath.resolve(file.getOriginalFilename());
        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);
    }

    @GetMapping("/{id}/download")
    public ResponseEntity<Resource> downloadFile(@PathVariable Long id) {
        return paperRepository.findById(id).map(paper -> {
            try {
                Path filePath = uploadPath.resolve(paper.getSubmission_file()).normalize();
                Resource resource = new UrlResource(filePath.toUri());

                if (resource.exists() && resource.isReadable()) {
                    return ResponseEntity.ok()
                            .contentType(MediaType.APPLICATION_PDF)
                            .header(HttpHeaders.CONTENT_DISPOSITION, "inline; filename=\"" + paper.getSubmission_file() + "\"")
                            .body(resource);
                } else {
                    return ResponseEntity.status(HttpStatus.NOT_FOUND).<Resource>build();
                }
            } catch (MalformedURLException e) {
                return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).<Resource>build();
            }
        }).orElseGet(() -> ResponseEntity.status(HttpStatus.NOT_FOUND).<Resource>build());
    }
    
    private Map<String, String> createErrorResponse(String message) {
        Map<String, String> error = new HashMap<>();
        error.put("error", message);
        error.put("timestamp", String.valueOf(System.currentTimeMillis()));
        return error;
    }
}