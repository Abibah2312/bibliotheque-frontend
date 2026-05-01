import React, { useState } from 'react';
import { User, Mail, Calendar, BookOpen, Edit2, Save } from 'lucide-react';
import { Card } from '../components/ui/Cards';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import { useAuth } from '../hooks/useAuth';

const ProfilePage: React.FC = () => {
  const { user } = useAuth();
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-800">Mon profil</h1>
        <p className="text-sm text-gray-500 font-body mt-0.5">Gérez vos informations personnelles</p>
      </div>

      {/* Profile card */}
      <Card>
        <div className="flex items-center gap-5 mb-6">
          <div className="w-20 h-20 rounded-2xl bg-amber-400 flex items-center justify-center text-forest-900 font-display font-bold text-3xl">
            {user?.name?.charAt(0)}
          </div>
          <div>
            <h2 className="font-display text-xl font-bold text-gray-800">{user?.name}</h2>
            <p className="text-sm text-gray-500 font-body">{user?.email}</p>
            <p className="text-xs text-forest-600 font-body mt-1 flex items-center gap-1">
              <Calendar size={11} />
              Membre depuis {user?.memberSince ? new Date(user.memberSince).toLocaleDateString('fr-FR', { year: 'numeric', month: 'long' }) : ''}
            </p>
          </div>
          <div className="ml-auto">
            <Button
              variant={editing ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setEditing(!editing)}
            >
              {editing ? <><Save size={14} className="mr-1.5" />Sauvegarder</> : <><Edit2 size={14} className="mr-1.5" />Modifier</>}
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-gray-50 rounded-2xl">
          {[
            { icon: <BookOpen size={16} />, value: user?.totalBorrowed ?? 0, label: 'Livres lus' },
            { icon: <BookOpen size={16} />, value: 3, label: 'En cours' },
            { icon: <BookOpen size={16} />, value: 1, label: 'En retard' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-2xl font-bold text-forest-700">{stat.value}</p>
              <p className="text-xs text-gray-500 font-body">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Form */}
        {editing ? (
          <div className="space-y-4">
            <Input label="Nom complet" value={name} onChange={e => setName(e.target.value)} />
            <Input label="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} />
          </div>
        ) : (
          <div className="space-y-3">
            {[
              { icon: <User size={15} />, label: 'Nom', value: user?.name },
              { icon: <Mail size={15} />, label: 'Email', value: user?.email },
            ].map(field => (
              <div key={field.label} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl">
                <div className="text-forest-600">{field.icon}</div>
                <div>
                  <p className="text-xs text-gray-400 font-body">{field.label}</p>
                  <p className="text-sm font-medium text-gray-800 font-body">{field.value}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};

export default ProfilePage;
