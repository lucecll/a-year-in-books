package com.ayearinbooks.controller;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import java.util.List;

import com.ayearinbooks.dto.readinggoal.ReadingGoalRequest;
import com.ayearinbooks.dto.readinggoal.ReadingGoalResponse;
import com.ayearinbooks.service.ReadingGoalService;

@RestController
@RequestMapping("/api/reading-goals")
public class ReadingGoalController {

    private final ReadingGoalService readingGoalService;

    public ReadingGoalController(ReadingGoalService readingGoalService) {
        this.readingGoalService = readingGoalService;
    }

    @GetMapping
    public ResponseEntity<List<ReadingGoalResponse>> getAll(
        @AuthenticationPrincipal Jwt jwt
    ) {
        return ResponseEntity.ok(
            readingGoalService.getAll(jwt)
        );
    }

    @GetMapping("/current")
    public ResponseEntity<ReadingGoalResponse> getCurrentYear(
        @AuthenticationPrincipal Jwt jwt
    ) {
        return readingGoalService.getCurrentYear(jwt)
            .map(ResponseEntity::ok)
            .orElseGet(() -> ResponseEntity.noContent().build());
    }

    @GetMapping("/{year}")
    public ResponseEntity<ReadingGoalResponse> getByYear(
        @AuthenticationPrincipal Jwt jwt,
        @PathVariable Integer year
    ) {
        return readingGoalService.getByYear(jwt, year)
            .map(ResponseEntity::ok)
            .orElseGet(() -> ResponseEntity.noContent().build());
    }

    @PutMapping("/{year}")
    public ResponseEntity<ReadingGoalResponse> save(
        @AuthenticationPrincipal Jwt jwt,
        @PathVariable Integer year,
        @Valid @RequestBody ReadingGoalRequest request
    ) {
        return ResponseEntity.ok(
            readingGoalService.save(jwt, year, request)
        );
    }

    @DeleteMapping("/{year}")
    public ResponseEntity<Void> delete(
        @AuthenticationPrincipal Jwt jwt,
        @PathVariable Integer year
    ) {
        readingGoalService.delete(jwt, year);

        return ResponseEntity.noContent().build();
    }
}