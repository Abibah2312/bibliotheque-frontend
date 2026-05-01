import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen } from 'lucide-react';

interface AuthLayoutProps {
  children: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children }) => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex bg-gray-900">
      {/* Left panel - Form */}
      <div className="w-full md:w-1/2 flex flex-col justify-center items-center px-8 py-12 bg-white">
        <div className="w-full max-w-md">
          {/* Logo */}
          <div
            className="flex items-center gap-2.5 mb-10 cursor-pointer"
            onClick={() => navigate('/')}
          >
            <div className="w-10 h-10 bg-forest-700 rounded-xl flex items-center justify-center">
              <BookOpen size={20} className="text-amber-400" />
            </div>
            <span className="font-display text-2xl font-bold text-forest-800">
              Biblio<span className="text-amber-500">Tech</span>
            </span>
          </div>

          {children}
        </div>
      </div>

      {/* Right panel - Illustration */}
      <div className="hidden md:flex md:w-1/2 bg-parchment flex-col items-center justify-center relative overflow-hidden">
        {/* Decorative background */}
        <div className="absolute inset-0 bg-gradient-to-br from-forest-100 via-parchment to-amber-50" />
        
        {/* Geometric decorations */}
        <div className="absolute top-10 right-10 w-24 h-24 border-2 border-forest-200 rounded-2xl opacity-50 rotate-12" />
        <div className="absolute bottom-20 left-10 w-16 h-16 bg-amber-200 rounded-full opacity-40" />
        <div className="absolute top-1/3 left-8 w-8 h-8 bg-forest-300 rounded-lg opacity-30 -rotate-6" />

        {/* SVG Book illustration */}
        <div className="relative z-10 flex flex-col items-center text-center px-12">
          <svg viewBox="0 0 300 300" className="w-72 h-72 mb-6" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Bookshelf */}
            <rect x="30" y="230" width="240" height="12" rx="4" fill="#2d6b2d" opacity="0.3"/>
            
            {/* Book 1 - tall green */}
            <rect x="50" y="150" width="32" height="80" rx="3" fill="#2d6b2d"/>
            <rect x="50" y="150" width="6" height="80" rx="2" fill="#1e441e"/>
            <rect x="58" y="165" width="16" height="2" rx="1" fill="#bcdcbc"/>
            <rect x="58" y="170" width="12" height="2" rx="1" fill="#bcdcbc"/>
            
            {/* Book 2 - amber */}
            <rect x="87" y="160" width="28" height="70" rx="3" fill="#f59e0b"/>
            <rect x="87" y="160" width="6" height="70" rx="2" fill="#d97706"/>
            <rect x="95" y="175" width="12" height="2" rx="1" fill="#fff8"/>
            
            {/* Book 3 - small olive */}
            <rect x="120" y="175" width="22" height="55" rx="3" fill="#5ea45e"/>
            <rect x="120" y="175" width="5" height="55" rx="2" fill="#3d863d"/>
            
            {/* Book 4 - forest tall */}
            <rect x="148" y="140" width="35" height="90" rx="3" fill="#19381a"/>
            <rect x="148" y="140" width="7" height="90" rx="2" fill="#1e441e"/>
            <rect x="157" y="158" width="18" height="2" rx="1" fill="#bcdcbc"/>
            <rect x="157" y="163" width="14" height="2" rx="1" fill="#bcdcbc"/>
            <rect x="157" y="168" width="16" height="2" rx="1" fill="#bcdcbc"/>
            
            {/* Book 5 - cream */}
            <rect x="188" y="168" width="25" height="62" rx="3" fill="#faf6f0"/>
            <rect x="188" y="168" width="5" height="62" rx="2" fill="#f5ede0"/>
            <rect x="195" y="182" width="11" height="2" rx="1" fill="#2d6b2d" opacity="0.5"/>
            
            {/* Book 6 - red */}
            <rect x="218" y="155" width="30" height="75" rx="3" fill="#dc2626"/>
            <rect x="218" y="155" width="6" height="75" rx="2" fill="#b91c1c"/>
            
            {/* Open book floating */}
            <g transform="translate(95, 60)">
              <path d="M50 0 L50 80" stroke="#2d6b2d" strokeWidth="2"/>
              <path d="M50 0 Q25 5 0 20 L0 80 Q25 65 50 80" fill="#faf6f0" stroke="#d1c5b0" strokeWidth="1"/>
              <path d="M50 0 Q75 5 100 20 L100 80 Q75 65 50 80" fill="#f5ede0" stroke="#d1c5b0" strokeWidth="1"/>
              {/* Lines on pages */}
              <line x1="8" y1="30" x2="42" y2="25" stroke="#ccc" strokeWidth="1.5"/>
              <line x1="8" y1="38" x2="40" y2="33" stroke="#ccc" strokeWidth="1.5"/>
              <line x1="8" y1="46" x2="42" y2="41" stroke="#ccc" strokeWidth="1.5"/>
              <line x1="58" y1="25" x2="92" y2="30" stroke="#ccc" strokeWidth="1.5"/>
              <line x1="60" y1="33" x2="92" y2="38" stroke="#ccc" strokeWidth="1.5"/>
              <line x1="58" y1="41" x2="92" y2="46" stroke="#ccc" strokeWidth="1.5"/>
            </g>

            {/* Stars/sparkles */}
            <circle cx="40" cy="100" r="3" fill="#f59e0b" opacity="0.7"/>
            <circle cx="265" cy="120" r="4" fill="#2d6b2d" opacity="0.5"/>
            <circle cx="255" cy="200" r="3" fill="#f59e0b" opacity="0.6"/>
          </svg>

          <h2 className="font-display text-2xl font-bold text-forest-800 mb-2">
            Votre bibliothèque numérique
          </h2>
          <p className="font-body text-forest-600 text-sm max-w-xs leading-relaxed">
            Accédez à des milliers de livres, gérez vos emprunts et explorez de nouveaux horizons littéraires.
          </p>

          {/* Stats chips */}
          <div className="flex gap-4 mt-8">
            {[
              { value: '2 400+', label: 'Livres' },
              { value: '150+', label: 'Auteurs' },
              { value: '98%', label: 'Satisfaits' },
            ].map(stat => (
              <div key={stat.label} className="bg-white/60 backdrop-blur-sm rounded-2xl px-4 py-3 text-center border border-white/80">
                <p className="font-display font-bold text-forest-800 text-lg">{stat.value}</p>
                <p className="text-xs text-forest-600 font-body">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthLayout;
