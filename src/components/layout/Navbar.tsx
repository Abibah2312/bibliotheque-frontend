import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Menu, X } from 'lucide-react';
import Button from '../ui/Button';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const links = [
    { label: 'Accueil', href: '#hero' },
    { label: 'Catalogue', href: '#catalogue' },
    { label: 'Fonctionnalités', href: '#features' },
    { label: 'Contact', href: '#contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      scrolled
        ? 'bg-white/95 backdrop-blur-md shadow-md py-3'
        : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-9 h-9 bg-amber-500 rounded-xl flex items-center justify-center">
            <BookOpen size={18} className="text-white" />
          </div>
          <span className={`font-display text-xl font-bold transition-colors duration-300 ${
            scrolled ? 'text-forest-800' : 'text-white'
          }`}>
            Biblio<span className={scrolled ? 'text-amber-500' : 'text-amber-300'}>Tech</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm font-body font-medium transition-colors duration-300 ${
                scrolled
                  ? 'text-gray-600 hover:text-forest-700'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => navigate('/login')}
            className={`text-sm font-body font-medium px-4 py-2 rounded-full transition-all duration-300 ${
              scrolled
                ? 'text-forest-700 hover:bg-forest-50'
                : 'text-white hover:bg-white/10'
            }`}
          >
            Se connecter
          </button>
          <button
            onClick={() => navigate('/register')}
            className={`text-sm font-body font-medium px-5 py-2 rounded-full transition-all duration-300 ${
              scrolled
                ? 'bg-forest-700 text-white hover:bg-forest-800 shadow-md'
                : 'bg-amber-500 text-white hover:bg-amber-400 shadow-md'
            }`}
          >
            S'inscrire
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`md:hidden transition-colors ${scrolled ? 'text-forest-700' : 'text-white'}`}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3 shadow-lg">
          {links.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="block text-sm font-body text-gray-600 py-2 hover:text-forest-700 transition-colors"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-3 pt-2">
            <button
              onClick={() => { navigate('/login'); setMobileOpen(false); }}
              className="flex-1 text-sm font-body font-medium py-2 rounded-full border-2 border-forest-700 text-forest-700 hover:bg-forest-50 transition-colors"
            >
              Se connecter
            </button>
            <button
              onClick={() => { navigate('/register'); setMobileOpen(false); }}
              className="flex-1 text-sm font-body font-medium py-2 rounded-full bg-forest-700 text-white hover:bg-forest-800 transition-colors"
            >
              S'inscrire
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
