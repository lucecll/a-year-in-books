package com.ayearinbooks.mapper;

import org.springframework.stereotype.Component;

import com.ayearinbooks.dto.readinggoal.ReadingGoalResponse;
import com.ayearinbooks.entity.ReadingGoal;

@Component
public class ReadingGoalMapper {

    public ReadingGoalResponse toResponse(ReadingGoal readingGoal) {
        return new ReadingGoalResponse(
            readingGoal.getId(),
            readingGoal.getUserId(),
            readingGoal.getYear(),
            readingGoal.getTargetBooks()
        );
    }
}