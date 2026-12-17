package com.ayearinbooks.service;

import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ayearinbooks.dto.user.UserRequest;
import com.ayearinbooks.dto.user.UserResponse;
import com.ayearinbooks.entity.User;
import com.ayearinbooks.mapper.UserMapper;
import com.ayearinbooks.repository.UserRepository;

import jakarta.persistence.EntityNotFoundException;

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
    public UserResponse getCurrentUser(UUID userId) {
        User user = findUserById(userId);

        return userMapper.toResponse(user);
    }

    @Transactional
    public UserResponse updateCurrentUser(
            UUID userId,
            UserRequest request
    ) {
        User user = findUserById(userId);

        user.setDisplayName(request.getDisplayName());

        User updatedUser = userRepository.save(user);

        return userMapper.toResponse(updatedUser);
    }

    @Transactional
    public void deleteCurrentUser(UUID userId) {
        User user = findUserById(userId);

        userRepository.delete(user);
    }

    private User findUserById(UUID userId) {
        return userRepository.findById(userId)
                .orElseThrow(() ->
                        new EntityNotFoundException(
                                "User not found: " + userId
                        )
                );
    }
}