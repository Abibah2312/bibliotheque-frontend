import React from 'react';

interface InputProps {
  label?: string;
  type?: string;
  placeholder?: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  rightElement?: React.ReactNode;
  className?: string;
  required?: boolean;
}

const Input: React.FC<InputProps> = ({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  rightElement,
  className = '',
  required = false,
}) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1.5 font-body">
          {label}
          {required && <span className="text-amber-500 ml-1">*</span>}
        </label>
      )}
      <div className="relative">
        <input
          type={type}
          placeholder={placeholder}
          value={value}
          onChange={onChange}
          required={required}
          className={`
            w-full px-4 py-3 rounded-xl border font-body text-sm
            bg-parchment focus:bg-white
            transition-all duration-200
            focus:outline-none focus:ring-2 focus:ring-forest-500 focus:border-transparent
            ${error ? 'border-red-400' : 'border-amber-200'}
            ${rightElement ? 'pr-12' : ''}
          `}
        />
        {rightElement && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightElement}
          </div>
        )}
      </div>
      {error && <p className="mt-1 text-xs text-red-500 font-body">{error}</p>}
    </div>
  );
};

export default Input;
