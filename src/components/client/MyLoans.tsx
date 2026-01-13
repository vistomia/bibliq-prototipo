import React from 'react';
import { differenceInDays, format } from 'date-fns';
import { MOCK_LOANS, ALL_BOOKS } from '../../utils/mockData';
import { Clock, AlertCircle } from 'lucide-react';
interface MyLoansProps {
  isKidsMode?: boolean;
}
export function MyLoans({
  isKidsMode = false
}: MyLoansProps) {
  // Filter loans for the current user (mocked as u1 for demo)
  const myLoans = MOCK_LOANS.filter(l => l.userId === 'u1' && l.status !== 'RETURNED');
  const getProgressColor = (daysLeft: number) => {
    if (daysLeft < 0) return 'bg-red-600';
    if (daysLeft < 3) return 'bg-yellow-500';
    return isKidsMode ? 'bg-[#67b649]' : 'bg-[#12845f]';
  };
  return <div className={`${isKidsMode ? 'bg-white border border-gray-200' : 'bg-[#1a1a1a]'} rounded-xl p-6 mb-8 shadow-lg`}>
      <h2 className={`text-xl font-bold mb-6 flex items-center ${isKidsMode ? 'text-gray-900' : 'text-white'}`}>
        <Clock className={`mr-2 ${isKidsMode ? 'text-[#2960a6]' : 'text-[#2960a6]'}`} />
        Empréstimos Ativos
      </h2>

      <div className="space-y-4">
        {myLoans.map(loan => {
        const book = ALL_BOOKS.find(b => b.id === loan.bookId);
        if (!book) return null;
        const daysLeft = differenceInDays(loan.dueDate, new Date());
        const progress = Math.max(0, Math.min(100, daysLeft / 14 * 100));
        const isOverdue = daysLeft < 0;
        return <div key={loan.id} className={`${isKidsMode ? 'bg-gray-50' : 'bg-[#252525]'} p-4 rounded-lg flex items-center gap-4`}>
              <div className={`w-12 h-16 rounded bg-gradient-to-br ${book.coverGradient} flex-shrink-0 ${isKidsMode ? 'border-2 border-white shadow-md' : ''}`} />

              <div className="flex-1 min-w-0">
                <h3 className={`font-medium truncate ${isKidsMode ? 'text-gray-900' : 'text-white'}`}>
                  {book.title}
                </h3>
                <p className={`text-sm ${isKidsMode ? 'text-gray-600' : 'text-gray-400'}`}>
                  Devolução: {format(loan.dueDate, 'dd MMM yyyy')}
                </p>

                <div className={`mt-2 h-1.5 w-full ${isKidsMode ? 'bg-gray-200' : 'bg-gray-700'} rounded-full overflow-hidden`}>
                  <div className={`h-full ${getProgressColor(daysLeft)} transition-all duration-500`} style={{
                width: `${isOverdue ? 100 : 100 - progress}%`
              }} />
                </div>
              </div>

              <div className="text-right">
                {isOverdue ? <div className="flex flex-col items-end text-red-500">
                    <span className="flex items-center text-sm font-bold">
                      <AlertCircle className="w-4 h-4 mr-1" />
                      Atrasado
                    </span>
                    <span className="text-xs">{Math.abs(daysLeft)} dias</span>
                  </div> : <span className={`text-sm font-medium ${isKidsMode ? 'text-[#12845f]' : 'text-[#67b649]'}`}>
                    {daysLeft} dias
                  </span>}
              </div>
            </div>;
      })}

        {myLoans.length === 0 && <p className={`text-center py-4 ${isKidsMode ? 'text-gray-500' : 'text-gray-500'}`}>
            Nenhum empréstimo ativo.
          </p>}
      </div>
    </div>;
}