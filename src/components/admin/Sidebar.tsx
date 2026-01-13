import React from 'react';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, BookOpen, FileText, Bell, LogOut, Search, Settings } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
export function AdminSidebar() {
  const {
    logout
  } = useAuth();
  const links = [{
    to: '/admin',
    icon: LayoutDashboard,
    label: 'Dashboard',
    end: true
  },
  {
    to: '/admin/searcn',
    icon: Search,
    label: 'Pesquisar Acervo'
  },
  {
    to: '/admin/users',
    icon: Users,
    label: 'Registrar Usuário'
  }, {
    to: '/admin/books',
    icon: BookOpen,
    label: 'Registrar Livro'
  }, {
    to: '/admin/loans',
    icon: FileText,
    label: 'Empréstimos'
  }, {
    to: '/admin/reports',
    icon: FileText,
    label: 'Relatórios'
  }, {
    to: '/admin/notices',
    icon: Bell,
    label: 'Criar Aviso'
  }];
  return <div className="w-64 bg-slate-900 text-white h-screen fixed left-0 top-0 flex flex-col">
      <div className="p-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-bold text-md">Biblioteca Quixadá</h1>
            <p className="text-xs text-slate-400">Bibliotecário</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-1">
        {links.map(link => <NavLink key={link.to} to={link.to} end={link.end} className={({
        isActive
      }) => `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${isActive ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}>
            <link.icon className="w-5 h-5" />
            <span className="font-medium">{link.label}</span>
          </NavLink>)}
      </nav>

      <div className="p-4 border-t border-slate-800">
        <button onClick={logout} className="flex items-center gap-3 px-4 py-3 w-full text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors">
          <LogOut className="w-5 h-5" />
          <span>Sair</span>
        </button>
      </div>
    </div>;
}