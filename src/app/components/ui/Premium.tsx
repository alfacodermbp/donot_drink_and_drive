// Premium Reusable Components for Production SaaS
import React from 'react';

interface EmptyStateProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

export const EmptyState: React.FC<EmptyStateProps> = ({ icon, title, description, action }) => (
  <div className="p-16 bg-gradient-to-br from-[#1F2937]/40 via-[#111827]/30 to-[#1F2937]/40 backdrop-blur-lg rounded-3xl border border-white/5 text-center animate-fade-in">
    <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-[#14B8A6]/10 to-[#10B981]/5 mb-6 animate-scale-in">
      {icon}
    </div>
    <h3 className="text-white font-bold text-2xl mb-3">{title}</h3>
    <p className="text-[#9CA3AF] font-light max-w-md mx-auto mb-8 leading-relaxed">{description}</p>
    {action && (
      <button
        onClick={action.onClick}
        className="px-6 py-3 bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-[#0B1220] rounded-xl font-semibold hover:shadow-xl hover:shadow-[#14B8A6]/50 hover:scale-105 active:scale-95 transition-all duration-300"
      >
        {action.label}
      </button>
    )}
  </div>
);

interface SkeletonCardProps {
  className?: string;
}

export const SkeletonCard: React.FC<SkeletonCardProps> = ({ className = '' }) => (
  <div className={`p-8 bg-gradient-to-br from-[#1F2937]/80 via-[#111827]/60 to-[#0B1220]/40 rounded-2xl border border-white/5 ${className}`}>
    <div className="space-y-4">
      <div className="h-6 w-2/3 bg-white/10 rounded-lg skeleton-shimmer-bg" />
      <div className="h-4 w-full bg-white/10 rounded-lg skeleton-shimmer-bg" />
      <div className="h-4 w-4/5 bg-white/10 rounded-lg skeleton-shimmer-bg" />
    </div>
  </div>
);

interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  trend?: string;
  color?: 'primary' | 'success' | 'warning';
  delay?: number;
}

export const StatCard: React.FC<StatCardProps> = ({ icon, label, value, trend, color = 'primary', delay = 0 }) => {
  const colorClasses = {
    primary: 'text-[#14B8A6]',
    success: 'text-emerald-500',
    warning: 'text-orange-500',
  };

  return (
    <div
      className="bg-gradient-to-br from-[#111827] to-[#0B1220] rounded-2xl p-8 hover:-translate-y-1 transition-all duration-300 animate-slide-up"
      style={{ 
        boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.5)',
        animationDelay: `${delay}ms`
      }}
    >
      <div className="flex items-center justify-between mb-4">
        <div className="text-[#9CA3AF] font-light text-sm">{label}</div>
        <div className={colorClasses[color]}>{icon}</div>
      </div>
      <div className="text-4xl font-bold text-white mb-2">{value}</div>
      {trend && <div className="text-[#9CA3AF] text-sm font-light">{trend}</div>}
    </div>
  );
};

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'success' | 'warning' | 'info' | 'neutral' | 'danger';
  size?: 'sm' | 'md';
  pulse?: boolean;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'neutral', size = 'md', pulse = false, className = '' }) => {
  const variants = {
    success: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    warning: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
    danger: 'bg-red-500/10 text-red-400 border-red-500/20',
    info: 'bg-[#14B8A6]/10 text-[#14B8A6] border-[#14B8A6]/20',
    neutral: 'bg-white/10 text-white border-white/20',
  };

  const sizes = {
    sm: 'px-2.5 py-1 text-xs',
    md: 'px-3 py-1.5 text-xs',
  };

  return (
    <span className={`inline-flex items-center gap-2 ${variants[variant]} ${sizes[size]} rounded-full font-semibold border transition-all duration-300 ${className}`}>
      {pulse && <span className="w-2 h-2 rounded-full bg-current animate-pulse-soft" />}
      {children}
    </span>
  );
};

interface GradientButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
}

export const GradientButton: React.FC<GradientButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  loading = false,
  className = '',
  disabled,
  ...props 
}) => {
  const variants = {
    primary: 'bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-[#0B1220] hover:shadow-xl hover:shadow-[#14B8A6]/50',
    secondary: 'bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-white/20 hover:border-white/30',
    ghost: 'text-white hover:bg-white/5',
    danger: 'bg-red-500/20 text-red-400 border border-red-500/30 hover:bg-red-500/30',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };

  return (
    <button
      className={`rounded-xl font-semibold hover:scale-105 active:scale-95 transition-all duration-300 ${variants[variant]} ${sizes[size]} ${disabled || loading ? 'opacity-50 cursor-not-allowed' : ''} ${className}`}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <span className="flex items-center gap-2">
          <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Loading...
        </span>
      ) : children}
    </button>
  );
};

interface FloatingInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  icon?: React.ReactNode;
  error?: string;
}

export const FloatingInput: React.FC<FloatingInputProps> = ({ 
  label, 
  icon, 
  error,
  className = '',
  ...props 
}) => (
  <div className="space-y-2">
    <div className="relative group">
      {icon && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[#14B8A6] group-focus-within:scale-110 transition-transform">
          {icon}
        </div>
      )}
      <input
        className={`w-full ${icon ? 'pl-12' : 'pl-4'} pr-4 py-4 bg-[#1F2937]/50 backdrop-blur-sm border ${error ? 'border-red-500/50' : 'border-white/10'} rounded-xl text-white placeholder-[#9CA3AF] focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all font-light ${className}`}
        placeholder=" "
        {...props}
      />
      <label className="absolute left-4 top-4 text-[#9CA3AF] transition-all duration-200 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs peer-focus:text-[#14B8A6]">
        {label}
      </label>
    </div>
    {error && (
      <p className="text-red-400 text-sm font-light ml-1 animate-slide-down">{error}</p>
    )}
  </div>
);

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', hover = false }) => (
  <div className={`glass-card rounded-2xl p-8 ${hover ? 'hover:-translate-y-1 hover:border-[#14B8A6]/40 transition-all duration-300' : ''} ${className}`}>
    {children}
  </div>
);
