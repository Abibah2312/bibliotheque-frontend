import React, { useEffect } from 'react';
import { X, Star, BookOpen, User, Calendar, Tag, CheckCircle } from 'lucide-react';
import { Book } from '../../types';
import { Badge } from './Cards';
import Button from './Button';

interface BookModalProps {
  book: Book | null;
  onClose: () => void;
  onBorrow: (book: Book) => void;
  isAlreadyBorrowed: (bookId: number) => boolean;
}

const BookModal: React.FC<BookModalProps> = ({ book, onClose, onBorrow, isAlreadyBorrowed }) => {
  // Close on Escape key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  // Prevent body scroll when modal open
  useEffect(() => {
    if (book) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [book]);

  if (!book) return null;

  const borrowed = isAlreadyBorrowed(book.id);

  const getButtonState = () => {
    if (borrowed) return { label: 'Déjà emprunté', disabled: true, variant: 'ghost' as const };
    if (!book.available) return { label: 'Indisponible', disabled: true, variant: 'ghost' as const };
    return { label: 'Emprunter ce livre', disabled: false, variant: 'secondary' as const };
  };

  const btn = getButtonState();

  // Stars rendering
  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        size={14}
        className={i < Math.floor(rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-200 fill-gray-200'}
      />
    ));
  };

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      {/* Modal panel */}
      <div
        className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-up"
        onClick={e => e.stopPropagation()}
      >
        {/* Top image banner */}
        <div className="relative h-52 bg-gray-100 overflow-hidden">
          <img
            src={book.cover}
            alt={book.title}
            className="w-full h-full object-cover"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors"
          >
            <X size={16} />
          </button>

          {/* Badge status */}
          <div className="absolute top-4 left-4">
            {borrowed ? (
              <Badge variant="info">Emprunté</Badge>
            ) : (
              <Badge variant={book.available ? 'success' : 'danger'}>
                {book.available ? 'Disponible' : 'Indisponible'}
              </Badge>
            )}
          </div>

          {/* Title on image */}
          <div className="absolute bottom-4 left-5 right-5">
            <h2 className="font-display text-xl font-bold text-white leading-tight">{book.title}</h2>
            <p className="text-white/80 text-sm font-body">{book.author}</p>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Meta info row */}
          <div className="flex flex-wrap gap-4 mb-5">
            <div className="flex items-center gap-1.5 text-xs text-gray-500 font-body">
              <User size={13} className="text-forest-500" />
              {book.author}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-500 font-body">
              <Calendar size={13} className="text-forest-500" />
              {book.year}
            </div>
            <div className="flex items-center gap-1.5 text-xs text-gray-500 font-body">
              <Tag size={13} className="text-forest-500" />
              {book.genre}
            </div>
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5">
                {renderStars(book.rating)}
              </div>
              <span className="text-xs text-gray-600 font-body font-semibold ml-1">{book.rating}/5</span>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6">
            <h3 className="text-xs font-body font-semibold text-gray-400 uppercase tracking-widest mb-2">
              Résumé
            </h3>
            <p className="text-sm text-gray-600 font-body leading-relaxed">
              {book.description}
            </p>
          </div>

          {/* Loan info if available */}
          {book.available && !borrowed && (
            <div className="bg-forest-50 border border-forest-100 rounded-xl p-3 mb-5 flex items-center gap-2">
              <CheckCircle size={14} className="text-forest-600 flex-shrink-0" />
              <p className="text-xs text-forest-700 font-body">
                Disponible — durée d'emprunt <span className="font-semibold">21 jours</span>, renouvelable une fois.
              </p>
            </div>
          )}

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="outline" size="md" onClick={onClose} className="flex-1">
              Fermer
            </Button>
            <Button
              variant={btn.variant}
              size="md"
              disabled={btn.disabled}
              onClick={() => { if (!btn.disabled) { onBorrow(book); onClose(); } }}
              className="flex-1"
            >
              <BookOpen size={14} className="mr-1.5" />
              {btn.label}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookModal;
