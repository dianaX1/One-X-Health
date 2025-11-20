import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  action?: React.ReactNode;
}

export const Card: React.FC<CardProps> = ({ children, className = '', title, action }) => {
  return (
    <div className={`relative overflow-hidden rounded-2xl bg-midnight/60 backdrop-blur-xl border border-gold/10 shadow-glass ${className}`}>
      {/* Top light beam effect */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent"></div>
      
      {(title || action) && (
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/5">
          {title && <h3 className="font-display font-semibold text-white text-lg tracking-wide">{title}</h3>}
          {action && <div>{action}</div>}
        </div>
      )}
      <div className="p-6">
        {children}
      </div>
    </div>
  );
};
