# 💳 SAVED CARDS - VISUAL COMPONENTS GUIDE

## 🎨 Component Architecture

```
SavedCardsSection
├── Header (Title + Card Count + Add Button)
├── Grid Container (Responsive: 1/2/3 columns)
│   └── CreditCardComponent (Multiple)
│       ├── 3D Tilt Container
│       ├── Glow Effect (when selected)
│       ├── Main Card
│       │   ├── Glassmorphism Overlay
│       │   ├── Decorative Circles (background)
│       │   ├── Top Row (Brand Icon + Default Badge)
│       │   ├── Middle (Masked Number)
│       │   ├── Bottom (Cardholder Name + Expiry)
│       │   └── Checkmark (when selected)
│       └── Action Buttons (hover)
│           ├── Set Default Button
│           └── Remove Button
└── AddCardModal (Portal)
    ├── Backdrop (blur + dark)
    ├── Modal Container
    │   ├── Header (Icon + Title + Close)
    │   ├── Form
    │   │   ├── Cardholder Name Input
    │   │   ├── Stripe CardElement
    │   │   ├── Set as Default Checkbox
    │   │   ├── Error Display
    │   │   └── Submit Button
    │   └── Security Notice
    └── Animations (scale-in + fade-in)
```

---

## 🎯 State Management Flow

```
SavedCardsSection State:
├── cards: SavedCard[] (from API)
├── selectedCardId: string | null
├── isLoading: boolean
├── isAddModalOpen: boolean
└── isProcessing: boolean

User Actions:
1. Component Mounts
   └── fetchCards() → GET /api/payment/cards
       └── Auto-select default card

2. User Clicks "Add Card"
   └── setIsAddModalOpen(true)
       └── AddCardModal opens with Stripe Elements
           └── User enters card details
               └── Submit → createPaymentMethod (Stripe)
                   └── POST /api/payment/add-card
                       └── fetchCards() → Refresh list
                           └── Modal closes

3. User Clicks Card
   └── handleSelect(cardId)
       └── setSelectedCardId(cardId)
           └── onCardSelect callback
               └── Parent can use selected card for payment

4. User Hovers Card → Clicks "Set Default"
   └── handleSetDefault(cardId)
       └── PUT /api/payment/set-default/:cardId
           └── Update local state (no API refetch)
               └── Card shows gold star badge

5. User Hovers Card → Clicks "Remove"
   └── Confirm dialog
       └── handleDelete(cardId)
           └── DELETE /api/payment/remove-card/:cardId
               └── Remove from local state
                   └── Card disappears
```

---

## 🎨 CSS Classes Reference

### Animations (in index.css):
```css
.animate-fade-in       /* 0.5s fade in */
.animate-slide-up      /* 0.6s slide up + fade */
.animate-scale-in      /* 0.4s scale + fade */
.animate-pulse-soft    /* 2s infinite pulse */
.animate-stagger-1     /* 0.1s delay */
.animate-stagger-2     /* 0.2s delay */
.animate-stagger-3     /* 0.3s delay */
```

### Utilities:
```css
.glass-card            /* Glassmorphism preset */
backdrop-blur-sm       /* 4px blur */
backdrop-blur-md       /* 12px blur */
bg-white/5             /* 5% white opacity */
border-white/10        /* 10% white border */
```

---

## 📐 Responsive Breakpoints

```css
/* Mobile First */
grid-cols-1              /* Default: 1 column */

@media (min-width: 768px) {
  md:grid-cols-2         /* Tablet: 2 columns */
}

@media (min-width: 1024px) {
  lg:grid-cols-3         /* Desktop: 3 columns */
}
```

Card dimensions:
- Width: 100% of grid column
- Height: 192px (12rem, 48 * 0.25rem)
- Padding: 24px (6 * 0.25rem)
- Border Radius: 16px (2xl)

---

## 🎭 3D Tilt Effect Mechanics

```typescript
// On Mouse Move:
const x = mouseX - cardCenterX
const y = mouseY - cardCenterY

// Calculate rotation angles:
rotateX = (y - centerY) / 10  // Vertical tilt
rotateY = (centerX - x) / 10  // Horizontal tilt

// Apply transform:
transform: `
  perspective(1000px)      // Depth perspective
  rotateX(${rotateX}deg)   // Tilt on X axis
  rotateY(${rotateY}deg)   // Tilt on Y axis
  scale(1.02)              // Slight zoom on hover
`

// On Mouse Leave:
rotateX = 0
rotateY = 0
scale = 1
transition = 0.3s ease     // Smooth return
```

---

## 🌈 Brand Color System

