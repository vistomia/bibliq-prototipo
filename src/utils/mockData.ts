import { addDays, subDays } from 'date-fns';
import arca from '../assets/arca.jpg'
import bolsa from '../assets/bolsa_amarela.jpg'
import marcelo from '../assets/marcelo_marmelo.jpg'
import menino from '../assets/menino_maluquinho.jpg'
import reina from '../assets/reinazinho.jpg'
import sitio from '../assets/sitio.jpg'

import dom from '../assets/dom.jpg'
import capitao from '../assets/capitao.jpg'
import sertao from '../assets/sertao.jpg'
import cortico from '../assets/cortico.jpg'
import memorias from '../assets/memorias.jpg'
import vida from '../assets/vidas_secas.jpg'

export type UserRole = 'CLIENT' | 'ADMIN' | 'OWNER';
export type UserType = 'NORMAL' | 'KIDS';
export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  userType?: UserType;
  avatar?: string;
  age?: number;
  address?: string;
}
export interface Book {
  id: string;
  title: string;
  author: string;
  coverGradient: string;
  image: string;
  genre: string;
  description: string;
  rating: number;
  publishYear: number;
  availableCopies: number;
  totalCopies: number;
  ageGroup?: 'KIDS' | 'TEEN' | 'ADULT';
}
export interface Loan {
  id: string;
  userId: string;
  bookId: string;
  loanDate: Date;
  dueDate: Date;
  status: 'ACTIVE' | 'RETURNED' | 'OVERDUE';
  fineAmount: number;
}
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  date: Date;
  read: boolean;
  type: 'FINE' | 'DUE_SOON' | 'SYSTEM';
}

