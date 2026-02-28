import React, { createContext, useContext, useState, useCallback } from 'react';
import { CheckCircle, XCircle, AlertCircle, X } from 'lucide-react';

interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

interface ToastContextType {
  showToast: (message: string, type: 'success' | 'error' | 'info') => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error('useToast must be used within ToastProvider');
  }
  return context;
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((message: string, type: 'success' | 'error' | 'info' = 'info') => {
    const id = Date.now().toString();
    const newToast: Toast = { id, message, type };
    
    setToasts(prev => [...prev, newToast]);

    // Auto remove after 5 seconds
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  }, []);

  const removeToast = (id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      
      {/* Toast Container */}
      <div className="fixed top-4 right-4 z-[10000] space-y-3 pointer-events-none">
        {toasts.map((toast, index) => (
          <ToastItem 
            key={toast.id} 
            toast={toast} 
            onRemove={removeToast}
            index={index}
          />
        ))}
      </div>
    </ToastContext.Provider>
  );
};

interface ToastItemProps {
  toast: Toast;
  onRemove: (id: string) => void;
  index: number;
}

const ToastItem: React.FC<ToastItemProps> = ({ toast, onRemove, index }) => {
  const getToastStyle = () => {
    switch (toast.type) {
      case 'success':
        return {
          border: '1px solid rgba(16, 185, 129, 0.3)',
          background: 'rgba(16, 185, 129, 0.1)',
          icon: <CheckCircle className="w-5 h-5 text-[#10B981]" strokeWidth={2.5} />,
          iconBg: 'rgba(16, 185, 129, 0.2)'
        };
      case 'error':
        return {
          border: '1px solid rgba(239, 68, 68, 0.3)',
          background: 'rgba(239, 68, 68, 0.1)',
          icon: <XCircle className="w-5 h-5 text-[#EF4444]" strokeWidth={2.5} />,
          iconBg: 'rgba(239, 68, 68, 0.2)'
        };
      case 'info':
        return {
          border: '1px solid rgba(20, 184, 166, 0.3)',
          background: 'rgba(20, 184, 166, 0.1)',
          icon: <AlertCircle className="w-5 h-5 text-[#14B8A6]" strokeWidth={2.5} />,
          iconBg: 'rgba(20, 184, 166, 0.2)'
        };
    }
  };

  const style = getToastStyle();

  return (
    <div
      className="pointer-events-auto w-96 rounded-2xl p-4 backdrop-blur-xl shadow-2xl animate-slide-in-right"
      style={{
        border: style.border,
        background: style.background,
        animationDelay: `${index * 100}ms`
      }}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div 
          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
          style={{ background: style.iconBg }}
        >
          {style.icon}
        </div>

        {/* Message */}
        <div className="flex-1 min-w-0">
          <p className="text-white font-medium text-sm leading-relaxed">
            {toast.message}
          </p>
        </div>

        {/* Close Button */}
        <button
          onClick={() => onRemove(toast.id)}
          className="text-[#9CA3AF] hover:text-white transition-colors flex-shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Progress Bar */}
      <div className="mt-3 h-1 bg-white/10 rounded-full overflow-hidden">
        <div 
          className="h-full rounded-full animate-progress-bar"
          style={{
            background: toast.type === 'success' ? '#10B981' : 
                       toast.type === 'error' ? '#EF4444' : '#14B8A6'
          }}
        />
      </div>
    </div>
  );
};

// Add these animations to your index.css
const toastStyles = `
@keyframes slide-in-right {
  from {
    opacity: 0;
    transform: translateX(100%);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes progress-bar {
  from {
    width: 100%;
  }
  to {
    width: 0%;
  }
}

.animate-slide-in-right {
  animation: slide-in-right 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}

.animate-progress-bar {
  animation: progress-bar 5s linear forwards;
}
`;
