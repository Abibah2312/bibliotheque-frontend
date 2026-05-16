import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { BookOpen, BookMarked, Clock, AlertTriangle, Library } from 'lucide-react';
import { StatCard, Card, Badge } from '../components/ui/Cards';
import { useAuth } from '../hooks/useAuth';
import { useLibrary } from '../hooks/useLibrary';
import { genreData } from '../data/mockData';
import Button from '../components/ui/Button';

const statusMap: Record<string, { label: string; variant: 'success' | 'warning' | 'danger' | 'neutral' }> = {
  active: { label: 'En cours', variant: 'success' },
  overdue: { label: 'En retard', variant: 'danger' },
  returned: { label: 'Retourné', variant: 'neutral' },
};

const DashboardPage: React.FC = () => {
  const { user } = useAuth();
  const { borrowedBooks } = useLibrary();
  const navigate = useNavigate();

  const activeBooks = borrowedBooks.filter(b => b.status !== 'returned');
  const overdueBooks = borrowedBooks.filter(b => b.status === 'overdue');
  const returnedBooks = borrowedBooks.filter(b => b.status === 'returned');

  // Build monthly chart data from actual borrows
  const monthNames = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Jun', 'Jul', 'Aoû', 'Sep', 'Oct', 'Nov', 'Déc'];
  const currentMonth = new Date().getMonth();
  const last6Months = Array.from({ length: 6 }, (_, i) => {
    const m = (currentMonth - 5 + i + 12) % 12;
    const count = borrowedBooks.filter(b => new Date(b.borrowDate).getMonth() === m).length;
    const returned = borrowedBooks.filter(b => b.returnDate && new Date(b.returnDate).getMonth() === m).length;
    return { month: monthNames[m], emprunts: count, retours: returned };
  });

  const stats = [
    {
      label: 'Emprunts en cours',
      value: activeBooks.length,
      change: activeBooks.length === 0 ? 'Aucun emprunt' : `${activeBooks.length} livre(s)`,
      positive: true,
      icon: <BookOpen size={18} />,
      color: 'forest' as const,
    },
    {
      label: 'Total emprunts',
      value: user?.totalBorrowed ?? 0,
      change: borrowedBooks.length === 0 ? 'Commencez à emprunter' : `${borrowedBooks.length} au total`,
      positive: true,
      icon: <BookMarked size={18} />,
      color: 'amber' as const,
    },
    {
      label: 'Retournés',
      value: returnedBooks.length,
      change: returnedBooks.length === 0 ? 'Aucun retour' : 'livres rendus',
      positive: true,
      icon: <Clock size={18} />,
      color: 'blue' as const,
    },
    {
      label: 'En retard',
      value: overdueBooks.length,
      change: overdueBooks.length === 0 ? 'Tout est à jour ✓' : 'à retourner',
      positive: overdueBooks.length === 0,
      icon: <AlertTriangle size={18} />,
      color: 'rose' as const,
    },
  ];

  // Empty state
  if (borrowedBooks.length === 0) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-800">
            Bonjour, {user?.name?.split(' ')[0]} 👋
          </h1>
          <p className="text-sm text-gray-500 font-body mt-0.5">Voici votre tableau de bord bibliothèque</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(stat => <StatCard key={stat.label} {...stat} />)}
        </div>

        {/* Empty state illustration */}
        <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-16 text-center">
          <div className="w-16 h-16 bg-forest-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Library size={28} className="text-forest-400" />
          </div>
          <h3 className="font-display text-xl font-semibold text-gray-700 mb-2">
            Votre bibliothèque est vide
          </h3>
          <p className="text-sm text-gray-400 font-body max-w-xs mx-auto mb-6">
            Explorez notre catalogue et empruntez votre premier livre pour commencer à voir vos statistiques ici.
          </p>
          <Button variant="primary" onClick={() => navigate('/dashboard/catalogue')}>
            <BookOpen size={16} className="mr-2" />
            Explorer le catalogue
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-800">
          Bonjour, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-sm text-gray-500 font-body mt-0.5">Voici un aperçu de votre activité bibliothèque</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(stat => <StatCard key={stat.label} {...stat} />)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2" title="Emprunts & Retours (6 derniers mois)">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={last6Months} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorEmprunts" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2d6b2d" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#2d6b2d" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorRetours" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.15}/>
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af', fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af', fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontFamily: 'DM Sans', fontSize: '12px' }} />
              <Area type="monotone" dataKey="emprunts" stroke="#2d6b2d" strokeWidth={2} fill="url(#colorEmprunts)" name="Emprunts" />
              <Area type="monotone" dataKey="retours" stroke="#f59e0b" strokeWidth={2} fill="url(#colorRetours)" name="Retours" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        <Card title="Genres empruntés">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={genreData} cx="50%" cy="50%" innerRadius={55} outerRadius={80} paddingAngle={4} dataKey="value">
                {genreData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontFamily: 'DM Sans', fontSize: '12px' }} formatter={(value: number) => [`${value}%`, '']} />
            </PieChart>
          </ResponsiveContainer>
          <div className="space-y-2 mt-2">
            {genreData.map(item => (
              <div key={item.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ background: item.color }} />
                  <span className="text-xs text-gray-600 font-body">{item.name}</span>
                </div>
                <span className="text-xs font-semibold text-gray-700 font-body">{item.value}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Emprunts en cours">
          {activeBooks.length === 0 ? (
            <div className="text-center py-6 text-gray-400 font-body text-sm">Aucun emprunt actif.</div>
          ) : (
            <div className="space-y-3">
              {activeBooks.slice(0, 4).map(book => (
                <div key={book.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                  <img src={book.cover} alt={book.title} className="w-10 h-14 object-cover rounded-lg flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-gray-800 font-body truncate">{book.title}</p>
                    <p className="text-xs text-gray-500 font-body">{book.author}</p>
                    <p className="text-xs text-gray-400 font-body mt-0.5">
                      Retour le {new Date(book.dueDate).toLocaleDateString('fr-FR')}
                    </p>
                  </div>
                  <Badge variant={statusMap[book.status].variant}>{statusMap[book.status].label}</Badge>
                </div>
              ))}
              {activeBooks.length > 4 && (
                <button onClick={() => navigate('/dashboard/borrows')} className="text-xs text-forest-600 font-body hover:underline w-full text-center pt-1">
                  Voir tous les emprunts ({activeBooks.length})
                </button>
              )}
            </div>
          )}
        </Card>

        <Card title="Activité mensuelle">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={last6Months} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barSize={14} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af', fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af', fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontFamily: 'DM Sans', fontSize: '12px' }} />
              <Legend wrapperStyle={{ fontFamily: 'DM Sans', fontSize: '11px', color: '#9ca3af' }} />
              <Bar dataKey="emprunts" fill="#2d6b2d" radius={[4, 4, 0, 0]} name="Emprunts" />
              <Bar dataKey="retours" fill="#f59e0b" radius={[4, 4, 0, 0]} name="Retours" />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>
    </div>
  );
};

export default DashboardPage;
