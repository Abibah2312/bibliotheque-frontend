import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowLeft, CheckCircle, AlertCircle } from 'lucide-react';
import emailjs from 'emailjs-com';
import AuthLayout from '../components/auth/AuthLayout';
import Input from '../components/ui/Input';
import Button from '../components/ui/Button';

const EMAILJS_SERVICE_ID  = 'service_tqo4fdm';
const EMAILJS_TEMPLATE_ID = 'template_y9ul1kg';
const EMAILJS_PUBLIC_KEY  = '21hbxV8k5rzCTME9u';

const ForgotPasswordPage: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!email) return;
    setLoading(true);

    const resetToken = Math.random().toString(36).substring(2, 15);
    const resetLink = `${window.location.origin}/reset-password?token=${resetToken}&email=${encodeURIComponent(email)}`;

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          to_email: email,
          to_name: email.split('@')[0],
          reset_link: resetLink,
        },
        EMAILJS_PUBLIC_KEY
      );
      setSent(true);
    } catch (err) {
      setError("Impossible d'envoyer l'email. Veuillez réessayer.");
    }

    setLoading(false);
  };

  if (sent) {
    return (
      <AuthLayout>
        <div className="animate-fade-up text-center">
          <div className="w-16 h-16 bg-forest-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-8 h-8 text-forest-600" />
          </div>
          <h1 className="font-display text-2xl font-bold text-gray-900 mb-3">Email envoyé !</h1>
          <p className="text-sm text-gray-500 font-body mb-2">
            Un lien de réinitialisation a été envoyé à :
          </p>
          <p className="text-sm font-semibold text-forest-700 font-body mb-6">{email}</p>
          <p className="text-xs text-gray-400 font-body mb-8">
            Vérifiez votre boîte de réception et vos spams. Le lien est valable 30 minutes.
          </p>
          <Link to="/login">
            <Button variant="primary" fullWidth>Retour à la connexion</Button>
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <div className="animate-fade-up">
        <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center mb-6">
          <Mail className="w-6 h-6 text-amber-600" />
        </div>
        <h1 className="font-display text-3xl font-bold text-gray-900 mb-2">
          Mot de passe oublié ?
        </h1>
        <p className="text-sm text-gray-500 font-body mb-8">
          Entrez votre adresse email et nous vous enverrons un lien pour réinitialiser votre mot de passe.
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

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-xl px-4 py-3 flex items-center gap-2 text-sm text-red-600 font-body">
              <AlertCircle size={16} />
              {error}
            </div>
          )}

          <Button type="submit" variant="secondary" size="lg" fullWidth disabled={loading || !email}>
            {loading ? (
              <span className="flex items-center gap-2">
                <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/>
                </svg>
                Envoi en cours...
              </span>
            ) : 'ENVOYER LE LIEN'}
          </Button>
        </form>

        <Link
          to="/login"
          className="mt-6 flex items-center justify-center gap-2 text-sm font-body text-gray-500 hover:text-forest-700 transition-colors"
        >
          <ArrowLeft size={16} />
          Retour à la connexion
        </Link>
      </div>
    </AuthLayout>
  );
};

export default ForgotPasswordPage;
