import React, { useState } from 'react';
import { Card } from '../shared/Card';
import { Input } from '../shared/Input';
import { Button } from '../shared/Button';
import { Bell, Send, AlertCircle, Info, CheckCircle } from 'lucide-react';
export function NoticesPage() {
  const [formData, setFormData] = useState({
    title: '',
    message: '',
    type: 'info' as 'info' | 'warning' | 'success',
    targetAudience: 'all' as 'all' | 'students' | 'overdue'
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Aviso enviado com sucesso!');
    setFormData({
      title: '',
      message: '',
      type: 'info',
      targetAudience: 'all'
    });
  };
  const recentNotices = [{
    title: 'Manutenção do Sistema',
    date: '20/06/2024',
    type: 'warning',
    recipients: 150
  }, {
    title: 'Novos Livros Disponíveis',
    date: '18/06/2024',
    type: 'success',
    recipients: 150
  }, {
    title: 'Lembrete de Devolução',
    date: '15/06/2024',
    type: 'info',
    recipients: 45
  }, {
    title: 'Horário de Funcionamento',
    date: '10/06/2024',
    type: 'info',
    recipients: 150
  }];
  return <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Avisos do Sistema</h2>
        <p className="text-gray-500">
          Envie notificações e avisos para os usuários da biblioteca
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Notice Form */}
        <div className="lg:col-span-2">
          <Card>
            <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
              <Bell className="w-5 h-5 mr-2 text-blue-600" />
              Criar Novo Aviso
            </h3>

            <form onSubmit={handleSubmit} className="space-y-6">
              <Input label="Título do Aviso" placeholder="ex: Manutenção Programada" value={formData.title} onChange={e => setFormData({
              ...formData,
              title: e.target.value
            })} required />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Mensagem
                </label>
                <textarea className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" rows={6} placeholder="Digite a mensagem do aviso..." value={formData.message} onChange={e => setFormData({
                ...formData,
                message: e.target.value
              })} required />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Tipo de Aviso
                </label>
                <div className="flex gap-3">
                  <button type="button" onClick={() => setFormData({
                  ...formData,
                  type: 'info'
                })} className={`flex-1 p-3 rounded-lg border-2 transition-all ${formData.type === 'info' ? 'border-blue-600 bg-blue-50' : 'border-gray-200 hover:border-gray-300'}`}>
                    <Info className={`w-5 h-5 mx-auto mb-1 ${formData.type === 'info' ? 'text-blue-600' : 'text-gray-400'}`} />
                    <p className={`text-xs font-medium ${formData.type === 'info' ? 'text-blue-900' : 'text-gray-600'}`}>
                      Informação
                    </p>
                  </button>
                  <button type="button" onClick={() => setFormData({
                  ...formData,
                  type: 'warning'
                })} className={`flex-1 p-3 rounded-lg border-2 transition-all ${formData.type === 'warning' ? 'border-yellow-600 bg-yellow-50' : 'border-gray-200 hover:border-gray-300'}`}>
                    <AlertCircle className={`w-5 h-5 mx-auto mb-1 ${formData.type === 'warning' ? 'text-yellow-600' : 'text-gray-400'}`} />
                    <p className={`text-xs font-medium ${formData.type === 'warning' ? 'text-yellow-900' : 'text-gray-600'}`}>
                      Alerta
                    </p>
                  </button>
                  <button type="button" onClick={() => setFormData({
                  ...formData,
                  type: 'success'
                })} className={`flex-1 p-3 rounded-lg border-2 transition-all ${formData.type === 'success' ? 'border-green-600 bg-green-50' : 'border-gray-200 hover:border-gray-300'}`}>
                    <CheckCircle className={`w-5 h-5 mx-auto mb-1 ${formData.type === 'success' ? 'text-green-600' : 'text-gray-400'}`} />
                    <p className={`text-xs font-medium ${formData.type === 'success' ? 'text-green-900' : 'text-gray-600'}`}>
                      Sucesso
                    </p>
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">
                  Público-Alvo
                </label>
                <div className="space-y-2">
                  <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="radio" name="audience" checked={formData.targetAudience === 'all'} onChange={() => setFormData({
                    ...formData,
                    targetAudience: 'all'
                  })} className="mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Todos os Usuários
                      </p>
                      <p className="text-xs text-gray-500">
                        Enviar para todos os membros cadastrados
                      </p>
                    </div>
                  </label>
                  <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="radio" name="audience" checked={formData.targetAudience === 'students'} onChange={() => setFormData({
                    ...formData,
                    targetAudience: 'students'
                  })} className="mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Apenas Estudantes
                      </p>
                      <p className="text-xs text-gray-500">
                        Enviar apenas para usuários com empréstimos ativos
                      </p>
                    </div>
                  </label>
                  <label className="flex items-center p-3 border rounded-lg cursor-pointer hover:bg-gray-50">
                    <input type="radio" name="audience" checked={formData.targetAudience === 'overdue'} onChange={() => setFormData({
                    ...formData,
                    targetAudience: 'overdue'
                  })} className="mr-3" />
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        Usuários com Atraso
                      </p>
                      <p className="text-xs text-gray-500">
                        Enviar apenas para quem tem livros atrasados
                      </p>
                    </div>
                  </label>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t">
                <Button type="button" variant="outline" className="flex-1">
                  Cancelar
                </Button>
                <Button type="submit" className="flex-1" leftIcon={<Send className="w-4 h-4" />}>
                  Enviar Aviso
                </Button>
              </div>
            </form>
          </Card>
        </div>

        {/* Recent Notices */}
        <div>
          <Card>
            <h3 className="text-lg font-bold text-gray-900 mb-4">
              Avisos Recentes
            </h3>
            <div className="space-y-3">
              {recentNotices.map((notice, index) => <div key={index} className="p-3 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${notice.type === 'warning' ? 'bg-yellow-100' : notice.type === 'success' ? 'bg-green-100' : 'bg-blue-100'}`}>
                      {notice.type === 'warning' ? <AlertCircle className="w-4 h-4 text-yellow-600" /> : notice.type === 'success' ? <CheckCircle className="w-4 h-4 text-green-600" /> : <Info className="w-4 h-4 text-blue-600" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {notice.title}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">
                        {notice.date}
                      </p>
                      <p className="text-xs text-gray-500">
                        {notice.recipients} destinatários
                      </p>
                    </div>
                  </div>
                </div>)}
            </div>
          </Card>

          {/* Quick Stats */}
          <Card className="mt-6">
            <h3 className="text-sm font-bold text-gray-900 mb-4">
              Estatísticas
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">
                  Avisos Enviados (Mês)
                </span>
                <span className="text-sm font-bold text-gray-900">24</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">Taxa de Leitura</span>
                <span className="text-sm font-bold text-gray-900">89%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">
                  Usuários Alcançados
                </span>
                <span className="text-sm font-bold text-gray-900">150</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>;
}