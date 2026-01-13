import React, { useState } from 'react';
import { MOCK_LOANS, MOCK_USERS, ALL_BOOKS } from '../../utils/mockData';
import { format } from 'date-fns';
import { Search, Filter, RotateCcw, Clock } from 'lucide-react';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
export function LoanManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'ALL' | 'ACTIVE' | 'OVERDUE'>('ALL');
  const filteredLoans = MOCK_LOANS.filter(loan => {
    const user = MOCK_USERS.find(u => u.id === loan.userId);
    const book = ALL_BOOKS.find(b => b.id === loan.bookId);
    const matchesSearch = user?.name.toLowerCase().includes(searchTerm.toLowerCase()) || book?.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'ALL' || loan.status === statusFilter;
    return matchesSearch && matchesStatus;
  });
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Gestão de Empréstimos
          </h2>
          <p className="text-gray-500">
            Gerencie todos os empréstimos ativos e atrasados
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" leftIcon={<Filter className="w-4 h-4" />}>
            Filtros
          </Button>
        </div>
      </div>

      {/* Search and Filter Bar */}
      <div className="bg-white p-4 rounded-lg border border-gray-200 flex gap-4">
        <div className="flex-1">
          <Input placeholder="Buscar por usuário ou livro..." value={searchTerm} onChange={e => setSearchTerm(e.target.value)} leftIcon={<Search className="w-4 h-4 text-gray-400" />} />
        </div>
        <div className="flex gap-2">
          <button onClick={() => setStatusFilter('ALL')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${statusFilter === 'ALL' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
            Todos
          </button>
          <button onClick={() => setStatusFilter('ACTIVE')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${statusFilter === 'ACTIVE' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
            Ativos
          </button>
          <button onClick={() => setStatusFilter('OVERDUE')} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${statusFilter === 'OVERDUE' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
            Atrasados
          </button>
        </div>
      </div>

      {/* Loans Table */}
      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Usuário
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Livro
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Data Empréstimo
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Data Devolução
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Ações
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredLoans.map(loan => {
              const user = MOCK_USERS.find(u => u.id === loan.userId);
              const book = ALL_BOOKS.find(b => b.id === loan.bookId);
              return <tr key={loan.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-sm mr-3">
                          {user?.name.charAt(0)}
                        </div>
                        <div>
                          <div className="text-sm font-medium text-gray-900">
                            {user?.name}
                          </div>
                          <div className="text-sm text-gray-500">
                            {user?.email}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm font-medium text-gray-900">
                        {book?.title}
                      </div>
                      <div className="text-sm text-gray-500">
                        {book?.author}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {format(loan.loanDate, 'dd/MM/yyyy')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {format(loan.dueDate, 'dd/MM/yyyy')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${loan.status === 'ACTIVE' ? 'bg-green-100 text-green-800' : loan.status === 'OVERDUE' ? 'bg-red-100 text-red-800' : 'bg-gray-100 text-gray-800'}`}>
                        {loan.status === 'ACTIVE' ? 'Ativo' : loan.status === 'OVERDUE' ? 'Atrasado' : 'Devolvido'}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex gap-2">
                        <Button size="sm" variant="outline">
                          <RotateCcw className="w-3 h-3 mr-1" />
                          Devolver
                        </Button>
                        <Button size="sm" variant="ghost">
                          <Clock className="w-3 h-3 mr-1" />
                          Renovar
                        </Button>
                      </div>
                    </td>
                  </tr>;
            })}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="bg-gray-50 px-6 py-4 flex items-center justify-between border-t border-gray-200">
          <div className="text-sm text-gray-500">
            Mostrando{' '}
            <span className="font-medium">{filteredLoans.length}</span> de{' '}
            <span className="font-medium">{MOCK_LOANS.length}</span> empréstimos
          </div>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">
              Anterior
            </Button>
            <Button size="sm" variant="outline">
              Próximo
            </Button>
          </div>
        </div>
      </div>
    </div>;
}