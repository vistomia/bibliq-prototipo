import React from 'react';
import { motion } from 'framer-motion';
import { Book } from '../../utils/mockData';
import { Star } from 'lucide-react';
interface BookCardProps {
  book: Book;
  onClick: (book: Book) => void;
  isKidsMode?: boolean;
}
export function BookCard({
  book,
  onClick,
  isKidsMode = false
}: BookCardProps) {
  return <motion.div whileHover={{
    scale: 1.05,
    zIndex: 10
  }} whileTap={{
    scale: 0.95
  }} className="relative flex-shrink-0 w-48 md:w-56 cursor-pointer group" onClick={() => onClick(book)}>
      {/* Book Cover */}
      <div className={`aspect-[2/3] rounded-lg overflow-hidden bg-gradient-to-br ${book.coverGradient} shadow-lg relative ${isKidsMode ? 'border-4 border-white' : ''}`}
           style={{
         backgroundImage: `url(${book.image})`,
         backgroundSize: 'cover',
         backgroundPosition: 'center',
         backgroundRepeat: 'no-repeat'
           }}>
        <div className={`absolute inset-0 ${isKidsMode ? 'bg-black/10 group-hover:bg-black/0' : 'bg-black/20 group-hover:bg-black/0'} transition-colors duration-300`} />

        {/* Title overlay for cover */}
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/90 to-transparent pt-12">
          <h3 className="text-white font-bold text-lg leading-tight line-clamp-2">
        {book.title}
          </h3>
          <p className="text-gray-300 text-sm mt-1">{book.author}</p>
        </div>

        {/* Rating Badge */}
        <div className={`absolute top-2 right-2 ${isKidsMode ? 'bg-[#67b649]' : 'bg-black/60'} backdrop-blur-md px-2 py-1 rounded flex items-center`}>
          <Star className="w-3 h-3 text-yellow-400 fill-yellow-400 mr-1" />
          <span className="text-white text-xs font-bold">{book.rating}</span>
        </div>

        
      </div>
    </motion.div>;
}