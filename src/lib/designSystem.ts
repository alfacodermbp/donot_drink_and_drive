// Design System Tokens - Production Grade SaaS
// Following Uber, Stripe, and modern YC startups patterns

export const designTokens = {
  // Spacing Scale (Tailwind-like but more refined)
  spacing: {
    xs: '0.5rem',    // 8px
    sm: '0.75rem',   // 12px
    md: '1rem',      // 16px
    lg: '1.5rem',    // 24px
    xl: '2rem',      // 32px
    '2xl': '3rem',   // 48px
    '3xl': '4rem',   // 64px
  },

  // Border Radius (Modern & Consistent)
  radius: {
    sm: '0.5rem',    // 8px
    md: '0.75rem',   // 12px
    lg: '1rem',      // 16px
    xl: '1.5rem',    // 24px
    '2xl': '2rem',   // 32px
    full: '9999px',
  },

  // Shadows (Premium depth)
  shadows: {
    sm: '0 2px 8px rgba(0, 0, 0, 0.12)',
    md: '0 4px 16px rgba(0, 0, 0, 0.16)',
    lg: '0 8px 32px rgba(0, 0, 0, 0.24)',
    xl: '0 16px 48px rgba(0, 0, 0, 0.32)',
    '2xl': '0 24px 64px rgba(0, 0, 0, 0.4)',
    glow: '0 0 24px rgba(20, 184, 166, 0.4)',
    glowHover: '0 0 32px rgba(20, 184, 166, 0.6)',
  },

  // Typography Scale
  typography: {
    fontSize: {
      xs: '0.75rem',     // 12px
      sm: '0.875rem',    // 14px
      base: '1rem',      // 16px
      lg: '1.125rem',    // 18px
      xl: '1.25rem',     // 20px
      '2xl': '1.5rem',   // 24px
      '3xl': '1.875rem', // 30px
      '4xl': '2.25rem',  // 36px
      '5xl': '3rem',     // 48px
      '6xl': '3.75rem',  // 60px
    },
    fontWeight: {
      light: 300,
      normal: 400,
      medium: 500,
      semibold: 600,
      bold: 700,
      black: 900,
    },
    lineHeight: {
      tight: 1.25,
      normal: 1.5,
      relaxed: 1.75,
    },
  },

  // Animation Timing
  animation: {
    fast: '150ms',
    normal: '250ms',
    slow: '350ms',
    slower: '500ms',
    easings: {
      easeOut: 'cubic-bezier(0.16, 1, 0.3, 1)',
      easeIn: 'cubic-bezier(0.7, 0, 0.84, 0)',
      easeInOut: 'cubic-bezier(0.65, 0, 0.35, 1)',
      spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
    },
  },

  // Z-index layers
  zIndex: {
    base: 0,
    dropdown: 1000,
    sticky: 1020,
    fixed: 1030,
    modalBackdrop: 1040,
    modal: 1050,
    popover: 1060,
    tooltip: 1070,
  },
};

// Utility Classes for Components
export const componentStyles = {
  // Card Variants
  card: {
    base: 'rounded-2xl bg-gradient-to-br from-[#111827] to-[#0B1220] border border-white/5',
    elevated: 'rounded-2xl bg-gradient-to-br from-[#111827] to-[#0B1220] border border-white/5 shadow-xl hover:shadow-2xl transition-all duration-300',
    interactive: 'rounded-2xl bg-gradient-to-br from-[#111827] to-[#0B1220] border border-white/5 hover:border-[#14B8A6]/40 hover:-translate-y-1 transition-all duration-300 cursor-pointer',
    glass: 'rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10',
  },

  // Button Variants
  button: {
    primary: 'px-6 py-3 bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-[#0B1220] rounded-xl font-semibold hover:shadow-xl hover:shadow-[#14B8A6]/50 hover:scale-105 active:scale-95 transition-all duration-300',
    secondary: 'px-6 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold border border-white/20 hover:bg-white/20 hover:border-white/30 transition-all duration-300',
    ghost: 'px-6 py-3 text-white hover:bg-white/5 rounded-xl font-semibold transition-all duration-300',
    danger: 'px-6 py-3 bg-red-500/20 text-red-400 rounded-xl font-semibold border border-red-500/30 hover:bg-red-500/30 transition-all duration-300',
  },

  // Input Variants
  input: {
    base: 'w-full px-4 py-3 bg-[#1F2937]/50 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder-[#9CA3AF] focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all font-light',
    withIcon: 'w-full pl-12 pr-4 py-3 bg-[#1F2937]/50 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder-[#9CA3AF] focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all font-light',
  },

  // Badge Variants
  badge: {
    success: 'inline-flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 text-emerald-400 rounded-full text-xs font-semibold border border-emerald-500/20',
    warning: 'inline-flex items-center gap-2 px-3 py-1.5 bg-orange-500/10 text-orange-400 rounded-full text-xs font-semibold border border-orange-500/20',
    info: 'inline-flex items-center gap-2 px-3 py-1.5 bg-[#14B8A6]/10 text-[#14B8A6] rounded-full text-xs font-semibold border border-[#14B8A6]/20',
    neutral: 'inline-flex items-center gap-2 px-3 py-1.5 bg-white/10 text-white rounded-full text-xs font-semibold border border-white/20',
  },
};

// Animation Keyframes
export const animations = {
  fadeIn: 'animate-fade-in',
  slideUp: 'animate-slide-up',
  scaleIn: 'animate-scale-in',
  shimmer: 'animate-shimmer',
  pulse: 'animate-pulse-soft',
};
