package com.ayearinbooks.controller;

import com.ayearinbooks.dto.book.BookRequest;
import com.ayearinbooks.dto.book.BookResponse;
import com.ayearinbooks.service.BookService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    @GetMapping
    public ResponseEntity<List<BookResponse>> getBooks(
        Authentication authentication
    ) {
        UUID userId = UUID.fromString(authentication.getName());

        return ResponseEntity.ok(bookService.getBooks(userId));
    }

    @GetMapping("/{id}")
    public ResponseEntity<BookResponse> getBook(
        @PathVariable UUID id,
        Authentication authentication
    ) {
        UUID userId = UUID.fromString(authentication.getName());

        return ResponseEntity.ok(bookService.getBook(id, userId));
    }

    @PostMapping
    public ResponseEntity<BookResponse> createBook(
        @Valid @RequestBody BookRequest request,
        Authentication authentication
    ) {
        UUID userId = UUID.fromString(authentication.getName());

        BookResponse book = bookService.createBook(request, userId);

        return ResponseEntity
            .status(HttpStatus.CREATED)
            .body(book);
    }

    @PutMapping("/{id}")
    public ResponseEntity<BookResponse> updateBook(
        @PathVariable UUID id,
        @Valid @RequestBody BookRequest request,
        Authentication authentication
    ) {
        UUID userId = UUID.fromString(authentication.getName());

        return ResponseEntity.ok(
            bookService.updateBook(id, request, userId)
        );
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBook(
        @PathVariable UUID id,
        Authentication authentication
    ) {
        UUID userId = UUID.fromString(authentication.getName());

        bookService.deleteBook(id, userId);

        return ResponseEntity.noContent().build();
    }
}
