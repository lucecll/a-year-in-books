package com.ayearinbooks.service;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.ayearinbooks.dto.readinggoal.ReadingGoalRequest;
import com.ayearinbooks.dto.readinggoal.ReadingGoalResponse;
import com.ayearinbooks.entity.ReadingGoal;
import com.ayearinbooks.mapper.ReadingGoalMapper;
import com.ayearinbooks.repository.ReadingGoalRepository;

@Service
public class ReadingGoalService {

    private final ReadingGoalRepository readingGoalRepository;
    private final ReadingGoalMapper readingGoalMapper;

    public ReadingGoalService(
        ReadingGoalRepository readingGoalRepository,
        ReadingGoalMapper readingGoalMapper
    ) {
        this.readingGoalRepository = readingGoalRepository;
        this.readingGoalMapper = readingGoalMapper;
    }

    @Transactional(readOnly = true)
    public List<ReadingGoalResponse> getAll(UUID userId) {
        return readingGoalRepository
            .findByUserIdOrderByYearDesc(userId)
            .stream()
            .map(readingGoalMapper::toResponse)
            .toList();
    }

    @Transactional(readOnly = true)
    public Optional<ReadingGoalResponse> getByYear(
        UUID userId,
        Integer year
    ) {
        return readingGoalRepository
            .findByUserIdAndYear(userId, year)
            .map(readingGoalMapper::toResponse);
    }

    @Transactional
    public ReadingGoalResponse save(
        UUID userId,
        Integer year,
        ReadingGoalRequest request
    ) {
        ReadingGoal readingGoal = readingGoalRepository
            .findByUserIdAndYear(userId, year)
            .orElseGet(() -> {
                ReadingGoal newGoal = new ReadingGoal();

                newGoal.setUserId(userId);
                newGoal.setYear(year);

                return newGoal;
            });

        readingGoal.setTargetBooks(request.targetBooks());

        ReadingGoal savedGoal = readingGoalRepository.save(readingGoal);

        return readingGoalMapper.toResponse(savedGoal);
    }

    @Transactional
    public void delete(UUID userId, Integer year) {
        ReadingGoal readingGoal = readingGoalRepository
            .findByUserIdAndYear(userId, year)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Reading goal not found"
            ));

        readingGoalRepository.delete(readingGoal);
    }
}