// Expanded Mock Users (60 users)
export const MOCK_USERS: User[] = [
// Special login users
{
  id: 'u1',
  name: 'João Silva',
  email: 'client@lib.com',
  role: 'CLIENT',
  userType: 'NORMAL',
  age: 24,
  address: 'Rua José de Alencar, 123, Centro, Quixadá - CE'
}, {
  id: 'a1',
  name: 'Carlos Admin',
  email: 'admin@lib.com',
  role: 'ADMIN'
}, {
  id: 'o1',
  name: 'Dr. Roberto Owner',
  email: 'owner@lib.com',
  role: 'OWNER'
},
// Regular users
{
  id: 'u2',
  name: 'Maria Santos',
  email: 'maria@lib.com',
  role: 'CLIENT',
  userType: 'NORMAL',
  age: 32,
  address: 'Av. Plácido Castelo, 456, Lagoa, Quixadá - CE'
}, {
  id: 'u3',
  name: 'Pedro Oliveira',
  email: 'pedro@lib.com',
  role: 'CLIENT',
  userType: 'NORMAL',
  age: 28,
  address: 'Rua Coronel Almeida, 789, Centro, Quixadá - CE'
}, {
  id: 'u4',
  name: 'Ana Costa',
  email: 'ana@lib.com',
  role: 'CLIENT',
  userType: 'KIDS',
  age: 10,
  address: 'Rua São Francisco, 234, Bairro Novo, Quixadá - CE'
}, {
  id: 'u5',
  name: 'Lucas Ferreira',
  email: 'lucas@lib.com',
  role: 'CLIENT',
  userType: 'NORMAL',
  age: 35,
  address: 'Av. Monsenhor Furtado, 567, Centro, Quixadá - CE'
}, {
  id: 'u6',
  name: 'Juliana Rocha',
  email: 'juliana@lib.com',
  role: 'CLIENT',
  userType: 'NORMAL',
  age: 27,
  address: 'Rua Padre Cícero, 890, Lagoa, Quixadá - CE'
}, {
  id: 'u7',
  name: 'Rafael Mendes',
  email: 'rafael@lib.com',
  role: 'CLIENT',
  userType: 'KIDS',
  age: 8,
  address: 'Rua Dom Pedro II, 123, Centro, Quixadá - CE'
}, {
  id: 'u8',
  name: 'Camila Souza',
  email: 'camila@lib.com',
  role: 'CLIENT',
  userType: 'NORMAL',
  age: 30,
  address: 'Av. José Bonifácio, 456, Bairro Novo, Quixadá - CE'
}, {
  id: 'u9',
  name: 'Bruno Alves',
  email: 'bruno@lib.com',
  role: 'CLIENT',
  userType: 'NORMAL',
  age: 26,
  address: 'Rua Senador Pompeu, 789, Centro, Quixadá - CE'
}, {
  id: 'u10',
  name: 'Fernanda Lima',
  email: 'fernanda@lib.com',
  role: 'CLIENT',
  userType: 'KIDS',
  age: 9,
  address: 'Rua Barão do Rio Branco, 234, Lagoa, Quixadá - CE'
},
// Additional 50 users
...Array.from({
  length: 50
}, (_, i) => ({
  id: `u${11 + i}`,
  name: ['Gabriel', 'Isabella', 'Miguel', 'Sophia', 'Arthur', 'Alice', 'Heitor', 'Laura', 'Davi', 'Manuela', 'Lorenzo', 'Valentina', 'Théo', 'Giovanna', 'Pedro', 'Maria', 'Bernardo', 'Helena', 'Samuel', 'Beatriz', 'João', 'Luiza', 'Enzo', 'Júlia', 'Matheus', 'Mariana', 'Lucas', 'Letícia', 'Nicolas', 'Lara', 'Felipe', 'Gabriela', 'Gustavo', 'Isabela', 'Henrique', 'Cecília', 'Rafael', 'Lívia', 'Eduardo', 'Melissa', 'Daniel', 'Yasmin', 'Vitor', 'Lorena', 'Leonardo', 'Vitória', 'Rodrigo', 'Nicole', 'Diego', 'Amanda'][i] + ' ' + ['Silva', 'Santos', 'Oliveira', 'Souza', 'Costa', 'Ferreira', 'Rodrigues', 'Almeida'][i % 8],
  email: `user${11 + i}@lib.com`,
  role: 'CLIENT' as UserRole,
  userType: (i % 5 === 0 ? 'KIDS' : 'NORMAL') as UserType,
  age: i % 5 === 0 ? 7 + i % 8 : 18 + i % 50,
  address: `Rua ${['Principal', 'Central', 'das Flores', 'do Comércio', 'da Paz'][i % 5]}, ${100 + i}, Quixadá - CE`
}))];

