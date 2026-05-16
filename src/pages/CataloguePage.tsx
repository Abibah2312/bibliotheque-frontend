import React, { useState } from 'react';
import { Search, Star, BookOpen, CheckCircle, Eye } from 'lucide-react';
import { Badge } from '../components/ui/Cards';
import Button from '../components/ui/Button';
import BookModal from '../components/ui/BookModal';
import { useLibrary } from '../hooks/useLibrary';
import { useAuth } from '../hooks/useAuth';
import { Book } from '../types';

const CataloguePage: React.FC = () => {
  const { books, borrowBook, isAlreadyBorrowed } = useLibrary();
  const { incrementBorrowed } = useAuth();
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('Tous');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [toast, setToast] = useState<{ message: string; success: boolean } | null>(null);

  const genres = ['Tous', ...Array.from(new Set(books.map(b => b.genre)))];

  const filtered = books.filter(b => {
    const matchQuery =
      b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.author.toLowerCase().includes(query.toLowerCase());
    const matchGenre = genre === 'Tous' || b.genre === genre;
    return matchQuery && matchGenre;
  });

  const showToast = (message: string, success: boolean) => {
    setToast({ message, success });
    setTimeout(() => setToast(null), 3500);
  };

  const handleBorrow = (book: Book) => {
    const result = borrowBook(book);
    if (result.success) incrementBorrowed();
    showToast(result.message, result.success);
  };

  const getButtonState = (book: Book) => {
    if (isAlreadyBorrowed(book.id)) return { label: 'Déjà emprunté', disabled: true, variant: 'ghost' as const };
    if (!book.available) return { label: 'Indisponible', disabled: true, variant: 'ghost' as const };
    return { label: 'Emprunter', disabled: false, variant: 'primary' as const };
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl text-white text-sm font-body animate-fade-up ${
          toast.success ? 'bg-forest-700' : 'bg-red-500'
        }`}>
          {toast.success && <CheckCircle size={16} />}
          {toast.message}
        </div>
      )}

      {/* Book detail modal */}
      <BookModal
        book={selectedBook}
        onClose={() => setSelectedBook(null)}
        onBorrow={handleBorrow}
        isAlreadyBorrowed={isAlreadyBorrowed}
      />

      <div>
        <h1 className="font-display text-2xl font-bold text-gray-800">Catalogue</h1>
        <p className="text-sm text-gray-500 font-body mt-0.5">
          {books.filter(b => b.available).length} livre(s) disponible(s) sur {books.length} — cliquez sur un livre pour voir son résumé
        </p>
      </div>

      {/* Search + filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Rechercher un titre ou un auteur..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-forest-500 font-body"
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {genres.map(g => (
            <button
              key={g}
              onClick={() => setGenre(g)}
              className={`px-3 py-2 text-xs font-body rounded-lg transition-all ${
                genre === g ? 'bg-forest-700 text-white' : 'bg-white border border-gray-200 text-gray-600 hover:border-forest-300'
              }`}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {/* Books grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(book => {
          const btn = getButtonState(book);
          const borrowed = isAlreadyBorrowed(book.id);
          return (
            <div
              key={book.id}
              className={`bg-white rounded-2xl border overflow-hidden transition-all group cursor-pointer ${
                borrowed ? 'border-forest-200 bg-forest-50/20' : 'border-gray-100 hover:shadow-lg hover:-translate-y-0.5'
              }`}
              onClick={() => setSelectedBook(book)}
            >
              {/* Cover image */}
              <div className="relative h-48 bg-gray-100 overflow-hidden">
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Hover overlay with "Voir résumé" */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                  <div className="flex items-center gap-2 bg-white/90 text-forest-800 text-xs font-body font-semibold px-3 py-1.5 rounded-full">
                    <Eye size={12} />
                    Voir le résumé
                  </div>
                </div>
                {/* Badge status */}
                <div className="absolute top-2 right-2">
                  {borrowed ? (
                    <Badge variant="info">Emprunté</Badge>
                  ) : (
                    <Badge variant={book.available ? 'success' : 'danger'}>
                      {book.available ? 'Disponible' : 'Indisponible'}
                    </Badge>
                  )}
                </div>
              </div>

              {/* Card body */}
              <div className="p-4">
                <h3 className="font-body font-semibold text-gray-800 text-sm mb-0.5 line-clamp-1">{book.title}</h3>
                <p className="text-xs text-gray-500 font-body mb-2">{book.author} · {book.year}</p>
                <div className="flex items-center gap-1 mb-3">
                  <Star size={11} className="text-amber-400 fill-amber-400" />
                  <span className="text-xs text-gray-600 font-body">{book.rating}</span>
                  <span className="text-xs text-gray-300 mx-1">·</span>
                  <span className="text-xs text-gray-400 font-body">{book.genre}</span>
                </div>
                {/* Short description preview */}
                <p className="text-xs text-gray-400 font-body line-clamp-2 mb-3">{book.description}</p>

                {/* Borrow button — stop propagation so it doesn't open modal */}
                <Button
                  variant={btn.variant}
                  size="sm"
                  fullWidth
                  disabled={btn.disabled}
                  onClick={() => {
                    if (!btn.disabled) handleBorrow(book);
                  }}
                >
                  <BookOpen size={12} className="mr-1.5" />
                  {btn.label}
                </Button>
              </div>
            </div>
          );
        })}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12 text-gray-400 font-body">
          Aucun livre trouvé pour votre recherche.
        </div>
      )}
    </div>
  );
};

export default CataloguePage;
