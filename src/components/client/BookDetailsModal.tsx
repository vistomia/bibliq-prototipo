import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, BookOpen, Star, Clock } from 'lucide-react';
import { Book } from '../../utils/mockData';
import { Button } from '../shared/Button';
interface BookDetailsModalProps {
  book: Book | null;
  onClose: () => void;
  isKidsMode?: boolean;
}
export function BookDetailsModal({
  book,
  onClose,
  isKidsMode = false
}: BookDetailsModalProps) {
  if (!book) return null;
  return <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div initial={{
        opacity: 0
      }} animate={{
        opacity: 1
      }} exit={{
        opacity: 0
      }} onClick={onClose} className={`fixed inset-0 ${isKidsMode ? 'bg-black/60' : 'bg-black/80'} backdrop-blur-sm`} />

        <motion.div layoutId={`book-${book.id}`} className={`relative w-full max-w-4xl ${isKidsMode ? 'bg-white' : 'bg-[#181818]'} rounded-xl overflow-hidden shadow-2xl z-10 ${isKidsMode ? 'text-gray-900' : 'text-white'}`}>
          <button onClick={onClose} className={`absolute top-4 right-4 z-20 p-2 ${isKidsMode ? 'bg-gray-100 hover:bg-gray-200' : 'bg-black/50 hover:bg-white/20'} rounded-full transition-colors`}>
            <X className={`w-6 h-6 ${isKidsMode ? 'text-gray-900' : 'text-white'}`} />
          </button>

            <div className="flex flex-col md:flex-row">
            {/* Cover Section */}
            <div 
              className={`w-full md:w-1/3 aspect-[2/3] md:aspect-auto relative p-8 flex items-end bg-cover bg-center bg-no-repeat`}
              style={{ backgroundImage: `url(${book.image})` }}
            >
              <div className={`absolute inset-0 ${isKidsMode ? 'bg-gradient-to-t from-white via-transparent to-transparent md:bg-gradient-to-r' : 'bg-gradient-to-t from-[#181818] via-transparent to-transparent md:bg-gradient-to-r'}`} />
            </div>

            {/* Details Section */}
            <div className="w-full md:w-2/3 p-8 flex flex-col justify-center">
              <div className={`flex items-center space-x-2 mb-2 text-sm ${isKidsMode ? 'text-gray-600' : 'text-gray-400'}`}>
                <span>{book.publishYear}</span>
                <span>•</span>
                <span>{book.genre}</span>
                <span>•</span>
                <div className={`flex items-center ${isKidsMode ? 'text-[#67b649]' : 'text-yellow-400'}`}>
                  <Star className="w-4 h-4 fill-current mr-1" />
                  {book.rating}
                </div>
              </div>

              <h2 className="text-4xl font-bold mb-2">{book.title}</h2>
              <p className={`text-xl mb-6 ${isKidsMode ? 'text-gray-700' : 'text-gray-300'}`}>
                por {book.author}
              </p>

              <p className={`leading-relaxed mb-8 ${isKidsMode ? 'text-gray-700' : 'text-gray-300'}`}>
                {book.description}
              </p>

              <div className="flex flex-wrap gap-4 mb-8">
                <div className={`flex items-center ${isKidsMode ? 'text-gray-700 bg-gray-100' : 'text-gray-400 bg-white/5'} px-4 py-2 rounded-lg`}>
                  <BookOpen className="w-5 h-5 mr-2" />
                  <span>{book.availableCopies} cópias disponíveis</span>
                </div>
                <div className={`flex items-center ${isKidsMode ? 'text-gray-700 bg-gray-100' : 'text-gray-400 bg-white/5'} px-4 py-2 rounded-lg`}>
                  <Clock className="w-5 h-5 mr-2" />
                  <span>Empréstimo de 14 dias</span>
                </div>
              </div>

              <div className="flex gap-4">
                <Button size="lg" className={`${isKidsMode ? 'bg-[#27b619] hover:bg-[#5a9d3d]' : 'bg-black hover:bg-gray-500'} ${isKidsMode ? 'text-white' : 'text-black'} border-none font-bold px-8`} onClick={() => alert('(ISBN 409205) Livro se Encontra na Estante B, Fileira 5')}>
                  Emprestar Livro
                </Button>
                <Button size="lg" variant="outline" className={`${isKidsMode ? 'border-gray-300 text-gray-900 hover:bg-gray-50' : 'border-gray-600 text-white hover:bg-white/10'}`}>
                  Adicionar à Lista
                </Button>
              </div>
            </div>
          </div>

          {/* Recommendations Strip */}
          <div className={`p-8 border-t ${isKidsMode ? 'border-gray-200 bg-gray-50' : 'border-white/10 bg-[#121212]'}`}>
            <h4 className={`text-lg font-semibold mb-4 ${isKidsMode ? 'text-gray-900' : 'text-gray-400'}`}>
              Recomendado porque você viu este
            </h4>
            <div className="flex gap-4 overflow-x-auto pb-2">
              {/* Placeholders for recommendations */}
              {[1, 2, 3].map(i => <div key={i} className={`w-32 h-48 ${isKidsMode ? 'bg-gray-200' : 'bg-white/5'} rounded animate-pulse flex-shrink-0`} />)}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>;
}