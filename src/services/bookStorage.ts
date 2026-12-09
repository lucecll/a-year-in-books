import { supabase } from '../lib/supabase';

import type {
  Book,
  BookInput,
} from '../types/book';

interface BookRow {
  id: string;
  title: string;
  author: string;
  date_read: string;
  rating: number | null;
  genre: string | null;
  language: string | null;
  publication_year: number | null;
  source: string | null;
  reason: string | null;
  is_reread: boolean;
  pages: number | null;
}

function mapBook(row: BookRow): Book {
  return {
    id: row.id,
    title: row.title,
    author: row.author,
    date: row.date_read,
    rating: row.rating,
    genre: row.genre as Book['genre'] ?? '',
    language: row.language ?? '',
    publicationYear: row.publication_year,
    source: row.source as Book['source'] ?? '',
    reason: row.reason as Book['reason'] ?? '',
    isReread: row.is_reread,
    pages: row.pages,
  };
}

export async function getBooks(): Promise<Book[]> {
  const { data, error } = await supabase
    .from('books')
    .select('*')
    .order('date_read', { ascending: false });

  if (error) {
    throw error;
  }

  return (data as BookRow[]).map(mapBook);
}

export async function addBook(
  input: BookInput,
): Promise<Book> {
  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError) {
    throw authError;
  }

  if (!user) {
    throw new Error('You must be logged in to add a book');
  }

  const { data, error } = await supabase
    .from('books')
    .insert({
      user_id: user.id,
      title: input.title,
      author: input.author,
      date_read: input.date,
      rating: input.rating,
      genre: input.genre || null,
      language: input.language || null,
      publication_year: input.publicationYear,
      source: input.source || null,
      reason: input.reason || null,
      is_reread: input.isReread,
      pages: input.pages,
    })
    .select()
    .single();

  if (error) {
    throw error;
  }

  return mapBook(data as BookRow);
}

export async function deleteBook(
  id: string,
): Promise<void> {
  const { error } = await supabase
    .from('books')
    .delete()
    .eq('id', id);

  if (error) {
    throw error;
  }
}