// Books - Adult Collection
export const MOCK_BOOKS: Book[] = [{
  id: 'b1',
  title: 'Vidas Secas',
  author: 'Graciliano Ramos',
  coverGradient: 'from-orange-700 to-yellow-600',
  image: vida,
  genre: 'Regionalismo',
  description: 'A saga de uma família de retirantes no sertão nordestino, lutando contra a seca e a miséria.',
  rating: 4.8,
  publishYear: 1938,
  availableCopies: 3,
  totalCopies: 5,
  ageGroup: 'ADULT'
}, {
  id: 'b2',
  title: 'Grande Sertão: Veredas',
  author: 'Guimarães Rosa',
  coverGradient: 'from-green-800 to-emerald-600',
  image: sertao,
  genre: 'Romance',
  description: 'A travessia de Riobaldo pelo sertão mineiro, suas lutas, medos e o amor por Diadorim.',
  rating: 5.0,
  publishYear: 1956,
  availableCopies: 2,
  totalCopies: 4,
  ageGroup: 'ADULT'
}, {
  id: 'b3',
  title: 'Capitães da Areia',
  author: 'Jorge Amado',
  coverGradient: 'from-blue-700 to-cyan-600',
  image: capitao,
  genre: 'Romance',
  description: 'A vida de um grupo de menores abandonados que vivem nas ruas de Salvador.',
  rating: 4.7,
  publishYear: 1937,
  availableCopies: 5,
  totalCopies: 8,
  ageGroup: 'TEEN'
}, {
  id: 'b4',
  title: 'O Cortiço',
  author: 'Aluísio Azevedo',
  coverGradient: 'from-red-800 to-orange-700',
  image: cortico,
  genre: 'Naturalismo',
  description: 'A vida em uma habitação coletiva no Rio de Janeiro do século XIX.',
  rating: 4.5,
  publishYear: 1890,
  availableCopies: 1,
  totalCopies: 3,
  ageGroup: 'ADULT'
}, {
  id: 'b5',
  title: 'Memórias Póstumas de Brás Cubas',
  author: 'Machado de Assis',
  coverGradient: 'from-slate-800 to-gray-600',
  image: memorias,
  genre: 'Realismo',
  description: 'Narrado por um defunto-autor, o livro conta a vida de Brás Cubas com ironia e pessimismo.',
  rating: 4.9,
  publishYear: 1881,
  availableCopies: 4,
  totalCopies: 6,
  ageGroup: 'ADULT'
}, {
  id: 'b6',
  title: 'Dom Casmurro',
  author: 'Machado de Assis',
  coverGradient: 'from-purple-900 to-indigo-800',
  image: dom,
  genre: 'Realismo',
  description: 'A história de Bentinho e Capitu, e a eterna dúvida sobre a traição.',
  rating: 4.8,
  publishYear: 1899,
  availableCopies: 6,
  totalCopies: 10,
  ageGroup: 'ADULT'
}];

// Kids Books Collection
export const KIDS_BOOKS: Book[] = [{
  id: 'k1',
  title: 'O Menino Maluquinho',
  author: 'Ziraldo',
  coverGradient: 'from-yellow-400 to-orange-400',
  image: menino,
  genre: 'Infantil',
  description: 'As aventuras de um menino cheio de imaginação e travessuras.',
  rating: 5.0,
  publishYear: 1980,
  availableCopies: 8,
  totalCopies: 10,
  ageGroup: 'KIDS'
}, {
  id: 'k2',
  title: 'A Bolsa Amarela',
  author: 'Lygia Bojunga',
  coverGradient: 'from-amber-500 to-yellow-500',
  image: bolsa,
  genre: 'Infantil',
  description: 'Uma menina que guarda seus desejos secretos em uma bolsa amarela.',
  rating: 4.9,
  publishYear: 1976,
  availableCopies: 6,
  totalCopies: 8,
  ageGroup: 'KIDS'
}, {
  id: 'k3',
  title: 'Marcelo, Marmelo, Martelo',
  author: 'Ruth Rocha',
  coverGradient: 'from-blue-400 to-cyan-400',
  image: marcelo,
  genre: 'Infantil',
  description: 'Um menino que inventa nomes diferentes para as coisas.',
  rating: 4.8,
  publishYear: 1976,
  availableCopies: 10,
  totalCopies: 12,
  ageGroup: 'KIDS'
}, {
  id: 'k4',
  title: 'O Sítio do Picapau Amarelo',
  author: 'Monteiro Lobato',
  coverGradient: 'from-green-400 to-lime-400',
  image: sitio,
  genre: 'Infantil',
  description: 'As aventuras de Narizinho, Pedrinho e a boneca Emília no sítio da Dona Benta.',
  rating: 5.0,
  publishYear: 1920,
  availableCopies: 7,
  totalCopies: 10,
  ageGroup: 'KIDS'
}, {
  id: 'k5',
  title: 'Reinações de Narizinho',
  author: 'Monteiro Lobato',
  coverGradient: 'from-pink-400 to-rose-400',
  image: reina,
  genre: 'Infantil',
  description: 'As primeiras aventuras de Narizinho no Reino das Águas Claras.',
  rating: 4.9,
  publishYear: 1931,
  availableCopies: 5,
  totalCopies: 8,
  ageGroup: 'KIDS'
}, {
  id: 'k6',
  title: 'A Arca de Noé',
  author: 'Vinicius de Moraes',
  coverGradient: 'from-indigo-400 to-purple-400',
  image: arca,
  genre: 'Poesia Infantil',
  description: 'Poemas encantadores sobre animais para crianças.',
  rating: 4.8,
  publishYear: 1970,
  availableCopies: 9,
  totalCopies: 12,
  ageGroup: 'KIDS'
}];

