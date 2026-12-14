package com.ayearinbooks.service;

import org.springframework.http.HttpStatus;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.time.Year;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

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
    public List<ReadingGoalResponse> getAll(Jwt jwt) {
        UUID userUuid = UUID.fromString(jwt.getSubject());

        return readingGoalRepository
            .findByUserIdOrderByYearDesc(userUuid)
            .stream()
            .map(readingGoalMapper::toResponse)
            .toList();
    }

    @Transactional(readOnly = true)
    public Optional<ReadingGoalResponse> getByYear(
        Jwt jwt,
        Integer year
    ) {
        UUID userUuid = UUID.fromString(jwt.getSubject());

        return readingGoalRepository
            .findByUserIdAndYear(userUuid, year)
            .map(readingGoalMapper::toResponse);
    }

    @Transactional(readOnly = true)
    public Optional<ReadingGoalResponse> getCurrentYear(Jwt jwt) {
        return getByYear(jwt, Year.now().getValue());
    }

    @Transactional
    public ReadingGoalResponse save(
        Jwt jwt,
        Integer year,
        ReadingGoalRequest request
    ) {
        UUID userUuid = UUID.fromString(jwt.getSubject());

        ReadingGoal readingGoal = readingGoalRepository
            .findByUserIdAndYear(userUuid, year)
            .orElseGet(() -> {
                ReadingGoal newGoal = new ReadingGoal();

                newGoal.setUserId(userUuid);
                newGoal.setYear(year);

                return newGoal;
            });

        readingGoal.setTargetBooks(request.targetBooks());

        ReadingGoal savedGoal = readingGoalRepository.save(readingGoal);

        return readingGoalMapper.toResponse(savedGoal);
    }

    @Transactional
    public void delete(Jwt jwt, Integer year) {
        UUID userUuid = UUID.fromString(jwt.getSubject());

        ReadingGoal readingGoal = readingGoalRepository
            .findByUserIdAndYear(userUuid, year)
            .orElseThrow(() -> new ResponseStatusException(
                HttpStatus.NOT_FOUND,
                "Reading goal not found"
            ));

        readingGoalRepository.delete(readingGoal);
    }
}