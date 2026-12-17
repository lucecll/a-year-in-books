package com.ayearinbooks.controller;

import com.ayearinbooks.service.UserService;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

import com.ayearinbooks.dto.user.UserRequest;
import com.ayearinbooks.dto.user.UserResponse;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    public ResponseEntity<UserResponse> getCurrentUser(
            Authentication authentication
    ) {
        UUID userId = getUserId(authentication);

        return ResponseEntity.ok(
                userService.getCurrentUser(userId)
        );
    }

    @PutMapping("/me")
    public ResponseEntity<UserResponse> updateCurrentUser(
            Authentication authentication,
            @RequestBody UserRequest request
    ) {
        UUID userId = getUserId(authentication);

        return ResponseEntity.ok(
                userService.updateCurrentUser(userId, request)
        );
    }

    @DeleteMapping("/me")
    public ResponseEntity<Void> deleteCurrentUser(
            Authentication authentication
    ) {
        UUID userId = getUserId(authentication);

        userService.deleteCurrentUser(userId);

        return ResponseEntity.noContent().build();
    }

    private UUID getUserId(Authentication authentication) {
        return UUID.fromString(authentication.getName());
    }
}