```typescript
BRAND_COLORS = {
  visa: {
    from: '#1A1F71',  // Deep Blue
    to: '#0D47A1'     // Royal Blue
  },
  mastercard: {
    from: '#EB001B',  // Bright Red
    to: '#F79E1B'     // Orange
  },
  amex: {
    from: '#006FCF',  // Sky Blue
    to: '#00B2E3'     // Cyan
  },
  discover: {
    from: '#FF6000',  // Deep Orange
    to: '#FFA500'     // Light Orange
  },
  default: {
    from: '#14B8A6',  // Teal
    to: '#10B981'     // Emerald
  }
}

// Usage:
background: linear-gradient(135deg, ${from} 0%, ${to} 100%)
```

---

## 🎪 Animation Timing Functions

```typescript
// Smooth & Natural:
cubic-bezier(0.16, 1, 0.3, 1)     // Fade-in, Slide
cubic-bezier(0.34, 1.56, 0.64, 1) // Scale-in (bounce)

// Standard:
ease-in-out  // Pulse, Glow
linear       // Shimmer
```

---

## 🔧 Stripe Elements Styling

```typescript
CARD_ELEMENT_OPTIONS = {
  style: {
    base: {
      color: '#fff',                    // White text
      fontFamily: 'Inter, sans-serif',
      fontSize: '16px',
      fontWeight: '500',
      '::placeholder': {
        color: '#64748B'                // Gray placeholder
      }
    },
    invalid: {
      color: '#EF4444',                 // Red for errors
      iconColor: '#EF4444'
    }
  }
}
```

---

## 📊 Loading States

### Skeleton Loader:
```tsx
{[1, 2, 3].map((i) => (
  <div className="h-48 rounded-2xl bg-white/5 animate-pulse" />
))}
```

### Processing State:
```tsx
{isProcessing ? (
  <>
    <div className="w-5 h-5 border-2 border-white/30 
                    border-t-white rounded-full animate-spin" />
    Processing...
  </>
) : (
  'Add Card'
)}
```

---

## 🎯 Empty State Design

```
┌─────────────────────────────────────┐
│                                     │
│       ┌─────────────────┐          │
│       │                 │          │
│       │   💳 Icon       │          │
│       │   (20x20)       │          │
│       └─────────────────┘          │
│                                     │
│     No Saved Cards Yet             │
│     (text-2xl font-bold)           │
│                                     │
│   Add a payment method to          │
│   make bookings easier             │
│   (text-gray-400)                  │
│                                     │
│   ┌─────────────────────┐         │
│   │  + Add First Card   │         │
│   │  (gradient button)  │         │
│   └─────────────────────┘         │
│                                     │
└─────────────────────────────────────┘
```

---

## 🎨 Visual Hierarchy

### Text Sizes:
- Section Title: `text-xl` (20px) - "Saved Cards"
- Card Count: `text-sm` (14px) - "3 cards on file"
- Card Brand: `text-2xl` (24px) - "VISA"
- Card Number: `text-xl` (20px) - "•••• 4242"
- Cardholder Name: `text-sm` (14px) - "JOHN DOE"
- Button Text: `text-sm` (14px) - "Add Card"

### Font Weights:
- Titles: `font-bold` (700)
- Labels: `font-semibold` (600)
- Body: `font-medium` (500)
- Descriptions: `font-normal` (400)

---

## 🎬 Interaction Feedback

```
User Action               → Visual Feedback
─────────────────────────────────────────────
Hover Card               → 3D tilt + scale(1.02)
Click Card               → Gradient glow + checkmark
Hover Action Button      → bg-white/30 (lighter)
Click Add Card           → Modal scale-in + backdrop blur
Submit Form              → Spinner + disabled state
Success                  → Modal closes + list updates
Error                    → Red error box appears
Delete Card              → Confirm dialog → card fade-out
Set Default              → Star badge moves + glow
Loading Cards            → Skeleton pulse animation
Empty State              → Large icon + CTA button
```

---

## 🚀 Performance Optimizations

1. **Lazy Load Stripe**: Stripe only loads when modal opens
2. **Debounced Hover**: Tilt calculations throttled
3. **CSS Transforms**: GPU-accelerated animations
4. **Local State Updates**: No API refetch for UI-only changes
5. **Conditional Rendering**: Components only render when needed

---

## 🎯 Accessibility

- ✅ Keyboard navigation (Tab, Enter, Esc)
- ✅ ARIA labels on interactive elements
- ✅ Focus visible styles
- ✅ Color contrast ratios > 4.5:1
- ✅ Screen reader friendly
- ✅ Touch targets > 44x44px

---

## 📱 Mobile Optimizations

- Touch-friendly: 44px minimum tap targets
- Tilt effect disabled on mobile (performance)
- Single column layout
- Larger text sizes
- Bottom sheet-style modal on mobile
- Reduced backdrop blur on low-end devices

---

## 🎉 Congratulations!

Your Saved Cards section is now **production-ready** with:
- ✨ World-class animations
- ✨ Professional design system
- ✨ Type-safe TypeScript
- ✨ PCI-compliant security
- ✨ Responsive across all devices
- ✨ Real-time state updates
- ✨ Error handling
- ✨ Loading states
- ✨ Empty states
- ✨ Accessibility features

**Ship it! 🚀**
