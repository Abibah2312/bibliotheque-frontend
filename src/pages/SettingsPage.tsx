import React, { useState } from 'react';
import { Bell, Moon, Globe, Shield } from 'lucide-react';
import { Card } from '../components/ui/Cards';

interface ToggleProps {
  enabled: boolean;
  onChange: () => void;
}
const Toggle: React.FC<ToggleProps> = ({ enabled, onChange }) => (
  <button
    onClick={onChange}
    className={`relative w-10 h-5 rounded-full transition-colors ${enabled ? 'bg-forest-600' : 'bg-gray-200'}`}
  >
    <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${enabled ? 'translate-x-5' : 'translate-x-0.5'}`} />
  </button>
);

const SettingsPage: React.FC = () => {
  const [settings, setSettings] = useState({
    emailNotifs: true,
    smsNotifs: false,
    darkMode: false,
    newsletter: true,
    twoFactor: false,
    publicProfile: true,
  });

  const toggle = (key: keyof typeof settings) => setSettings(s => ({ ...s, [key]: !s[key] }));

  const sections = [
    {
      title: 'Notifications',
      icon: <Bell size={18} />,
      items: [
        { label: 'Rappels d\'emprunt par email', desc: 'Recevez des rappels avant la date de retour', key: 'emailNotifs' as const },
        { label: 'Notifications SMS', desc: 'Alertes SMS pour les emprunts en retard', key: 'smsNotifs' as const },
        { label: 'Newsletter BiblioTech', desc: 'Nouvelles acquisitions et actualités', key: 'newsletter' as const },
      ],
    },
    {
      title: 'Apparence',
      icon: <Moon size={18} />,
      items: [
        { label: 'Mode sombre', desc: 'Basculer vers le thème sombre', key: 'darkMode' as const },
      ],
    },
    {
      title: 'Confidentialité & Sécurité',
      icon: <Shield size={18} />,
      items: [
        { label: 'Authentification à deux facteurs', desc: 'Sécurisez votre compte avec 2FA', key: 'twoFactor' as const },
        { label: 'Profil public', desc: 'Permettre aux autres membres de voir votre profil', key: 'publicProfile' as const },
      ],
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-800">Paramètres</h1>
        <p className="text-sm text-gray-500 font-body mt-0.5">Personnalisez votre expérience BiblioTech</p>
      </div>

      {sections.map(section => (
        <Card key={section.title}>
          <div className="flex items-center gap-2 mb-4 text-forest-700">
            {section.icon}
            <h3 className="font-body font-semibold text-gray-800">{section.title}</h3>
          </div>
          <div className="space-y-4">
            {section.items.map(item => (
              <div key={item.key} className="flex items-center justify-between py-2">
                <div>
                  <p className="text-sm font-body font-medium text-gray-700">{item.label}</p>
                  <p className="text-xs text-gray-400 font-body">{item.desc}</p>
                </div>
                <Toggle enabled={settings[item.key]} onChange={() => toggle(item.key)} />
              </div>
            ))}
          </div>
        </Card>
      ))}
    </div>
  );
};

export default SettingsPage;
