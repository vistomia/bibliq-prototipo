import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { MOCK_BOOKS, KIDS_BOOKS, ALL_BOOKS, Book, UserType } from '../../utils/mockData';
import { BookCarousel } from './BookCarousel';
import { BookDetailsModal } from './BookDetailsModal';
import { MyLoans } from './MyLoans';
import { FinesNotifications } from './FinesNotifications';
import { Bell ,Search, LogOut, User as UserIcon, Sparkles } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
export function ClientDashboard() {
  const {
    currentUser,
    logout
  } = useAuth();
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [userType, setUserType] = useState<UserType>(currentUser?.userType || 'NORMAL');
  const navigate = useNavigate();
  const handleLogout = () => {
    logout();
    navigate('/');
  };
  const books = userType === 'KIDS' ? KIDS_BOOKS : MOCK_BOOKS;
  const bgColor = userType === 'KIDS' ? 'bg-gradient-to-br from-amber-50 to-orange-50' : 'bg-[#0f0f0f]';
  const textColor = userType === 'KIDS' ? 'text-gray-900' : 'text-white';
  const primaryColor = userType === 'KIDS' ? '#67b649' : '#2960a6';
  // Set body background to black
  React.useEffect(() => {
    document.body.style.backgroundColor = userType !== 'KIDS' ? '#000000':'';
    return () => {
      document.body.style.backgroundColor = '';
    };
  }, []);
  return <div className={`min-h-screen ${bgColor} ${textColor} font-sans selection:bg-[#12845f] selection:text-white bg-black`}>
      {/* Navbar */}
      <nav className={`fixed top-0 w-full z-40 ${userType === 'KIDS' ? 'transparent' : 'bg-gradient-to-b from-black/90 to-transparent'} px-4 md:px-12 py-4 flex items-center justify-between`}>
        <div className="flex items-center gap-8">
          <h1 className={`text-3xl font-bold tracking-tight ${userType === 'KIDS' ? 'text-[#37801a]' : 'text-[#2960a6]'}`}>
        {userType === 'KIDS' ? 'Biblioteca Infatil' : 'Biblioteca Quixadá'}
          </h1>
          <div className="hidden md:flex gap-6 text-sm font-medium">
        <a href="#" className={`${userType === 'KIDS' ? 'text-gray-900 hover:text-[#67b649]' : 'text-white hover:text-gray-300'}`}>
          Início
        </a>
        <a href="#" className={`${userType === 'KIDS' ? 'text-gray-600 hover:text-[#67b649]' : 'text-gray-300 hover:text-white'} transition-colors`}>
          Minha Lista
        </a>
        <a href="#" className={`${userType === 'KIDS' ? 'text-gray-600 hover:text-[#67b649]' : 'text-gray-300 hover:text-white'} transition-colors`}>
          Novidades
        </a>
          </div>
        </div>

        <div className="flex items-center gap-6">
          {/* User Type Toggle */}
          <div className={`flex items-center gap-2 px-3 py-2 rounded-full ${userType === 'KIDS' ? 'bg-amber-100' : 'bg-white/10'}`}>
        <button onClick={() => setUserType('NORMAL')} className={`px-3 py-1 rounded-full text-xs font-medium transition-all z-[51] relative ${userType === 'NORMAL' ? 'bg-[#2960a6] text-white' : userType === 'KIDS' ? 'text-gray-600 hover:text-gray-900' : 'text-gray-400 hover:text-white'}`}>
          Adulto
        </button>
        <button onClick={() => setUserType('KIDS')} className={`px-3 py-1 rounded-full text-xs font-medium transition-all flex items-center gap-1 z-[51] relative ${userType === 'KIDS' ? 'bg-[#67b649] text-white' : userType === 'KIDS' ? 'text-gray-600 hover:text-gray-900' : 'text-gray-400 hover:text-white'}`}>
          <Sparkles className="w-3 h-3" />
          Kids
        </button>
          </div>

          <Search className={`w-5 h-5 cursor-pointer ${userType === 'KIDS' ? 'text-gray-700 hover:text-[#67b649]' : 'text-white hover:text-gray-300'}`} />
          <Bell className={`w-5 h-5 cursor-pointer ${userType === 'KIDS' ? 'text-gray-700 hover:text-[#67b649]' : 'text-white hover:text-gray-300'}`} />
          <div className="flex items-center gap-3 group relative cursor-pointer">
        <div className={`w-8 h-8 rounded-full flex items-center justify-center ${userType === 'KIDS' ? 'bg-[#67b649]' : 'bg-[#2960a6]'}`}>
          <span className="font-bold text-sm text-white">
            {currentUser?.name.charAt(0)}
          </span>
        </div>
        {/* Dropdown with expanded hover area */}
        <div className="absolute top-0 -right-4 pt-12 pb-2 pr-4">
          <div className={`w-48 ${userType === 'KIDS' ? 'bg-white border-gray-200' : 'bg-[#1a1a1a] border-gray-800'} rounded shadow-xl border opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity`}>
            <div className={`p-4 ${userType === 'KIDS' ? 'border-gray-200' : 'border-gray-800'} border-b`}>
          <p className={`text-sm font-medium ${userType === 'KIDS' ? 'text-gray-900' : 'text-white'}`}>
            {currentUser?.name}
          </p>
          <p className={`text-xs ${userType === 'KIDS' ? 'text-gray-500' : 'text-gray-500'}`}>
            Membro desde 2023
          </p>
            </div>
            <button onClick={handleLogout} className={`w-full text-left px-4 py-3 text-sm ${userType === 'KIDS' ? 'hover:bg-gray-50 text-gray-700 hover:text-gray-900' : 'hover:bg-white/5 text-gray-300 hover:text-white'} flex items-center`}>
          <LogOut className="w-4 h-4 mr-2" />
          Sair
            </button>
          </div>
        </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className={`relative ${userType === 'KIDS' ? 'h-[50vh]' : 'h-[70vh]'} w-full`}>
        {userType === 'KIDS' ?
      // Kids Hero
      <div className="absolute inset-0 bg-gradient-to-br from-yellow-300 via-orange-300 to-pink-300">
            <div className="absolute inset-0 bg-white/20" />
            <div className={`absolute inset-0 ${userType === 'KIDS' ? 'bg-gradient-to-t from-amber-50' : 'bg-gradient-to-t from-[#0f0f0f]'} via-transparent to-transparent`} />
          </div> :
      // Adult Hero
      <div className="absolute inset-0 bg-gradient-to-r from-[#2960a6] to-[#12845f]">
            <div className="absolute inset-0 bg-black/40" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f0f] via-transparent to-transparent" />
          </div>}

        <div className="relative z-10 h-full flex flex-col justify-center px-4 md:px-12 max-w-4xl">
          {userType === 'KIDS' ? <>
              <span className="text-[#67b649] font-bold tracking-widest mb-4 flex items-center text-sm">
                <Sparkles className="w-5 h-5 mr-2" />
                AVENTURA DO MÊS
              </span>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight text-gray-900">
                O Menino <br /> Maluquinho
              </h1>
              <p className="text-lg text-gray-700 mb-8 max-w-2xl">
                Junte-se às aventuras incríveis de um menino cheio de
                imaginação! Histórias divertidas que vão fazer você rir e
                sonhar.
              </p>
            </> : <>
              <span className="text-[#67b649] font-bold tracking-widest mb-4 flex items-center">
                <span className="w-1 h-8 bg-[#67b649] mr-4"></span>
                DESTAQUE DO MÊS
              </span>
              <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                Grande Sertão: <br /> Veredas
              </h1>
              <p className="text-xl text-gray-300 mb-8 max-w-2xl line-clamp-3">
                Uma obra-prima da literatura brasileira por João Guimarães Rosa.
                Acompanhe a jornada de Riobaldo pelo sertão, explorando temas de
                amor, violência e o diabo.
              </p>
            </>}
          <div className="flex gap-4">
            <button onClick={() => setSelectedBook(userType === 'KIDS' ? KIDS_BOOKS[0] : MOCK_BOOKS[1])} className={`px-8 py-3 ${userType === 'KIDS' ? 'bg-[#67b649] hover:bg-[#5a9d3d]' : 'bg-white hover:bg-gray-200'} ${userType === 'KIDS' ? 'text-white' : 'text-black'} font-bold rounded hover:scale-105 transition-all flex items-center shadow-lg`}>
              <UserIcon className="w-5 h-5 mr-2" />
              Emprestar Agora
            </button>
            <button className={`px-8 py-3 ${userType === 'KIDS' ? 'bg-white/90 text-gray-900 hover:bg-white' : 'bg-gray-500/30 backdrop-blur-sm text-white hover:bg-gray-500/40'} font-bold rounded transition-colors`}>
              Mais Informações
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className={`relative z-20 ${userType === 'KIDS' ? '-mt-16' : '-mt-32'} pb-20 space-y-8`}>
        <BookCarousel title={userType === 'KIDS' ? 'Mais Populares' : 'Em Alta em Quixadá'} books={books} onBookClick={setSelectedBook} isKidsMode={userType === 'KIDS'} />

        <div className="px-4 md:px-12 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <BookCarousel title={userType === 'KIDS' ? 'Aventuras Incríveis' : 'Clássicos Brasileiros'} books={userType === 'KIDS' ? [...KIDS_BOOKS].reverse() : [...MOCK_BOOKS].reverse()} onBookClick={setSelectedBook} isKidsMode={userType === 'KIDS'} />
            <BookCarousel title={userType === 'KIDS' ? 'Novos Livros' : 'Novidades'} books={books} onBookClick={setSelectedBook} isKidsMode={userType === 'KIDS'} />
          </div>

          <div className="space-y-8 mt-16">
            <MyLoans isKidsMode={userType === 'KIDS'} />
            <FinesNotifications isKidsMode={userType === 'KIDS'} />
          </div>
        </div>
      </div>

      <BookDetailsModal book={selectedBook} onClose={() => setSelectedBook(null)} isKidsMode={userType === 'KIDS'} />
    </div>;
}