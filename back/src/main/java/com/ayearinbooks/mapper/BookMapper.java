package com.ayearinbooks.mapper;

import org.springframework.stereotype.Component;

import com.ayearinbooks.dto.book.BookRequest;
import com.ayearinbooks.dto.book.BookResponse;
import com.ayearinbooks.entity.Book;

@Component
public class BookMapper {

    public BookResponse toResponse(Book book) {
        if (book == null) {
            return null;
        }

        return new BookResponse(
            book.getId(),
            book.getUserId(),
            book.getTitle(),
            book.getAuthor(),
            book.getDate(),
            book.getRating(),
            book.getGenre(),
            book.getLanguage(),
            book.getPublicationYear(),
            book.getSource(),
            book.getReason(),
            book.getIsReread(),
            book.getPages()
        );
    }

    public Book toEntity(BookRequest request) {
        if (request == null) {
            return null;
        }

        Book book = new Book();

        updateEntity(book, request);

        return book;
    }

    public void updateEntity(Book book, BookRequest request) {
        book.setTitle(request.title());
        book.setAuthor(request.author());
        book.setDate(request.date());
        book.setRating(request.rating());
        book.setGenre(request.genre());
        book.setLanguage(request.language());
        book.setPublicationYear(request.publicationYear());
        book.setSource(request.source());
        book.setReason(request.reason());
        book.setIsReread(request.isReread());
        book.setPages(request.pages());
    }
}