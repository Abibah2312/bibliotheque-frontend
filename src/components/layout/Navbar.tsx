import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Menu, X } from 'lucide-react';
import Button from '../ui/Button';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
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
      scrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'
    }`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => navigate('/')}>
          <div className="w-9 h-9 bg-forest-700 rounded-xl flex items-center justify-center">
            <BookOpen size={18} className="text-amber-400" />
          </div>
          <span className="font-display text-xl font-bold text-forest-800">
            Biblio<span className="text-amber-500">Tech</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {links.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-body font-medium text-grey-600 hover:text-forest-700 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
            Se connecter
          </Button>
          <Button variant="primary" size="sm" onClick={() => navigate('/register')}>
            S'inscrire
          </Button>
        </div>

        {/* Mobile hamburger */}
        <button
          className="md:hidden text-forest-700"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3">
          {links.map(link => (
            <a
              key={link.label}
              href={link.href}
              className="block text-sm font-body text-gray-600 py-2"
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-3 pt-2">
            <Button variant="outline" size="sm" fullWidth onClick={() => navigate('/login')}>
              Se connecter
            </Button>
            <Button variant="primary" size="sm" fullWidth onClick={() => navigate('/register')}>
              S'inscrire
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
