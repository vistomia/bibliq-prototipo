import React, { useState } from 'react';
import { Card } from '../shared/Card';
import { Input } from '../shared/Input';
import { Button } from '../shared/Button';
import { BookPlus } from 'lucide-react';
export function BookRegistration() {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    genre: '',
    publishYear: '',
    totalCopies: '',
    description: ''
  });
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Livro cadastrado com sucesso!');
    setFormData({
      title: '',
      author: '',
      isbn: '',
      genre: '',
      publishYear: '',
      totalCopies: '',
      description: ''
    });
  };
  return <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Cadastrar Novo Livro
        </h2>
        <p className="text-gray-500">
          Adicione um novo livro ao acervo da biblioteca.
        </p>
      </div>

      <Card>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input label="Título do Livro" placeholder="ex: Vidas Secas" value={formData.title} onChange={e => setFormData({
            ...formData,
            title: e.target.value
          })} required />
            <Input label="Autor" placeholder="ex: Graciliano Ramos" value={formData.author} onChange={e => setFormData({
            ...formData,
            author: e.target.value
          })} required />
            <Input label="ISBN" placeholder="ex: 978-85-359-0277-1" value={formData.isbn} onChange={e => setFormData({
            ...formData,
            isbn: e.target.value
          })} required />
            <Input label="Gênero" placeholder="ex: Romance, Ficção, Infantil" value={formData.genre} onChange={e => setFormData({
            ...formData,
            genre: e.target.value
          })} required />
            <Input label="Ano de Publicação" type="number" placeholder="ex: 1938" value={formData.publishYear} onChange={e => setFormData({
            ...formData,
            publishYear: e.target.value
          })} required />
            <Input label="Número de Cópias" type="number" placeholder="ex: 5" value={formData.totalCopies} onChange={e => setFormData({
            ...formData,
            totalCopies: e.target.value
          })} required />
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Descrição
              </label>
              <textarea className="flex w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" rows={4} placeholder="Breve descrição do livro..." value={formData.description} onChange={e => setFormData({
              ...formData,
              description: e.target.value
            })} required />
            </div>
          </div>

          <div className="flex justify-end pt-4 border-t">
            <Button type="button" variant="ghost" className="mr-4">
              Cancelar
            </Button>
            <Button type="submit" leftIcon={<BookPlus className="w-4 h-4" />}>
              Cadastrar Livro
            </Button>
          </div>
        </form>
      </Card>
    </div>;
}