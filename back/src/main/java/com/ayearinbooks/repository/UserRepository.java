package com.ayearinbooks.repository;

import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ayearinbooks.entity.User;

public interface UserRepository
        extends JpaRepository<User, UUID> {
}