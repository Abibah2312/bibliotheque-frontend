import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Book, BorrowedBook } from '../types';
import { books as initialBooks } from '../data/mockData';
import { useAuth } from './useAuth';

interface LibraryContextType {
  books: Book[];
  borrowedBooks: BorrowedBook[];
  borrowBook: (book: Book) => { success: boolean; message: string };
  returnBook: (borrowId: number) => void;
  renewBook: (borrowId: number) => void;
  isAlreadyBorrowed: (bookId: number) => boolean;
}

const LibraryContext = createContext<LibraryContextType | null>(null);

const getBorrowsKey = (userId: number) => `bibliotech_borrows_${userId}`;
const getBooksKey = (userId: number) => `bibliotech_books_${userId}`;

const loadFromStorage = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch { return fallback; }
};

export const LibraryProvider = ({ children }: { children: ReactNode }) => {
  const { user } = useAuth();
  const userId = user?.id ?? 0;

  const [books, setBooks] = useState<Book[]>(() =>
    loadFromStorage(getBooksKey(userId), initialBooks)
  );
  const [borrowedBooks, setBorrowedBooks] = useState<BorrowedBook[]>(() =>
    loadFromStorage(getBorrowsKey(userId), [])
  );

  // Reload when user changes (login/logout)
  useEffect(() => {
    setBooks(loadFromStorage(getBooksKey(userId), initialBooks));
    setBorrowedBooks(loadFromStorage(getBorrowsKey(userId), []));
  }, [userId]);

  // Persist borrows on change
  useEffect(() => {
    if (userId) localStorage.setItem(getBorrowsKey(userId), JSON.stringify(borrowedBooks));
  }, [borrowedBooks, userId]);

  // Persist books availability on change
  useEffect(() => {
    if (userId) localStorage.setItem(getBooksKey(userId), JSON.stringify(books));
  }, [books, userId]);

  const isAlreadyBorrowed = (bookId: number) =>
    borrowedBooks.some(b => b.bookId === bookId && b.status !== 'returned');

  const borrowBook = (book: Book): { success: boolean; message: string } => {
    if (!book.available) return { success: false, message: 'Ce livre est indisponible.' };
    if (isAlreadyBorrowed(book.id)) return { success: false, message: 'Vous empruntez déjà ce livre.' };

    const today = new Date();
    const due = new Date();
    due.setDate(today.getDate() + 21);

    const newBorrow: BorrowedBook = {
      id: Date.now(),
      bookId: book.id,
      title: book.title,
      author: book.author,
      cover: book.cover,
      borrowDate: today.toISOString().split('T')[0],
      dueDate: due.toISOString().split('T')[0],
      status: 'active',
    };

    setBorrowedBooks(prev => [newBorrow, ...prev]);
    setBooks(prev => prev.map(b => b.id === book.id ? { ...b, available: false } : b));

    return {
      success: true,
      message: `"${book.title}" emprunté ! Retour avant le ${due.toLocaleDateString('fr-FR')}.`,
    };
  };

  const returnBook = (borrowId: number) => {
    setBorrowedBooks(prev =>
      prev.map(b => {
        if (b.id === borrowId) {
          setBooks(bks => bks.map(book =>
            book.id === b.bookId ? { ...book, available: true } : book
          ));
          return { ...b, status: 'returned' as const, returnDate: new Date().toISOString().split('T')[0] };
        }
        return b;
      })
    );
  };

  const renewBook = (borrowId: number) => {
    setBorrowedBooks(prev =>
      prev.map(b => {
        if (b.id === borrowId) {
          const newDue = new Date(b.dueDate);
          newDue.setDate(newDue.getDate() + 14);
          return { ...b, dueDate: newDue.toISOString().split('T')[0] };
        }
        return b;
      })
    );
  };

  return (
    <LibraryContext.Provider value={{ books, borrowedBooks, borrowBook, returnBook, renewBook, isAlreadyBorrowed }}>
      {children}
    </LibraryContext.Provider>
  );
};

export const useLibrary = () => {
  const ctx = useContext(LibraryContext);
  if (!ctx) throw new Error('useLibrary must be used within LibraryProvider');
  return ctx;
};
