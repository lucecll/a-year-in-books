package com.ayearinbooks.repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;

import com.ayearinbooks.entity.ReadingGoal;

public interface ReadingGoalRepository
        extends JpaRepository<ReadingGoal, UUID> {

    List<ReadingGoal> findByUserIdOrderByYearDesc(UUID userId);

    Optional<ReadingGoal> findByUserIdAndYear(
        UUID userId,
        Integer year
    );

    Optional<ReadingGoal> findByIdAndUserId(
        UUID id,
        UUID userId
    );
}