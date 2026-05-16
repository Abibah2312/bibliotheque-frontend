import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen, Search, Star, Clock, Shield, Users, X, Eye,
  ArrowRight, ChevronRight, BookMarked, Sparkles,
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import Button from '../components/ui/Button';
import { books } from '../data/mockData';

// ─── Hero ────────────────────────────────────────────────────────────────────
const Hero: React.FC = () => {
  const navigate = useNavigate();
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{ background: 'linear-gradient(135deg, #1e441e 0%, #2d6b2d 50%, #244524 100%)' }}
    >
      {/* Decorative circles */}
      <div className="absolute top-20 right-20 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-forest-300/10 rounded-full blur-3xl" />
      <div className="absolute top-40 left-1/2 w-48 h-48 bg-white/5 rounded-full blur-2xl" />

      {/* Floating book decorations */}
      <div className="absolute right-8 top-32 hidden lg:block opacity-20">
        <svg viewBox="0 0 120 160" width="80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="10" y="0" width="100" height="140" rx="6" fill="#f59e0b"/>
          <rect x="10" y="0" width="18" height="140" rx="4" fill="#d97706"/>
          <rect x="36" y="20" width="60" height="4" rx="2" fill="white" opacity="0.5"/>
          <rect x="36" y="30" width="45" height="4" rx="2" fill="white" opacity="0.5"/>
        </svg>
      </div>
      <div className="absolute right-24 top-64 hidden lg:block opacity-15">
        <svg viewBox="0 0 80 120" width="55" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="5" y="0" width="70" height="110" rx="4" fill="#bcdcbc"/>
          <rect x="5" y="0" width="14" height="110" rx="3" fill="#8ec38e"/>
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-6 pt-28 pb-16 flex flex-col lg:flex-row items-center gap-16">
        {/* Left text */}
        <div className="flex-1 text-center lg:text-left">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm text-amber-300 text-xs font-body font-semibold px-4 py-2 rounded-full mb-6 border border-white/10 animate-fade-up">
            <Sparkles size={12} />
            Bibliothèque numérique nouvelle génération
          </div>

          <h1 className="font-display text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight mb-6 animate-fade-up animation-delay-100">
            Votre monde<br />
            de <span className="text-amber-400">lecture</span>,<br />
            réinventé.
          </h1>

          <p className="text-forest-200 text-lg font-body leading-relaxed max-w-lg mb-10 animate-fade-up animation-delay-200">
            BiblioTech vous donne accès à plus de 2 400 livres, gère vos emprunts intelligemment
            et vous connecte à une communauté de lecteurs passionnés.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start animate-fade-up animation-delay-300">
            <Button variant="secondary" size="lg" onClick={() => navigate('/register')}>
              Commencer gratuitement
              <ArrowRight size={16} className="ml-2" />
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate('/login')}
              className="border-white/30 text-white hover:bg-white/10"
            >
              Se connecter
            </Button>
          </div>

          {/* Stats */}
          <div className="flex gap-8 mt-12 justify-center lg:justify-start animate-fade-up animation-delay-400">
            {[
              { value: '2 400+', label: 'Livres disponibles' },
              { value: '1 200+', label: 'Membres actifs' },
              { value: '4.9/5', label: 'Note moyenne' },
            ].map(stat => (
              <div key={stat.label} className="text-center lg:text-left">
                <p className="font-display text-2xl font-bold text-amber-400">{stat.value}</p>
                <p className="text-xs text-forest-300 font-body">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right - Book stack illustration */}
        <div className="flex-1 flex items-center justify-center animate-fade-up animation-delay-300">
          <div className="relative">
            {/* Glow */}
            <div className="absolute inset-0 bg-amber-400/20 rounded-3xl blur-3xl scale-110" />
            <svg viewBox="0 0 400 450" className="w-72 lg:w-96 relative z-10" fill="none" xmlns="http://www.w3.org/2000/svg">
              {/* Shadow */}
              <ellipse cx="200" cy="430" rx="120" ry="12" fill="black" opacity="0.2"/>

              {/* Book stack */}
              {/* Bottom book */}
              <rect x="60" y="340" width="280" height="55" rx="6" fill="#19381a" transform="rotate(-3, 200, 367)"/>
              <rect x="60" y="340" width="25" height="55" rx="4" fill="#1e441e" transform="rotate(-3, 200, 367)"/>
              <rect x="94" y="350" width="180" height="4" rx="2" fill="#5ea45e" opacity="0.6" transform="rotate(-3, 200, 367)"/>

              {/* Middle book */}
              <rect x="70" y="270" width="260" height="75" rx="6" fill="#f59e0b"/>
              <rect x="70" y="270" width="22" height="75" rx="4" fill="#d97706"/>
              <rect x="102" y="288" width="160" height="5" rx="2" fill="white" opacity="0.6"/>
              <rect x="102" y="298" width="120" height="5" rx="2" fill="white" opacity="0.4"/>
              <rect x="102" y="308" width="140" height="5" rx="2" fill="white" opacity="0.4"/>

              {/* Top book - open */}
              <rect x="80" y="170" width="240" height="105" rx="8" fill="#faf6f0"/>
              <line x1="200" y1="175" x2="200" y2="270" stroke="#d1c5b0" strokeWidth="2"/>
              <rect x="80" y="170" width="20" height="105" rx="5" fill="#f5ede0"/>
              {/* Pages lines left */}
              <line x1="108" y1="195" x2="192" y2="195" stroke="#ddd" strokeWidth="2"/>
              <line x1="108" y1="207" x2="192" y2="207" stroke="#ddd" strokeWidth="2"/>
              <line x1="108" y1="219" x2="188" y2="219" stroke="#ddd" strokeWidth="2"/>
              <line x1="108" y1="231" x2="190" y2="231" stroke="#ddd" strokeWidth="2"/>
              <line x1="108" y1="243" x2="185" y2="243" stroke="#ddd" strokeWidth="2"/>
              {/* Pages lines right */}
              <line x1="208" y1="195" x2="300" y2="195" stroke="#ddd" strokeWidth="2"/>
              <line x1="208" y1="207" x2="300" y2="207" stroke="#ddd" strokeWidth="2"/>
              <line x1="208" y1="219" x2="296" y2="219" stroke="#ddd" strokeWidth="2"/>
              <line x1="208" y1="231" x2="298" y2="231" stroke="#ddd" strokeWidth="2"/>
              <line x1="208" y1="243" x2="294" y2="243" stroke="#ddd" strokeWidth="2"/>

              {/* Bookmark */}
              <path d="M305 170 L305 210 L298 202 L291 210 L291 170 Z" fill="#f59e0b"/>

              {/* Floating elements */}
              <circle cx="55" cy="200" r="18" fill="#2d6b2d" opacity="0.8"/>
              <text x="55" y="206" textAnchor="middle" fill="white" fontSize="14">📚</text>

              <circle cx="355" cy="280" r="14" fill="#f59e0b" opacity="0.9"/>
              <text x="355" y="286" textAnchor="middle" fill="white" fontSize="12">⭐</text>

              <circle cx="50" cy="330" r="10" fill="#bcdcbc" opacity="0.7"/>
            </svg>
          </div>
        </div>
      </div>

      {/* Wave bottom */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 40 Q360 0 720 40 Q1080 80 1440 40 L1440 80 L0 80 Z" fill="#faf6f0"/>
        </svg>
      </div>
    </section>
  );
};

// ─── Features ─────────────────────────────────────────────────────────────────
const features = [
  {
    icon: <Search size={22} />,
    title: 'Catalogue intelligent',
    desc: 'Recherchez parmi 2 400+ livres par titre, auteur, genre ou mots-clés. Filtrez selon vos préférences.',
    color: 'forest',
  },
  {
    icon: <BookMarked size={22} />,
    title: 'Gestion d\'emprunts',
    desc: 'Empruntez, renouvelez et retournez des livres en quelques clics. Recevez des rappels automatiques.',
    color: 'amber',
  },
  {
    icon: <Clock size={22} />,
    title: 'Historique complet',
    desc: 'Consultez tout votre historique de lecture. Analysez vos habitudes et explorez de nouveaux genres.',
    color: 'forest',
  },
  {
    icon: <Star size={22} />,
    title: 'Recommandations',
    desc: 'Notre algorithme apprend vos goûts et vous suggère des livres qui vous correspondent parfaitement.',
    color: 'amber',
  },
  {
    icon: <Shield size={22} />,
    title: 'Sécurisé & fiable',
    desc: 'Vos données sont protégées. Accédez à votre bibliothèque depuis n\'importe quel appareil.',
    color: 'forest',
  },
  {
    icon: <Users size={22} />,
    title: 'Communauté active',
    desc: 'Rejoignez des clubs de lecture, partagez vos critiques et découvrez des auteurs via la communauté.',
    color: 'amber',
  },
];

const FeaturesSection: React.FC = () => (
  <section id="features" className="py-24 bg-cream">
    <div className="max-w-7xl mx-auto px-6">
      <div className="text-center mb-16">
        <span className="text-xs font-body font-semibold text-amber-600 tracking-widest uppercase">Fonctionnalités</span>
        <h2 className="font-display text-4xl font-bold text-forest-900 mt-2 mb-4">
          Tout ce dont vous avez besoin
        </h2>
        <p className="text-gray-500 font-body max-w-xl mx-auto">
          BiblioTech simplifie la gestion de vos emprunts et enrichit votre expérience de lecture.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {features.map((f, i) => (
          <div
            key={f.title}
            className="group bg-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-4 ${
              f.color === 'forest' ? 'bg-forest-100 text-forest-700' : 'bg-amber-100 text-amber-600'
            } group-hover:scale-110 transition-transform duration-200`}>
              {f.icon}
            </div>
            <h3 className="font-display text-lg font-semibold text-gray-800 mb-2">{f.title}</h3>
            <p className="text-sm text-gray-500 font-body leading-relaxed">{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

// ─── Catalogue section ─────────────────────────────────────────────────────────
type BookType = typeof books[0];

const CatalogueSection: React.FC = () => {
  const navigate = useNavigate();
  const [activeGenre, setActiveGenre] = useState('Tous');
  const [previewBook, setPreviewBook] = useState<BookType | null>(null);
  const genres = ['Tous', 'Roman', 'Dystopie', 'Science-Fiction', 'Essai', 'Aventure'];

  const filtered = activeGenre === 'Tous' ? books.slice(0, 8) : books.filter(b => b.genre === activeGenre);

  return (
    <section id="catalogue" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Preview modal for landing page */}
        {previewBook && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
            onClick={() => setPreviewBook(null)}
          >
            <div
              className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-fade-up"
              onClick={e => e.stopPropagation()}
            >
              <div className="relative h-52 overflow-hidden">
                <img src={previewBook.cover} alt={previewBook.title} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <button
                  onClick={() => setPreviewBook(null)}
                  className="absolute top-4 right-4 w-8 h-8 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/40 transition-colors"
                >
                  <X size={16} />
                </button>
                <div className="absolute top-4 left-4">
                  <span className={`text-xs font-body font-medium px-2.5 py-0.5 rounded-full ${
                    previewBook.available ? 'bg-forest-500 text-white' : 'bg-red-500 text-white'
                  }`}>
                    {previewBook.available ? 'Disponible' : 'Indisponible'}
                  </span>
                </div>
                <div className="absolute bottom-4 left-5 right-5">
                  <h2 className="font-display text-xl font-bold text-white">{previewBook.title}</h2>
                  <p className="text-white/80 text-sm font-body">{previewBook.author}</p>
                </div>
              </div>
              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {[previewBook.author, String(previewBook.year), previewBook.genre].map(m => (
                    <span key={m} className="text-xs text-gray-500 font-body bg-gray-50 border border-gray-100 px-2.5 py-1 rounded-full">{m}</span>
                  ))}
                  <span className="text-xs text-amber-600 font-body font-semibold bg-amber-50 px-2.5 py-1 rounded-full">★ {previewBook.rating}/5</span>
                </div>
                <h3 className="text-xs font-body font-semibold text-gray-400 uppercase tracking-widest mb-2">Résumé</h3>
                <p className="text-sm text-gray-600 font-body leading-relaxed mb-6">{previewBook.description}</p>
                <div className="flex gap-3">
                  <button
                    onClick={() => setPreviewBook(null)}
                    className="flex-1 py-2.5 rounded-full border-2 border-gray-200 text-sm font-body text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    Fermer
                  </button>
                  <button
                    onClick={() => navigate('/register')}
                    className="flex-1 py-2.5 rounded-full bg-amber-500 text-white text-sm font-body font-semibold hover:bg-amber-600 transition-colors"
                  >
                    S'inscrire pour emprunter
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
          <div>
            <span className="text-xs font-body font-semibold text-amber-600 tracking-widest uppercase">Catalogue</span>
            <h2 className="font-display text-4xl font-bold text-forest-900 mt-1">
              Explorez nos livres
            </h2>
          </div>
          <Button variant="outline" size="sm" onClick={() => navigate('/register')}>
            Voir tout le catalogue <ChevronRight size={14} className="ml-1" />
          </Button>
        </div>

        {/* Genre filter */}
        <div className="flex gap-2 flex-wrap mb-8">
          {genres.map(g => (
            <button
              key={g}
              onClick={() => setActiveGenre(g)}
              className={`px-4 py-1.5 rounded-full text-sm font-body font-medium transition-all ${
                activeGenre === g
                  ? 'bg-forest-700 text-white shadow-md'
                  : 'bg-gray-100 text-gray-600 hover:bg-forest-50 hover:text-forest-700'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        {/* Books grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {(filtered.length ? filtered : books.slice(0, 4)).map(book => (
            <div
              key={book.id}
              className="group cursor-pointer"
              onClick={() => setPreviewBook(book)}
            >
              <div className="relative overflow-hidden rounded-xl mb-3 aspect-[3/4] bg-gray-100">
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center">
                  <div className="flex items-center gap-1.5 bg-white/90 text-forest-800 text-xs font-body font-semibold px-3 py-1.5 rounded-full">
                    <Eye size={12} />
                    Voir le résumé
                  </div>
                </div>
                {!book.available && (
                  <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-body px-2 py-0.5 rounded-full">
                    Indisponible
                  </div>
                )}
                {book.available && (
                  <div className="absolute top-2 right-2 bg-forest-500 text-white text-xs font-body px-2 py-0.5 rounded-full">
                    Disponible
                  </div>
                )}
              </div>
              <h4 className="font-body font-semibold text-gray-800 text-sm mb-0.5 line-clamp-1">{book.title}</h4>
              <p className="text-xs text-gray-500 font-body mb-1">{book.author}</p>
              <div className="flex items-center gap-1">
                <Star size={11} className="text-amber-400 fill-amber-400" />
                <span className="text-xs text-gray-500 font-body">{book.rating}</span>
                <span className="text-xs text-gray-300 mx-1">·</span>
                <span className="text-xs text-gray-400 font-body">{book.genre}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ─── CTA ──────────────────────────────────────────────────────────────────────
const CTASection: React.FC = () => {
  const navigate = useNavigate();
  return (
    <section className="py-20 bg-cream">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div
          className="rounded-3xl p-12 relative overflow-hidden"
          style={{ background: 'linear-gradient(135deg, #1e441e, #2d6b2d)' }}
        >
          <div className="absolute top-0 right-0 w-64 h-64 bg-amber-400/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-2xl" />
          <div className="relative z-10">
            <div className="text-4xl mb-4">📚</div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
              Prêt à commencer votre aventure littéraire ?
            </h2>
            <p className="text-forest-200 font-body mb-8 max-w-xl mx-auto">
              Rejoignez plus de 1 200 lecteurs qui utilisent BiblioTech chaque jour. Inscription gratuite, sans engagement.
            </p>
            <div className="flex gap-4 justify-center flex-wrap">
              <Button variant="secondary" size="lg" onClick={() => navigate('/register')}>
                Créer mon compte gratuit
                <ArrowRight size={16} className="ml-2" />
              </Button>
              <Button
                variant="ghost"
                size="lg"
                onClick={() => navigate('/login')}
                className="text-white hover:bg-white/10"
              >
                Déjà membre ? Connexion
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ─── Footer ───────────────────────────────────────────────────────────────────
const Footer: React.FC = () => (
  <footer id="contact" className="bg-forest-900 text-white py-12">
    <div className="max-w-7xl mx-auto px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-amber-500 rounded-lg flex items-center justify-center">
              <BookOpen size={16} className="text-white" />
            </div>
            <span className="font-display text-lg font-bold">
              Biblio<span className="text-amber-400">Tech</span>
            </span>
          </div>
          <p className="text-forest-300 text-sm font-body leading-relaxed">
            Votre bibliothèque numérique pour un accès illimité à la connaissance.
          </p>
        </div>
        {[
          { title: 'Service', links: ['Catalogue', 'Emprunts', 'Réservations', 'Historique'] },
          { title: 'Compte', links: ['Inscription', 'Connexion', 'Mon profil', 'Paramètres'] },
          { title: 'Support', links: ['Aide', 'FAQ', 'Contact', 'À propos'] },
        ].map(col => (
          <div key={col.title}>
            <h4 className="font-body font-semibold text-white mb-3 text-sm">{col.title}</h4>
            <ul className="space-y-2">
              {col.links.map(link => (
                <li key={link}>
                  <a href="#" className="text-forest-300 text-sm font-body hover:text-amber-400 transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-forest-700 pt-6 text-center text-xs text-forest-400 font-body">
        © 2025 BiblioTech. Tous droits réservés. Fait avec ❤️ pour les amoureux des livres.
      </div>
    </div>
  </footer>
);

// ─── Main export ──────────────────────────────────────────────────────────────
const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <FeaturesSection />
      <CatalogueSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default LandingPage;
