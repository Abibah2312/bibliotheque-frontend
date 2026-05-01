import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useAuth } from '../hooks/useAuth';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email || !password) {
      setError('Veuillez remplir tous les champs.');
      return;
    }
    setLoading(true);
    const success = await login(email, password);
    setLoading(false);
    if (success) {
      navigate('/dashboard');
    } else {
      setError('Email ou mot de passe incorrect.');
    }
  };

  return (
    <AuthLayout>
      <div className="animate-fade-up">
        <p className="text-sm font-body text-amber-600 font-semibold mb-1">Bienvenue !</p>
        <h1 className="font-display text-3xl font-bold text-gray-900 mb-2">Connexion</h1>
        <p className="text-sm text-gray-500 font-body mb-8">
          Accédez à votre espace bibliothèque personnel.
        </p>

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            label="Email"
            type="email"
            placeholder="votre@email.com"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
          />

          <Input
            label="Mot de passe"
            type={showPassword ? 'text' : 'password'}
            placeholder="••••••••"
            value={password}
            onChange={e => setPassword(e.target.value)}
            required
            rightElement={
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="text-gray-400 hover:text-forest-600 transition-colors"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            }
          />

          <div className="flex justify-end">
            <Link
              to="/forgot-password"
              className="text-sm text-amber-600 hover:text-amber-700 font-body font-medium transition-colors"
            >
              Mot de passe oublié ?
            </Link>
          </div>

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 text-sm text-red-600 font-body">
              {error}
            </div>
          )}

          <Button
            type="submit"
            variant="secondary"
            size="lg"
            fullWidth
            disabled={loading}
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
                Connexion...
              </span>
            ) : 'SE CONNECTER'}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm font-body text-gray-500">
          Pas encore de compte ?{' '}
          <Link to="/register" className="text-amber-600 hover:text-amber-700 font-semibold transition-colors">
            S'inscrire
          </Link>
        </p>

        {/* Demo hint */}
        <div className="mt-6 p-3 bg-forest-50 rounded-xl border border-forest-100">
          <p className="text-xs text-forest-600 font-body text-center">
            <span className="font-semibold">Demo :</span> n'importe quel email + mot de passe ≥ 6 caractères
          </p>
        </div>
      </div>
    </AuthLayout>
  );
};

export default LoginPage;
