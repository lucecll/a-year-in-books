package com.ayearinbooks.dto.book;

import java.time.LocalDate;
import java.util.UUID;

public record BookResponse(
    UUID id,
    UUID userId,
    String title,
    String author,
    LocalDate date,
    Integer rating,
    String genre,
    String language,
    Integer publicationYear,
    String source,
    String reason,
    Boolean isReread,
    Integer pages
) {
}