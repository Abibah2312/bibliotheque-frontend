import React from 'react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts';
import { BookOpen, BookMarked, Clock, AlertTriangle } from 'lucide-react';
import { StatCard, Card } from '../components/ui/Cards';
import { Badge } from '../components/ui/Cards';
import { borrowedBooks, monthlyBorrows, genreData } from '../data/mockData';
import { useAuth } from '../hooks/useAuth';

const DashboardPage: React.FC = () => {
  const { user } = useAuth();

  const stats = [
    {
      label: 'Livres empruntés',
      value: 3,
      change: '2 ce mois',
      positive: true,
      icon: <BookOpen size={18} />,
      color: 'forest' as const,
    },
    {
      label: 'Total historique',
      value: user?.totalBorrowed ?? 23,
      change: '+4 vs mois dernier',
      positive: true,
      icon: <BookMarked size={18} />,
      color: 'amber' as const,
    },
    {
      label: 'En attente de retour',
      value: 2,
      change: 'dans 12 jours',
      positive: true,
      icon: <Clock size={18} />,
      color: 'blue' as const,
    },
    {
      label: 'En retard',
      value: 1,
      change: '9 jours de retard',
      positive: false,
      icon: <AlertTriangle size={18} />,
      color: 'rose' as const,
    },
  ];

  const activeBooks = borrowedBooks.filter(b => b.status === 'active' || b.status === 'overdue');

  const statusMap: Record<string, { label: string; variant: 'success' | 'warning' | 'danger' | 'neutral' }> = {
    active: { label: 'En cours', variant: 'success' },
    overdue: { label: 'En retard', variant: 'danger' },
    returned: { label: 'Retourné', variant: 'neutral' },
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-800">
          Bonjour, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p className="text-sm text-gray-500 font-body mt-0.5">
          Voici un aperçu de votre activité bibliothèque
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map(stat => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Area chart - Emprunts vs Retours */}
        <Card className="lg:col-span-2" title="Emprunts & Retours">
          <div className="flex items-center gap-4 mb-4">
            {[
              { label: 'Emprunts', color: '#2d6b2d' },
              { label: 'Retours', color: '#f59e0b' },
            ].map(item => (
              <div key={item.label} className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full" style={{ background: item.color }} />
                <span className="text-xs text-gray-500 font-body">{item.label}</span>
              </div>
            ))}
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={monthlyBorrows} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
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
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontFamily: 'DM Sans', fontSize: '12px' }}
              />
              <Area type="monotone" dataKey="emprunts" stroke="#2d6b2d" strokeWidth={2} fill="url(#colorEmprunts)" name="Emprunts" />
              <Area type="monotone" dataKey="retours" stroke="#f59e0b" strokeWidth={2} fill="url(#colorRetours)" name="Retours" />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Pie chart - Genres */}
        <Card title="Genres préférés">
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={genreData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={4}
                dataKey="value"
              >
                {genreData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontFamily: 'DM Sans', fontSize: '12px' }}
                formatter={(value: number) => [`${value}%`, '']}
              />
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

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active borrows */}
        <Card title="Emprunts en cours">
          <div className="space-y-3">
            {activeBooks.map(book => (
              <div key={book.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-10 h-14 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-gray-800 font-body truncate">{book.title}</p>
                  <p className="text-xs text-gray-500 font-body">{book.author}</p>
                  <p className="text-xs text-gray-400 font-body mt-0.5">
                    Retour le {new Date(book.dueDate).toLocaleDateString('fr-FR')}
                  </p>
                </div>
                <Badge variant={statusMap[book.status].variant}>
                  {statusMap[book.status].label}
                </Badge>
              </div>
            ))}
          </div>
        </Card>

        {/* Bar chart - monthly activity */}
        <Card title="Activité mensuelle">
          <ResponsiveContainer width="100%" height={240}>
            <BarChart data={monthlyBorrows} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barSize={14} barGap={4}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" vertical={false} />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#9ca3af', fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#9ca3af', fontFamily: 'DM Sans' }} axisLine={false} tickLine={false} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.08)', fontFamily: 'DM Sans', fontSize: '12px' }}
              />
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
