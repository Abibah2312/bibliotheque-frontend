import React from 'react';
import { BookOpen, Calendar, RotateCcw } from 'lucide-react';
import { Badge, Card } from '../components/ui/Cards';
import Button from '../components/ui/Button';
import { borrowedBooks } from '../data/mockData';

const statusMap: Record<string, { label: string; variant: 'success' | 'warning' | 'danger' | 'neutral' }> = {
  active: { label: 'En cours', variant: 'success' },
  overdue: { label: 'En retard', variant: 'danger' },
  returned: { label: 'Retourné', variant: 'neutral' },
};

const BorrowsPage: React.FC = () => {
  const active = borrowedBooks.filter(b => b.status !== 'returned');

  const getDaysLeft = (dueDate: string) => {
    const diff = Math.ceil((new Date(dueDate).getTime() - Date.now()) / 86400000);
    return diff;
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-display text-2xl font-bold text-gray-800">Mes emprunts</h1>
        <p className="text-sm text-gray-500 font-body mt-0.5">
          {active.length} livre(s) actuellement emprunté(s)
        </p>
      </div>

      {active.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <BookOpen size={40} className="text-gray-300 mx-auto mb-3" />
            <p className="text-gray-500 font-body">Vous n'avez aucun emprunt en cours.</p>
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {active.map(book => {
            const daysLeft = getDaysLeft(book.dueDate);
            return (
              <div
                key={book.id}
                className={`bg-white rounded-2xl border p-5 flex gap-4 hover:shadow-md transition-shadow ${
                  book.status === 'overdue' ? 'border-red-200 bg-red-50/30' : 'border-gray-100'
                }`}
              >
                <img
                  src={book.cover}
                  alt={book.title}
                  className="w-16 h-22 object-cover rounded-xl flex-shrink-0 shadow-sm"
                  style={{ height: '88px' }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-body font-semibold text-gray-800 text-sm leading-snug">{book.title}</h3>
                    <Badge variant={statusMap[book.status].variant}>
                      {statusMap[book.status].label}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-500 font-body mb-3">{book.author}</p>

                  <div className="flex items-center gap-3 text-xs text-gray-500 font-body mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar size={11} />
                      Emprunté le {new Date(book.borrowDate).toLocaleDateString('fr-FR')}
                    </div>
                  </div>

                  {/* Days remaining bar */}
                  <div className="mb-3">
                    <div className="flex justify-between text-xs font-body mb-1">
                      <span className="text-gray-400">Retour prévu</span>
                      <span className={`font-semibold ${daysLeft < 0 ? 'text-red-500' : daysLeft < 5 ? 'text-amber-500' : 'text-forest-600'}`}>
                        {daysLeft < 0 ? `${Math.abs(daysLeft)} j. de retard` : `${daysLeft} j. restants`}
                      </span>
                    </div>
                    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${
                          daysLeft < 0 ? 'bg-red-400' : daysLeft < 5 ? 'bg-amber-400' : 'bg-forest-500'
                        }`}
                        style={{ width: daysLeft < 0 ? '100%' : `${Math.max(5, (1 - daysLeft / 30) * 100)}%` }}
                      />
                    </div>
                  </div>

                  <Button variant="outline" size="sm">
                    <RotateCcw size={12} className="mr-1.5" />
                    Renouveler
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default BorrowsPage;
