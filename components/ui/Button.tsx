import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  fullWidth?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  fullWidth = false,
  className = '',
  type = 'button',
  ...props
}) => {
  const baseStyles = 'inline-flex items-center justify-center px-6 py-3 rounded-full font-medium transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:pointer-events-none';
  const variants = {
    primary: 'bg-gradient-to-br from-gold to-gold-dim text-obsidian shadow-gold-glow hover:shadow-[0_0_20px_-5px_rgba(255,211,74,0.5)] font-bold tracking-tight',
    secondary: 'bg-transparent border border-gold/40 text-gold hover:bg-gold/10 hover:border-gold',
    danger: 'bg-crimson-dark/20 border border-crimson/50 text-crimson-light hover:bg-crimson-dark/40',
    ghost: 'bg-transparent text-gray-400 hover:text-white hover:bg-white/5',
  };

  return (
    <button type={type} className={`${baseStyles} ${variants[variant]} ${fullWidth ? 'w-full' : ''} ${className}`} {...props}>
      {children}
    </button>
  );
};
