import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import AuthLayout from '../components/auth/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';
import { useAuth } from '../hooks/useAuth';

const RegisterPage: React.FC = () => {
  const navigate = useNavigate();
  const { register } = useAuth();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const passwordRules = [
    { label: 'Au moins 6 caractères', valid: password.length >= 6 },
    { label: 'Contient une majuscule', valid: /[A-Z]/.test(password) },
    { label: 'Contient un chiffre', valid: /[0-9]/.test(password) },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!name || !email || !password) {
      setError('Veuillez remplir tous les champs.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }
    if (password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caractères.');
      return;
    }
    setLoading(true);
    const success = await register(name, email, password);
    setLoading(false);
    if (success) navigate('/dashboard');
    else setError('Une erreur est survenue. Veuillez réessayer.');
  };

  return (
    <AuthLayout>
      <div className="animate-fade-up">
        <p className="text-sm font-body text-amber-600 font-semibold mb-1">Rejoignez-nous !</p>
        <h1 className="font-display text-3xl font-bold text-gray-900 mb-2">Inscription</h1>
        <p className="text-sm text-gray-500 font-body mb-8">
          Créez votre compte et commencez à explorer notre bibliothèque.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Nom complet"
            type="text"
            placeholder="Aminata Diallo"
            value={name}
            onChange={e => setName(e.target.value)}
            required
          />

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

          {/* Password strength */}
          {password && (
            <div className="flex gap-3 flex-wrap">
              {passwordRules.map(rule => (
                <div key={rule.label} className={`flex items-center gap-1 text-xs font-body ${rule.valid ? 'text-forest-600' : 'text-gray-400'}`}>
                  <CheckCircle2 size={12} className={rule.valid ? 'text-forest-500' : 'text-gray-300'} />
                  {rule.label}
                </div>
              ))}
            </div>
          )}

          <Input
            label="Confirmer le mot de passe"
            type="password"
            placeholder="••••••••"
            value={confirmPassword}
            onChange={e => setConfirmPassword(e.target.value)}
            required
            error={confirmPassword && password !== confirmPassword ? 'Les mots de passe ne correspondent pas' : undefined}
          />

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
            className="mt-2"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
                Création du compte...
              </span>
            ) : "CRÉER MON COMPTE"}
          </Button>
        </form>

        <p className="mt-6 text-center text-sm font-body text-gray-500">
          Déjà un compte ?{' '}
          <Link to="/login" className="text-amber-600 hover:text-amber-700 font-semibold transition-colors">
            Se connecter
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
};

export default RegisterPage;
