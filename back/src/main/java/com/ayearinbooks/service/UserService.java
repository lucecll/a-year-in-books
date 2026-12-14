package com.ayearinbooks.service;

import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.UUID;

import com.ayearinbooks.dto.user.UserRequest;
import com.ayearinbooks.dto.user.UserResponse;
import com.ayearinbooks.entity.User;
import com.ayearinbooks.mapper.UserMapper;
import com.ayearinbooks.repository.UserRepository;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final UserMapper userMapper;

    public UserService(
        UserRepository userRepository,
        UserMapper userMapper
    ) {
        this.userRepository = userRepository;
        this.userMapper = userMapper;
    }


    @Transactional(readOnly = true)
    public UserResponse getCurrentUser(Jwt jwt) {
        UUID userId = UUID.fromString(jwt.getSubject());

        User user = userRepository.findById(userId)
            .orElseThrow(() ->
                new IllegalStateException("User not found")
            );

        return userMapper.toResponse(user);
    }

    @Transactional
    public UserResponse updateCurrentUser(
        Jwt jwt,
        UserRequest request
    ) {
        UUID userId = UUID.fromString(jwt.getSubject());

        User profile = userRepository.findById(userId)
            .orElseThrow(() ->
                new IllegalStateException("User profile not found")
            );

        if (request.displayName() != null) {
            profile.setDisplayName(request.displayName());
        }

        User savedProfile = userRepository.save(profile);

        return userMapper.toResponse(savedProfile);
    }
}