import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLSelectElement> {
  label?: string;
  as?: 'input' | 'select';
  options?: { label: string; value: string | number }[];
}

export const Input: React.FC<InputProps> = ({ label, className = '', as = 'input', options, ...props }) => {
  const baseStyles = "w-full bg-iron/30 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all";

  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && <label className="text-xs font-medium text-gray-400 uppercase tracking-wider">{label}</label>}
      {as === 'select' ? (
        <select className={`${baseStyles} appearance-none`} {...props as any}>
          {options?.map((opt) => (
            <option key={opt.value} value={opt.value} className="bg-midnight text-white">
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input className={baseStyles} {...props} />
      )}
    </div>
  );
};
