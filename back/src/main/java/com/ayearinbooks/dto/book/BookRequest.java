package com.ayearinbooks.dto.book;

import java.time.LocalDate;

public record BookRequest(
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