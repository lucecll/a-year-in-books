package com.ayearinbooks.controller;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.*;

import com.ayearinbooks.dto.user.UserRequest;
import com.ayearinbooks.dto.user.UserResponse;
import com.ayearinbooks.service.UserService;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    public ResponseEntity<UserResponse> getCurrentUser(
        @AuthenticationPrincipal Jwt jwt
    ) {
        return ResponseEntity.ok(
            userService.getCurrentUser(jwt)
        );
    }

    @PatchMapping("/me")
    public ResponseEntity<UserResponse> updateCurrentUser(
        @AuthenticationPrincipal Jwt jwt,
        @Valid @RequestBody UserRequest request
    ) {
        return ResponseEntity.ok(
            userService.updateCurrentUser(jwt, request)
        );
    }
}