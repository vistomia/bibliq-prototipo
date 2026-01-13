import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { MOCK_LOANS, ALL_BOOKS, MOCK_USERS, formatCurrency } from '../../utils/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line } from 'recharts';
import { LogOut, TrendingUp, Users, Book, BookOpen } from 'lucide-react';
export function OwnerDashboard() {
  const {
    logout
  } = useAuth();
  // Weekly Loan Activity Data (Government Focus)
  const loanData = [{
    name: 'Seg',
    loans: 45
  }, {
    name: 'Ter',
    loans: 52
  }, {
    name: 'Qua',
    loans: 48
  }, {
    name: 'Qui',
    loans: 61
  }, {
    name: 'Sex',
    loans: 73
  }, {
    name: 'Sáb',
    loans: 38
  }, {
    name: 'Dom',
    loans: 22
  }];
  // Monthly Engagement Data
  const engagementData = [{
    name: 'Jan',
    users: 120
  }, {
    name: 'Fev',
    users: 145
  }, {
    name: 'Mar',
    users: 138
  }, {
    name: 'Abr',
    users: 167
  }, {
    name: 'Mai',
    users: 189
  }, {
    name: 'Jun',
    users: 201
  }];
  // Government-focused KPIs
  const kpis = [{
    label: 'Usuários Ativos',
    value: MOCK_USERS.filter(u => u.role === 'CLIENT').length.toString(),
    icon: Users,
    color: 'text-[#2960a6]',
    bg: 'bg-blue-50'
  }, {
    label: 'Total de Livros',
    value: ALL_BOOKS.length.toString(),
    icon: Book,
    color: 'text-[#12845f]',
    bg: 'bg-green-50'
  }, {
    label: 'Empréstimos Ativos',
    value: MOCK_LOANS.filter(l => l.status === 'ACTIVE').length.toString(),
    icon: BookOpen,
    color: 'text-[#67b649]',
    bg: 'bg-lime-50'
  }, {
    label: 'Taxa de Engajamento',
    value: '87%',
    icon: TrendingUp,
    color: 'text-purple-600',
    bg: 'bg-purple-50'
  }];
  return <div className="min-h-screen bg-gray-50">
      {/* Top Bar */}
      <header className="bg-white border-b border-gray-200 px-8 py-4 flex items-center justify-between shadow-sm">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Biblioteca de Quixadá - Coordenação</h1>
          <p className="text-sm text-gray-500">
            Sistema Biblioteca Municipal de Quixadá
          </p>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-right mr-4">
            <p className="font-medium text-gray-900">Rosana Maria</p>
            <p className="text-xs text-gray-500">Diretora do Sistema</p>
          </div>
          <button onClick={logout} className="p-2 text-gray-400 hover:text-red-600 transition-colors">
            <LogOut className="w-6 h-6" />
          </button>
        </div>
      </header>

      <main className="p-8 max-w-7xl mx-auto space-y-8">
        {/* KPI Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {kpis.map(kpi => <div key={kpi.label} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm text-gray-500 font-medium">
                    {kpi.label}
                  </p>
                  <h3 className="text-3xl font-bold text-gray-900 mt-1">
                    {kpi.value}
                  </h3>
                </div>
                <div className={`${kpi.bg} p-3 rounded-lg`}>
                  <kpi.icon className={`w-6 h-6 ${kpi.color}`} />
                </div>
              </div>
              <div className="w-full bg-gray-100 h-1.5 rounded-full overflow-hidden">
                <div className={`${kpi.color.replace('text-', 'bg-')} h-full w-[75%]`} />
              </div>
            </div>)}
        </div>

        {/* Charts Section - Focus on Community Impact */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Atividade Semanal de Empréstimos
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              Engajamento da comunidade nos últimos 7 dias
            </p>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={loanData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{
                  fill: '#6b7280'
                }} />
                  <YAxis axisLine={false} tickLine={false} tick={{
                  fill: '#6b7280'
                }} />
                  <Tooltip contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }} labelStyle={{
                  color: '#111827',
                  fontWeight: 'bold'
                }} />
                  <Line type="monotone" dataKey="loans" stroke="#2960a6" strokeWidth={3} dot={{
                  r: 5,
                  fill: '#2960a6'
                }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              Crescimento de Usuários
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              Novos membros nos últimos 6 meses
            </p>
            <div className="h-80">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={engagementData}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{
                  fill: '#6b7280'
                }} />
                  <YAxis axisLine={false} tickLine={false} tick={{
                  fill: '#6b7280'
                }} />
                  <Tooltip contentStyle={{
                  backgroundColor: '#fff',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px'
                }} labelStyle={{
                  color: '#111827',
                  fontWeight: 'bold'
                }} />
                  <Bar dataKey="users" fill="#12845f" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* Configuration Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Configurações de Política
            </h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">
                    Taxa de Multa Diária
                  </p>
                  <p className="text-sm text-gray-500">
                    Valor cobrado por dia de atraso
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-gray-500">R$</span>
                  <input type="number" className="w-20 p-2 border rounded text-right focus:ring-2 focus:ring-[#2960a6] focus:border-transparent" defaultValue="2.50" />
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">
                    Duração Máxima de Empréstimo
                  </p>
                  <p className="text-sm text-gray-500">
                    Dias permitidos para estudantes
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <input type="number" className="w-20 p-2 border rounded text-right focus:ring-2 focus:ring-[#2960a6] focus:border-transparent" defaultValue="14" />
                  <span className="text-gray-500">dias</span>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <p className="font-medium text-gray-900">
                    Limite de Empréstimos Simultâneos
                  </p>
                  <p className="text-sm text-gray-500">Livros por usuário</p>
                </div>
                <div className="flex items-center gap-2">
                  <input type="number" className="w-20 p-2 border rounded text-right focus:ring-2 focus:ring-[#2960a6] focus:border-transparent" defaultValue="3" />
                  <span className="text-gray-500">livros</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Gestão de Administradores
            </h3>
            <div className="space-y-3">
              {MOCK_USERS.filter(u => u.role === 'ADMIN').map(admin => <div key={admin.id} className="flex items-center justify-between p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#2960a6] text-white rounded-full flex items-center justify-center font-bold">
                      {admin.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-medium text-sm">{admin.name}</p>
                      <p className="text-xs text-gray-500">{admin.email}</p>
                    </div>
                  </div>
                  <button className="text-sm text-red-600 hover:underline">
                    Revogar Acesso
                  </button>
                </div>)}
              <button className="w-full py-3 mt-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-[#2960a6] hover:text-[#2960a6] transition-colors text-sm font-medium">
                + Adicionar Novo Administrador
              </button>
            </div>
          </div>
        </div>

        {/* Community Impact Section */}
        <div className="bg-gradient-to-r from-[#2960a6] to-[#12845f] p-8 rounded-xl shadow-lg text-white">
          <h3 className="text-2xl font-bold mb-4">Impacto na Comunidade</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-blue-100 text-sm mb-1">
                Total de Empréstimos (2024)
              </p>
              <p className="text-4xl font-bold">2,847</p>
            </div>
            <div>
              <p className="text-blue-100 text-sm mb-1">
                Horas de Leitura Estimadas
              </p>
              <p className="text-4xl font-bold">12,450</p>
            </div>
            <div>
              <p className="text-blue-100 text-sm mb-1">Taxa de Satisfação</p>
              <p className="text-4xl font-bold">94%</p>
            </div>
          </div>
        </div>
      </main>
    </div>;
}