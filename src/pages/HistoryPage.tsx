import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, Clock, Library } from 'lucide-react';
import { Badge, Card } from '../components/ui/Cards';
import Button from '../components/ui/Button';
import { useLibrary } from '../hooks/useLibrary';

const HistoryPage: React.FC = () => {
  const { borrowedBooks } = useLibrary();
  const navigate = useNavigate();
  const sorted = [...borrowedBooks].sort(
    (a, b) => new Date(b.borrowDate).getTime() - new Date(a.borrowDate).getTime()
  );

  const statusMap: Record<string, { label: string; variant: 'success' | 'danger' | 'neutral'; icon: React.ReactNode }> = {
    active:   { label: 'En cours',  variant: 'success', icon: <Clock size={13} className="text-forest-500" /> },
    overdue:  { label: 'En retard', variant: 'danger',  icon: <XCircle size={13} className="text-red-500" /> },
    returned: { label: 'Retourné',  variant: 'neutral', icon: <CheckCircle size={13} className="text-gray-400" /> },
  };

  if (sorted.length === 0) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div>
          <h1 className="font-display text-2xl font-bold text-gray-800">Historique</h1>
          <p className="text-sm text-gray-500 font-body mt-0.5">Aucun emprunt enregistré</p>
        </div>
        <Card>
          <div className="text-center py-14">
            <div className="w-14 h-14 bg-amber-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Library size={24} className="text-amber-400" />
            </div>
            <h3 className="font-display text-lg font-semibold text-gray-600 mb-2">Historique vide</h3>
            <p className="text-sm text-gray-400 font-body mb-6">Vos emprunts apparaîtront ici une fois effectués.</p>
            <Button variant="primary" onClick={() => navigate('/dashboard/catalogue')}>Parcourir le catalogue</Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-800">Historique</h1>
        <p className="text-sm text-gray-500 font-body mt-0.5">
          {sorted.length} emprunt(s) au total
        </p>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100">
                {['Livre', 'Auteur', 'Emprunté le', 'Retour prévu', 'Retourné le', 'Statut'].map(h => (
                  <th key={h} className="text-left text-xs text-gray-400 font-body font-medium pb-3 pr-4 whitespace-nowrap">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {sorted.map(book => (
                <tr key={book.id} className="hover:bg-gray-50/50 transition-colors">
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-3">
                      <img src={book.cover} alt={book.title} className="w-8 h-11 object-cover rounded-lg flex-shrink-0" />
                      <span className="font-body font-medium text-gray-800 line-clamp-1 max-w-[140px]">{book.title}</span>
                    </div>
                  </td>
                  <td className="py-3 pr-4 text-gray-500 font-body text-xs whitespace-nowrap">{book.author}</td>
                  <td className="py-3 pr-4 text-gray-500 font-body text-xs whitespace-nowrap">
                    {new Date(book.borrowDate).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="py-3 pr-4 text-gray-500 font-body text-xs whitespace-nowrap">
                    {new Date(book.dueDate).toLocaleDateString('fr-FR')}
                  </td>
                  <td className="py-3 pr-4 text-gray-500 font-body text-xs whitespace-nowrap">
                    {book.returnDate ? new Date(book.returnDate).toLocaleDateString('fr-FR') : '—'}
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-1.5">
                      {statusMap[book.status].icon}
                      <Badge variant={statusMap[book.status].variant}>{statusMap[book.status].label}</Badge>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};

export default HistoryPage;
