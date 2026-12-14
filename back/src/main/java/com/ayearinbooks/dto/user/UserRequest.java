package com.ayearinbooks.dto.user;

public record UserRequest(
    String displayName,
    String email
) {}