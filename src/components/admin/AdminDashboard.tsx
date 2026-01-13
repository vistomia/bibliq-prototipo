import React, { Component } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AdminSidebar } from './Sidebar';
import { UserRegistration } from './UserRegistration';
import { BookRegistration } from './BookRegistration';
import { LoanManagement } from './LoanManagement';
import { ReportsPage } from './ReportsPage';
import { NoticesPage } from './NoticesPage';
import { MOCK_LOANS, MOCK_USERS, ALL_BOOKS } from '../../utils/mockData';
import { Users, BookOpen, Clock, AlertTriangle, TrendingUp, BookMarked } from 'lucide-react';
// Dashboard Home Component
function DashboardHome() {
  const stats = [{
    label: 'Total de Usuários',
    value: MOCK_USERS.filter(u => u.role === 'CLIENT').length,
    icon: Users,
    color: 'bg-blue-500',
    trend: '+12%'
  }, {
    label: 'Total de Livros',
    value: ALL_BOOKS.length,
    icon: BookOpen,
    color: 'bg-green-500',
    trend: '+3%'
  }, {
    label: 'Empréstimos Ativos',
    value: MOCK_LOANS.filter(l => l.status === 'ACTIVE').length,
    icon: Clock,
    color: 'bg-orange-500',
    trend: '+8%'
  }, {
    label: 'Atrasados',
    value: MOCK_LOANS.filter(l => l.status === 'OVERDUE').length,
    icon: AlertTriangle,
    color: 'bg-red-500',
    trend: '-5%'
  }];
  // Genre distribution
  const genreStats = [{
    genre: 'Romance',
    count: 8,
    color: 'bg-purple-500'
  }, {
    genre: 'Infantil',
    count: 6,
    color: 'bg-pink-500'
  }, {
    genre: 'Regionalismo',
    count: 4,
    color: 'bg-orange-500'
  }, {
    genre: 'Realismo',
    count: 5,
    color: 'bg-blue-500'
  }];
  return <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">
            Visão Geral do Sistema
          </h2>
          <p className="text-gray-500">Resumo das atividades da biblioteca</p>
        </div>
        <div className="text-sm text-gray-500">
          Última atualização: {new Date().toLocaleString('pt-BR')}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map(stat => <div key={stat.label} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center justify-between mb-4">
              <div className={`${stat.color} p-3 rounded-lg text-white`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className={`text-sm font-medium ${stat.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
            <p className="text-3xl font-bold text-gray-900 mt-1">
              {stat.value}
            </p>
          </div>)}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent Loans Table */}
        <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold text-gray-900">
              Empréstimos Recentes
            </h3>
            <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
              Ver todos
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="min-w-full text-sm">
              <thead>
                <tr className="border-b bg-gray-50">
                  <th className="text-left py-3 px-4 font-medium text-gray-500">
                    Usuário
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">
                    Livro
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">
                    Status
                  </th>
                  <th className="text-left py-3 px-4 font-medium text-gray-500">
                    Devolução
                  </th>
                </tr>
              </thead>
              <tbody>
                {MOCK_LOANS.slice(0, 8).map(loan => {
                const user = MOCK_USERS.find(u => u.id === loan.userId);
                const book = ALL_BOOKS.find(b => b.id === loan.bookId);
                return <tr key={loan.id} className="border-b last:border-0 hover:bg-gray-50">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-bold text-xs">
                            {user?.name.charAt(0)}
                          </div>
                          <span className="font-medium text-gray-900">
                            {user?.name}
                          </span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-gray-600">{book?.title}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${loan.status === 'ACTIVE' ? 'bg-green-100 text-green-700' : loan.status === 'OVERDUE' ? 'bg-red-100 text-red-700' : 'bg-gray-100 text-gray-700'}`}>
                          {loan.status === 'ACTIVE' ? 'Ativo' : loan.status === 'OVERDUE' ? 'Atrasado' : 'Devolvido'}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-600 text-xs">
                        {loan.dueDate.toLocaleDateString('pt-BR')}
                      </td>
                    </tr>;
              })}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Stats Sidebar */}
        <div className="space-y-6">
          {/* Genre Distribution */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center">
              <BookMarked className="w-5 h-5 mr-2 text-blue-600" />
              Distribuição por Gênero
            </h3>
            <div className="space-y-3">
              {genreStats.map(stat => <div key={stat.genre}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-600">{stat.genre}</span>
                    <span className="font-medium text-gray-900">
                      {stat.count} livros
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 rounded-full h-2">
                    <div className={`${stat.color} h-2 rounded-full`} style={{
                  width: `${stat.count / 23 * 100}%`
                }} />
                  </div>
                </div>)}
            </div>
          </div>

          {/* Activity Summary */}
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6 rounded-xl shadow-sm text-white">
            <h3 className="text-lg font-bold mb-4 flex items-center">
              <TrendingUp className="w-5 h-5 mr-2" />
              Atividade Hoje
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Novos Empréstimos</span>
                <span className="text-2xl font-bold">12</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Devoluções</span>
                <span className="text-2xl font-bold">8</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-blue-100">Novos Usuários</span>
                <span className="text-2xl font-bold">3</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>;
}
export function AdminDashboard() {
  return <div className="min-h-screen bg-gray-100 flex">
      <AdminSidebar />
      <main className="flex-1 ml-64 p-8">
        <Routes>
          <Route path="/" element={<DashboardHome />} />
          <Route path="/users" element={<UserRegistration />} />
          <Route path="/books" element={<BookRegistration />} />
          <Route path="/loans" element={<LoanManagement />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/notices" element={<NoticesPage />} />
          <Route path="/searcn" element={<NoticesPage />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Routes>
      </main>
    </div>;
}