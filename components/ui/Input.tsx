import React, { useId } from 'react';

type CommonProps = {
  label?: string;
  className?: string;
  options?: { label: string; value: string | number }[];
};

type InputProps =
  | (CommonProps & { as?: 'input' } & React.InputHTMLAttributes<HTMLInputElement>)
  | (CommonProps & { as: 'select' } & React.SelectHTMLAttributes<HTMLSelectElement>);

const baseStyles = 'w-full bg-iron/30 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-gold/50 focus:ring-1 focus:ring-gold/50 transition-all';

export const Input: React.FC<InputProps> = (props) => {
  const generatedId = useId();
  const inputId = props.id ?? generatedId;

  if (props.as === 'select') {
    const { label, className = '', options, as: _as, ...selectProps } = props;
    return (
      <div className={`flex flex-col gap-2 ${className}`}>
        {label && <label htmlFor={inputId} className="text-xs font-medium text-gray-400 uppercase tracking-wider">{label}</label>}
        <select id={inputId} className={`${baseStyles} appearance-none`} {...selectProps}>
          {options?.map((option) => (
            <option key={option.value} value={option.value} className="bg-midnight text-white">
              {option.label}
            </option>
          ))}
        </select>
      </div>
    );
  }

  const { label, className = '', options: _options, as: _as, ...inputProps } = props;
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      {label && <label htmlFor={inputId} className="text-xs font-medium text-gray-400 uppercase tracking-wider">{label}</label>}
      <input id={inputId} className={baseStyles} {...inputProps} />
    </div>
  );
};
