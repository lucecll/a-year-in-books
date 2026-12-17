package com.ayearinbooks.controller;

import com.ayearinbooks.dto.readinggoal.ReadingGoalRequest;
import com.ayearinbooks.dto.readinggoal.ReadingGoalResponse;
import com.ayearinbooks.service.ReadingGoalService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/reading-goals")
public class ReadingGoalController {

    private final ReadingGoalService readingGoalService;

    public ReadingGoalController(ReadingGoalService readingGoalService) {
        this.readingGoalService = readingGoalService;
    }

    @GetMapping
    public ResponseEntity<List<ReadingGoalResponse>> getAll(
        Authentication authentication
    ) {
        UUID userId = UUID.fromString(authentication.getName());

        return ResponseEntity.ok(
            readingGoalService.getAll(userId)
        );
    }

    @GetMapping("/{year}")
    public ResponseEntity<ReadingGoalResponse> getByYear(
        Authentication authentication,
        @PathVariable Integer year
    ) {
        UUID userId = UUID.fromString(authentication.getName());

        return readingGoalService.getByYear(userId, year)
            .map(ResponseEntity::ok)
            .orElseGet(() -> ResponseEntity.noContent().build());
    }

    @PutMapping("/{year}")
    public ResponseEntity<ReadingGoalResponse> save(
        Authentication authentication,
        @PathVariable Integer year,
        @Valid @RequestBody ReadingGoalRequest request
    ) {
        UUID userId = UUID.fromString(authentication.getName());

        return ResponseEntity.ok(
            readingGoalService.save(userId, year, request)
        );
    }

    @DeleteMapping("/{year}")
    public ResponseEntity<Void> delete(
        Authentication authentication,
        @PathVariable Integer year
    ) {
        UUID userId = UUID.fromString(authentication.getName());

        readingGoalService.delete(userId, year);

        return ResponseEntity.noContent().build();
    }
}
