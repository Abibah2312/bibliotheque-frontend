import React from 'react';

// Badge component
interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral' | 'purple';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'neutral', className = '' }) => {
  const variants = {
    success: 'bg-forest-100 text-forest-700',
    warning: 'bg-amber-100 text-amber-700',
    danger: 'bg-red-100 text-red-600',
    info: 'bg-blue-100 text-blue-600',
    neutral: 'bg-gray-100 text-gray-600',
    purple: 'bg-purple-100 text-purple-700',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium font-body ${variants[variant]} ${className}`}>
      {children}
    </span>
  );
};

// StatCard component
interface StatCardProps {
  label: string;
  value: string | number;
  change?: string;
  positive?: boolean;
  icon: React.ReactNode;
  color?: 'forest' | 'amber' | 'blue' | 'rose';
}

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  change,
  positive,
  icon,
  color = 'forest',
}) => {
  const colors = {
    forest: 'bg-forest-50 border-forest-100',
    amber: 'bg-amber-50 border-amber-100',
    blue: 'bg-blue-50 border-blue-100',
    rose: 'bg-rose-50 border-rose-100',
  };

  const iconColors = {
    forest: 'bg-forest-100 text-forest-700',
    amber: 'bg-amber-100 text-amber-700',
    blue: 'bg-blue-100 text-blue-600',
    rose: 'bg-rose-100 text-rose-600',
  };

  return (
    <div className={`rounded-2xl border p-5 ${colors[color]} hover:shadow-md transition-shadow duration-200`}>
      <div className="flex items-start justify-between mb-3">
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${iconColors[color]}`}>
          {icon}
        </div>
        {change && (
          <span className={`text-xs font-medium font-body px-2 py-1 rounded-full ${
            positive ? 'bg-forest-100 text-forest-700' : 'bg-red-100 text-red-600'
          }`}>
            {positive ? '↑' : '↓'} {change}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold font-display text-gray-800 mb-0.5">{value}</p>
      <p className="text-sm text-gray-500 font-body">{label}</p>
    </div>
  );
};

// Card wrapper
interface CardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
}

export const Card: React.FC<CardProps> = ({ children, className = '', title }) => {
  return (
    <div className={`bg-white rounded-2xl shadow-sm border border-gray-100 p-6 ${className}`}>
      {title && <h3 className="text-base font-semibold text-gray-800 font-body mb-4">{title}</h3>}
      {children}
    </div>
  );
};
