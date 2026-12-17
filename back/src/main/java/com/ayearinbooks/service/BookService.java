package com.ayearinbooks.service;

import java.util.List;
import java.util.UUID;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.ayearinbooks.dto.book.BookRequest;
import com.ayearinbooks.dto.book.BookResponse;
import com.ayearinbooks.entity.Book;
import com.ayearinbooks.exception.ResourceNotFoundException;
import com.ayearinbooks.mapper.BookMapper;
import com.ayearinbooks.repository.BookRepository;

@Service
public class BookService {

    private final BookRepository bookRepository;
    private final BookMapper bookMapper;

    public BookService(
        BookRepository bookRepository,
        BookMapper bookMapper
    ) {
        this.bookRepository = bookRepository;
        this.bookMapper = bookMapper;
    }

    @Transactional(readOnly = true)
    public List<BookResponse> getBooks(UUID userId) {
        return bookRepository.findByUserId(userId)
            .stream()
            .map(bookMapper::toResponse)
            .toList();
    }

    @Transactional(readOnly = true)
    public BookResponse getBook(UUID id, UUID userId) {
        Book book = findBook(id, userId);

        return bookMapper.toResponse(book);
    }

    @Transactional
    public BookResponse createBook(
        BookRequest request,
        UUID userId
    ) {
        Book book = bookMapper.toEntity(request);

        book.setUserId(userId);

        Book savedBook = bookRepository.save(book);

        return bookMapper.toResponse(savedBook);
    }

    @Transactional
    public BookResponse updateBook(
        UUID id,
        BookRequest request,
        UUID userId
    ) {
        Book book = findBook(id, userId);

        bookMapper.updateEntity(book, request);

        Book updatedBook = bookRepository.save(book);

        return bookMapper.toResponse(updatedBook);
    }

    @Transactional
    public void deleteBook(UUID id, UUID userId) {
        Book book = findBook(id, userId);

        bookRepository.delete(book);
    }

    private Book findBook(UUID id, UUID userId) {
        return bookRepository.findByIdAndUserId(id, userId)
            .orElseThrow(() ->
                new ResourceNotFoundException("Book not found")
            );
    }
}
