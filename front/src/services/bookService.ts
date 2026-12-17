import { api } from "../lib/api";
import { Book, BookRequest } from "../types/book";

export const bookService = {
  getAll: () =>
    api<Book[]>("/books"),

  getById: (id: string) =>
    api<Book>(`/books/${id}`),

  create: (book: BookRequest) =>
    api<Book>("/books", {
      method: "POST",
      body: JSON.stringify(book),
    }),

  update: (id: string, book: BookRequest) =>
    api<Book>(`/books/${id}`, {
      method: "PUT",
      body: JSON.stringify(book),
    }),

  delete: (id: string) =>
    api<void>(`/books/${id}`, {
      method: "DELETE",
    }),
};
