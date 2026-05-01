import React, { useState } from 'react';
import { Search, Star, BookOpen } from 'lucide-react';
import { Badge } from '../components/ui/Cards';
import Button from '../components/ui/Button';
import { books } from '../data/mockData';

const CataloguePage: React.FC = () => {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('Tous');

  const genres = ['Tous', ...Array.from(new Set(books.map(b => b.genre)))];

  const filtered = books.filter(b => {
    const matchQuery = b.title.toLowerCase().includes(query.toLowerCase()) ||
      b.author.toLowerCase().includes(query.toLowerCase());
    const matchGenre = genre === 'Tous' || b.genre === genre;
    return matchQuery && matchGenre;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-800">Catalogue</h1>
        <p className="text-sm text-gray-500 font-body mt-0.5">{books.length} livres disponibles</p>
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
        {filtered.map(book => (
          <div key={book.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-shadow group">
            <div className="relative h-48 bg-gray-100 overflow-hidden">
              <img
                src={book.cover}
                alt={book.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute top-2 right-2">
                <Badge variant={book.available ? 'success' : 'danger'}>
                  {book.available ? 'Disponible' : 'Indisponible'}
                </Badge>
              </div>
            </div>
            <div className="p-4">
              <h3 className="font-body font-semibold text-gray-800 text-sm mb-0.5 line-clamp-1">{book.title}</h3>
              <p className="text-xs text-gray-500 font-body mb-2">{book.author} · {book.year}</p>
              <div className="flex items-center gap-1 mb-3">
                <Star size={11} className="text-amber-400 fill-amber-400" />
                <span className="text-xs text-gray-600 font-body">{book.rating}</span>
                <span className="text-xs text-gray-300 mx-1">·</span>
                <span className="text-xs text-gray-400 font-body">{book.genre}</span>
              </div>
              <p className="text-xs text-gray-400 font-body line-clamp-2 mb-3">{book.description}</p>
              <Button
                variant={book.available ? 'primary' : 'ghost'}
                size="sm"
                fullWidth
                disabled={!book.available}
              >
                <BookOpen size={12} className="mr-1.5" />
                {book.available ? 'Emprunter' : 'Indisponible'}
              </Button>
            </div>
          </div>
        ))}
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
