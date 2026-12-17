package com.ayearinbooks.mapper;

import org.springframework.stereotype.Component;

import com.ayearinbooks.dto.user.UserResponse;
import com.ayearinbooks.entity.User;

@Component
public class UserMapper {

    public UserResponse toResponse(User user) {
        return new UserResponse(
            user.getId(),
            user.getEmail(),
            user.getDisplayName(),
            user.getCreatedAt()
        );
    }
}
