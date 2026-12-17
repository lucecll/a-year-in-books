package com.ayearinbooks.dto.user;

public record UserRequest(
    String displayName,
    String email
) {

    public String getDisplayName() {
        return displayName;
    }
}