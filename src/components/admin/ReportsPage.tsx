import React, { useState } from 'react';
import { Card } from '../shared/Card';
import { Button } from '../shared/Button';
import { FileText, Download, Calendar, TrendingUp, Users, BookOpen } from 'lucide-react';
import { MOCK_LOANS, MOCK_USERS, ALL_BOOKS } from '../../utils/mockData';
export function ReportsPage() {
  const [reportType, setReportType] = useState('loans');
  const [dateRange, setDateRange] = useState('month');
  const reportTypes = [{
    id: 'loans',
    label: 'Relatório de Empréstimos',
    icon: BookOpen
  }, {
    id: 'users',
    label: 'Relatório de Usuários',
    icon: Users
  }, {
    id: 'analytics',
    label: 'Relatório de Análise',
    icon: TrendingUp
  }, {
    id: 'inventory',
    label: 'Inventário de Livros',
    icon: FileText
  }];
  const stats = [{
    label: 'Total de Empréstimos',
    value: MOCK_LOANS.length,
    change: '+12%'
  }, {
    label: 'Usuários Ativos',
    value: MOCK_USERS.filter(u => u.role === 'CLIENT').length,
    change: '+8%'
  }, {
    label: 'Livros no Acervo',
    value: ALL_BOOKS.length,
    change: '+3%'
  }, {
    label: 'Taxa de Devolução',
    value: '94%',
    change: '+2%'
  }];
  return <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">
          Relatórios e Análises
        </h2>
        <p className="text-gray-500">
          Gere relatórios detalhados sobre o sistema da biblioteca
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {stats.map(stat => <Card key={stat.label} className="bg-gradient-to-br from-blue-50 to-white">
            <div>
              <p className="text-sm text-gray-600 mb-1">{stat.label}</p>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
                <span className="text-sm text-green-600 font-medium">
                  {stat.change}
                </span>
              </div>
            </div>
          </Card>)}
      </div>

      {/* Report Generator */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <h3 className="text-lg font-bold text-gray-900 mb-6">
              Gerar Relatório
            </h3>

            {/* Report Type Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Tipo de Relatório
              </label>
              <div className="grid grid-cols-2 gap-3">
                {reportTypes.map(type => <button key={type.id} onClick={() => setReportType(type.id)} className={`p-4 rounded-lg border-2 transition-all text-left ${reportType === type.id ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                    <type.icon className={`w-5 h-5 mb-2 ${reportType === type.id ? 'text-blue-600' : 'text-gray-400'}`} />
                    <p className={`text-sm font-medium ${reportType === type.id ? 'text-blue-900' : 'text-gray-900'}`}>
                      {type.label}
                    </p>
                  </button>)}
              </div>
            </div>

            {/* Date Range Selection */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Período
              </label>
              <div className="flex gap-2">
                {['week', 'month', 'quarter', 'year'].map(range => <button key={range} onClick={() => setDateRange(range)} className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${dateRange === range ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}>
                    {range === 'week' ? 'Semana' : range === 'month' ? 'Mês' : range === 'quarter' ? 'Trimestre' : 'Ano'}
                  </button>)}
              </div>
            </div>

            {/* Custom Date Range */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-700 mb-3">
                Ou selecione um período personalizado
              </label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    Data Inicial
                  </label>
                  <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-xs text-gray-500 mb-1">
                    Data Final
                  </label>
                  <input type="date" className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
              </div>
            </div>

            {/* Generate Buttons */}
            <div className="flex gap-3 pt-4 border-t">
              <Button className="flex-1" leftIcon={<Download className="w-4 h-4" />}>
                Baixar PDF
              </Button>
              <Button variant="outline" className="flex-1" leftIcon={<Download className="w-4 h-4" />}>
                Exportar Excel
              </Button>
            </div>
          </Card>
        </div>

        {/* Recent Reports */}
        <div>
          <Card>
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Relatórios Recentes
            </h3>
            <div className="space-y-3">
              {[{
              name: 'Empréstimos - Junho 2024',
              date: '15/06/2024',
              size: '2.4 MB'
            }, {
              name: 'Usuários Ativos - Maio 2024',
              date: '01/06/2024',
              size: '1.8 MB'
            }, {
              name: 'Inventário - Q2 2024',
              date: '30/05/2024',
              size: '3.1 MB'
            }, {
              name: 'Análise Anual - 2023',
              date: '05/01/2024',
              size: '5.2 MB'
            }].map((report, index) => <div key={index} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3">
                      <FileText className="w-5 h-5 text-blue-600 mt-0.5" />
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {report.name}
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          {report.date} • {report.size}
                        </p>
                      </div>
                    </div>
                    <Download className="w-4 h-4 text-gray-400 hover:text-blue-600" />
                  </div>
                </div>)}
            </div>
          </Card>
        </div>
      </div>
    </div>;
}