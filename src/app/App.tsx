import { useState } from 'react';
import LandingPage from './components/LandingPage';
import AuthPage from './components/AuthPage';
import UserDashboard from './components/UserDashboard';
import DriverDashboard from './components/DriverDashboard';
import { ToastProvider } from './components/ui/Toast';

type Page = 'landing' | 'auth' | 'user-dashboard' | 'driver-dashboard';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');
  const [userType, setUserType] = useState<'user' | 'driver'>('user');
  const [isTransitioning, setIsTransitioning] = useState(false);

  const navigateTo = (page: Page, type?: 'user' | 'driver') => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentPage(page);
      if (type) setUserType(type);
      setIsTransitioning(false);
    }, 300);
  };

  return (
    <ToastProvider>
      <div className="min-h-screen bg-background text-foreground relative overflow-hidden">
        {/* Page Transition Overlay */}
        <div 
          className={`fixed inset-0 bg-[#0B1220] z-[9999] pointer-events-none transition-opacity duration-300 ${
            isTransitioning ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-full blur-xl opacity-50 animate-pulse-soft" />
              <div className="relative w-16 h-16 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center animate-spin">
                <div className="w-12 h-12 rounded-full bg-[#0B1220]" />
              </div>
            </div>
          </div>
        </div>

        {/* Pages with Fade Transition */}
        <div className={`transition-opacity duration-500 ${isTransitioning ? 'opacity-0' : 'opacity-100'}`}>
          {currentPage === 'landing' && <LandingPage onNavigate={navigateTo} />}
          {currentPage === 'auth' && <AuthPage onNavigate={navigateTo} userType={userType} />}
          {currentPage === 'user-dashboard' && <UserDashboard onNavigate={navigateTo} />}
          {currentPage === 'driver-dashboard' && <DriverDashboard onNavigate={navigateTo} />}
        </div>
      </div>
    </ToastProvider>
  );
}
