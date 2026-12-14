package com.ayearinbooks.dto.readinggoal;

import java.util.UUID;

public record ReadingGoalResponse(
    UUID id,
    UUID userUuid,
    Integer year,
    Integer targetBooks
) {}