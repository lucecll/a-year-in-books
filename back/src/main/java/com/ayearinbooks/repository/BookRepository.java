package com.ayearinbooks.repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.ayearinbooks.entity.Book;

@Repository
public interface BookRepository extends JpaRepository<Book, UUID> {

    List<Book> findByUserId(UUID userId);

    Optional<Book> findByIdAndUserId(UUID id, UUID userId);

}