// Combined books array
export const ALL_BOOKS = [...MOCK_BOOKS, ...KIDS_BOOKS];

// Expanded Mock Loans (more realistic data)
export const MOCK_LOANS: Loan[] = [{
  id: 'l1',
  userId: 'u1',
  bookId: 'b1',
  loanDate: subDays(new Date(), 10),
  dueDate: addDays(new Date(), 5),
  status: 'ACTIVE',
  fineAmount: 0
}, {
  id: 'l2',
  userId: 'u1',
  bookId: 'b3',
  loanDate: subDays(new Date(), 20),
  dueDate: subDays(new Date(), 5),
  status: 'OVERDUE',
  fineAmount: 12.5
}, {
  id: 'l3',
  userId: 'u2',
  bookId: 'b2',
  loanDate: subDays(new Date(), 2),
  dueDate: addDays(new Date(), 12),
  status: 'ACTIVE',
  fineAmount: 0
}, {
  id: 'l4',
  userId: 'u4',
  bookId: 'k1',
  loanDate: subDays(new Date(), 5),
  dueDate: addDays(new Date(), 9),
  status: 'ACTIVE',
  fineAmount: 0
}, {
  id: 'l5',
  userId: 'u7',
  bookId: 'k3',
  loanDate: subDays(new Date(), 8),
  dueDate: addDays(new Date(), 6),
  status: 'ACTIVE',
  fineAmount: 0
}, {
  id: 'l6',
  userId: 'u3',
  bookId: 'b5',
  loanDate: subDays(new Date(), 14),
  dueDate: addDays(new Date(), 1),
  status: 'ACTIVE',
  fineAmount: 0
}, {
  id: 'l7',
  userId: 'u5',
  bookId: 'b6',
  loanDate: subDays(new Date(), 3),
  dueDate: addDays(new Date(), 11),
  status: 'ACTIVE',
  fineAmount: 0
}, {
  id: 'l8',
  userId: 'u10',
  bookId: 'k2',
  loanDate: subDays(new Date(), 18),
  dueDate: subDays(new Date(), 3),
  status: 'OVERDUE',
  fineAmount: 7.5
},
// Additional loans for more users
...Array.from({
  length: 30
}, (_, i) => ({
  id: `l${9 + i}`,
  userId: `u${11 + i}`,
  bookId: i % 2 === 0 ? `b${i % 6 + 1}` : `k${i % 6 + 1}`,
  loanDate: subDays(new Date(), Math.floor(Math.random() * 20)),
  dueDate: addDays(new Date(), Math.floor(Math.random() * 14) - 5),
  status: (Math.random() > 0.8 ? 'OVERDUE' : 'ACTIVE') as 'ACTIVE' | 'OVERDUE',
  fineAmount: Math.random() > 0.8 ? Math.floor(Math.random() * 20) + 5 : 0
}))];

// Mock Notifications
export const MOCK_NOTIFICATIONS: Notification[] = [{
  id: 'n1',
  userId: 'u1',
  title: 'Multa Pendente',
  message: 'Você tem uma multa de R$ 12,50 referente ao livro "Capitães da Areia".',
  date: new Date(),
  read: false,
  type: 'FINE'
}, {
  id: 'n2',
  userId: 'u1',
  title: 'Devolução Próxima',
  message: 'O livro "Vidas Secas" deve ser devolvido em 5 dias.',
  date: subDays(new Date(), 1),
  read: true,
  type: 'DUE_SOON'
}];
export const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  }).format(value);
};