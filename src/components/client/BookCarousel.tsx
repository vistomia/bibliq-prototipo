import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Book } from '../../utils/mockData';
import { BookCard } from './BookCard';
interface BookCarouselProps {
  title: string;
  books: Book[];
  onBookClick: (book: Book) => void;
  isKidsMode?: boolean;
}
export function BookCarousel({
  title,
  books,
  onBookClick,
  isKidsMode = false
}: BookCarouselProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const {
        current
      } = scrollRef;
      const scrollAmount = direction === 'left' ? -600 : 600;
      current.scrollBy({
        left: scrollAmount,
        behavior: 'smooth'
      });
    }
  };
  return <div className="py-8 group relative">
      <h2 className={`text-2xl font-bold mb-4 px-4 md:px-12 ${isKidsMode ? 'text-gray-900' : 'text-white'}`}>
        {title}
      </h2>

      <div className="relative">
        {/* Left Arrow */}
        <button onClick={() => scroll('left')} className={`absolute left-0 top-0 bottom-0 z-20 w-12 ${isKidsMode ? 'bg-white/80 hover:bg-white' : 'bg-black/50 hover:bg-black/70'} flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0 shadow-lg`}>
          <ChevronLeft className={`w-8 h-8 ${isKidsMode ? 'text-gray-900' : 'text-white'}`} />
        </button>

        {/* Scroll Container */}
        <div ref={scrollRef} className="flex gap-4 overflow-x-auto px-4 md:px-12 pb-8 scrollbar-hide snap-x" style={{
        scrollbarWidth: 'none',
        msOverflowStyle: 'none'
      }}>
          {books.map(book => <BookCard key={book.id} book={book} onClick={onBookClick} isKidsMode={isKidsMode} />)}
        </div>

        {/* Right Arrow */}
        <button onClick={() => scroll('right')} className={`absolute right-0 top-0 bottom-0 z-20 w-12 ${isKidsMode ? 'bg-white/80 hover:bg-white' : 'bg-black/50 hover:bg-black/70'} flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-lg`}>
          <ChevronRight className={`w-8 h-8 ${isKidsMode ? 'text-gray-900' : 'text-white'}`} />
        </button>
      </div>
    </div>;
}