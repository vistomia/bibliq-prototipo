import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Button } from '../shared/Button';
import { Input } from '../shared/Input';
import { Shield, User, Briefcase } from 'lucide-react';
import { UserRole } from '../../utils/mockData';
import logo from '../../assets/logoado.png'
import bg from '../../assets/paisagem.jpg'

export function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<UserRole>('CLIENT');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const {
    login
  } = useAuth();
  const navigate = useNavigate();
  console.log(bg)
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      const success = await login(email, role);
      if (success) {
        // Redirect based on role
        if (role === 'CLIENT') navigate('/client');else if (role === 'ADMIN') navigate('/admin');else if (role === 'OWNER') navigate('/owner');
      } else {
        setError('Invalid credentials. Try client@lib.com, admin@lib.com, or owner@lib.com');
      }
    } catch (err) {
      setError('An error occurred during login');
    } finally {
      setIsLoading(false);
    }
  };
  // Helper to pre-fill demo credentials
  const selectRole = (selectedRole: UserRole) => {
    setRole(selectedRole);
    if (selectedRole === 'CLIENT') setEmail('client@lib.com');
    if (selectedRole === 'ADMIN') setEmail('admin@lib.com');
    if (selectedRole === 'OWNER') setEmail('owner@lib.com');
    setPassword('demo123');
    setError('');
  };
  return <div className="min-h-screen w-full flex items-center justify-center p-4 bg-cover bg-center" style={{ backgroundImage: `linear-gradient(to bottom,rgba(15, 40, 73, 0.42),rgba(40, 100, 179, 0.36)), url(${bg})`}}>
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="p-8 text-center" style={{ backgroundColor: '#255ca4' }}>
            <div className="mx-auto bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mb-4 backdrop-blur-sm">
            <img src={logo} alt="Library Logo" className="h-32 w-32 object-contain" />
            </div>
          <h1 className="text-2xl font-bold text-white">Biblioteca de Quixadá</h1>
          <p className="text-blue-100 mt-2">Biblioteca Pública de Quixadá</p>
        </div>

        <div className="p-8">
          {/* Role Selector Tabs */}
          <div className="flex p-1 bg-gray-100 rounded-lg mb-8">
            <button onClick={() => selectRole('CLIENT')} className={`flex-1 flex items-center justify-center py-2 text-sm font-medium rounded-md transition-all ${role === 'CLIENT' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
              <User className="w-4 h-4 mr-2" />
              Cliente
            </button>
            <button onClick={() => selectRole('ADMIN')} className={`flex-1 flex items-center justify-center py-2 text-sm font-medium rounded-md transition-all ${role === 'ADMIN' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
              <Briefcase className="w-4 h-4 mr-2" />
              Bibliotecária
            </button>
            <button onClick={() => selectRole('OWNER')} className={`flex-1 flex items-center justify-center py-2 text-sm font-medium rounded-md transition-all ${role === 'OWNER' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}>
              <Shield className="w-4 h-4 mr-2" />
              Coordenador
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            <Input label="Endereço de Email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="nome@mail.com" />

            <Input label="Senha" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" />

            {error && <div className="p-3 bg-red-50 text-red-700 text-sm rounded-md border border-red-100">
                {error}
              </div>}

            <Button type="submit" className="w-full" size="lg" isLoading={isLoading}>
              Entrar
            </Button>
          </form>
        </div>
      </div>
    </div>;
}