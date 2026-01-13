import React from 'react';
interface CardProps {
  children: React.ReactNode;
  className?: string;
  noPadding?: boolean;
  onClick?: () => void;
}
export function Card({
  children,
  className = '',
  noPadding = false,
  onClick
}: CardProps) {
  return <div className={`bg-white rounded-lg border border-gray-200 shadow-sm ${onClick ? 'cursor-pointer transition-shadow hover:shadow-md' : ''} ${className}`} onClick={onClick}>
      <div className={noPadding ? '' : 'p-6'}>{children}</div>
    </div>;
}