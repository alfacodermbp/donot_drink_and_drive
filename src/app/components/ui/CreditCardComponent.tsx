import React, { useState } from 'react';
import { CreditCard, Check, Trash2, Star } from 'lucide-react';

interface CreditCardComponentProps {
  id: string;
  brand: string;
  last4: string;
  expMonth: number;
  expYear: number;
  cardholderName: string;
  isDefault: boolean;
  isSelected?: boolean;
  onSelect: () => void;
  onSetDefault: () => void;
  onDelete: () => void;
}

const BRAND_COLORS: Record<string, { from: string; to: string; logo: string }> = {
  visa: { from: '#1A1F71', to: '#0D47A1', logo: '💳' },
  mastercard: { from: '#EB001B', to: '#F79E1B', logo: '💳' },
  amex: { from: '#006FCF', to: '#00B2E3', logo: '💳' },
  discover: { from: '#FF6000', to: '#FFA500', logo: '💳' },
  default: { from: '#14B8A6', to: '#10B981', logo: '💳' }
};

export const CreditCardComponent: React.FC<CreditCardComponentProps> = ({
  id,
  brand,
  last4,
  expMonth,
  expYear,
  cardholderName,
  isDefault,
  isSelected = false,
  onSelect,
  onSetDefault,
  onDelete
}) => {
  const [tiltStyle, setTiltStyle] = useState({});
  const brandLower = brand.toLowerCase();
  const colors = BRAND_COLORS[brandLower] || BRAND_COLORS.default;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 10;
    const rotateY = (centerX - x) / 10;
    
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`,
      transition: 'transform 0.1s ease'
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
      transition: 'transform 0.3s ease'
    });
  };

  return (
    <div className="relative group">
      {/* Card Container */}
      <div
        onClick={onSelect}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative cursor-pointer"
        style={tiltStyle}
      >
        {/* Glow Effect */}
        {isSelected && (
          <div 
            className="absolute -inset-1 rounded-2xl blur-xl opacity-75 animate-pulse-soft"
            style={{
              background: `linear-gradient(135deg, ${colors.from}, ${colors.to})`
            }}
          />
        )}
        
        {/* Main Card */}
        <div 
          className="relative w-full h-48 rounded-2xl p-6 overflow-hidden transition-all duration-300"
          style={{
            background: `linear-gradient(135deg, ${colors.from} 0%, ${colors.to} 100%)`,
            border: isSelected ? `2px solid ${colors.to}` : '2px solid transparent',
            boxShadow: isSelected 
              ? `0 20px 60px -10px ${colors.from}80` 
              : '0 10px 40px -10px rgba(0, 0, 0, 0.5)'
          }}
        >
          {/* Glassmorphism Overlay */}
          <div className="absolute inset-0 bg-white/5 backdrop-blur-sm" />
          
          {/* Decorative Circles */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-white/10 rounded-full blur-3xl" />
          
          {/* Card Content */}
          <div className="relative z-10 h-full flex flex-col justify-between">
            {/* Top Row */}
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center">
                  <CreditCard className="w-6 h-6 text-white" strokeWidth={2} />
                </div>
                {isDefault && (
                  <div className="px-3 py-1 rounded-full bg-white/20 backdrop-blur-md border border-white/30">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 text-yellow-300 fill-yellow-300" />
                      <span className="text-white text-xs font-bold">Default</span>
                    </div>
                  </div>
                )}
              </div>
              
              <div className="text-white text-2xl font-bold opacity-80">
                {brand.toUpperCase()}
              </div>
            </div>

            {/* Middle - Card Number */}
            <div className="space-y-1">
              <div className="flex items-center gap-3 text-white text-xl font-mono tracking-widest">
                <span>••••</span>
                <span>••••</span>
                <span>••••</span>
                <span className="text-2xl font-bold">{last4}</span>
              </div>
            </div>

            {/* Bottom Row */}
            <div className="flex items-end justify-between">
              <div>
                <div className="text-white/60 text-xs mb-1 uppercase tracking-wide">Card Holder</div>
                <div className="text-white font-semibold text-sm uppercase tracking-wide">
                  {cardholderName}
                </div>
              </div>
              
              <div>
                <div className="text-white/60 text-xs mb-1 uppercase tracking-wide">Expires</div>
                <div className="text-white font-semibold text-sm font-mono">
                  {String(expMonth).padStart(2, '0')}/{String(expYear).slice(-2)}
                </div>
              </div>
            </div>
          </div>

          {/* Selected Checkmark */}
          {isSelected && (
            <div className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white flex items-center justify-center animate-scale-in">
              <Check className="w-5 h-5 text-[#0B1220]" strokeWidth={3} />
            </div>
          )}
        </div>
      </div>

      {/* Action Buttons - Show on Hover */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 z-20">
        {!isDefault && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSetDefault();
            }}
            className="px-4 py-2 bg-white/20 backdrop-blur-md text-white rounded-xl text-sm font-medium hover:bg-white/30 transition-all duration-300 border border-white/30 flex items-center gap-2"
          >
            <Star className="w-3 h-3" />
            Set Default
          </button>
        )}
        
        <button
          onClick={(e) => {
            e.stopPropagation();
            onDelete();
          }}
          className="px-4 py-2 bg-red-500/20 backdrop-blur-md text-red-400 rounded-xl text-sm font-medium hover:bg-red-500/30 transition-all duration-300 border border-red-500/30 flex items-center gap-2"
        >
          <Trash2 className="w-3 h-3" />
          Remove
        </button>
      </div>
    </div>
  );
};
