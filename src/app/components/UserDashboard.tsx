import { useState, useEffect } from 'react';
import { Shield, MapPin, Calendar, Clock, Star, ChevronDown, LogOut, User, Settings, Bell, Navigation, TrendingUp, CreditCard, Activity } from 'lucide-react';
import { EmptyState, SkeletonCard, StatCard, Badge, GradientButton, GlassCard } from './ui/Premium';
import { ScheduleRideModal, ActionTile, PaymentMethodCard } from './ui/ActionComponents';
import { RideSessionCard } from './ui/RideSessionCard';
import { SavedCardsSection } from './ui/SavedCardsSection';
import { useToast } from './ui/Toast';
import { PaymentModal } from './ui/PaymentModal';

interface UserDashboardProps {
  onNavigate: (page: 'landing' | 'auth' | 'user-dashboard' | 'driver-dashboard', type?: 'user' | 'driver') => void;
}

interface LocationSuggestion {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
}

interface UserData {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
}

interface Ride {
  _id: string;
  pickupLocation: string;
  dropoffLocation: string;
  date: string;
  status: string;
  price: number;
  createdAt: string;
}

const API_BASE = 'http://localhost:5000';

export default function UserDashboard({ onNavigate }: UserDashboardProps) {
  const { showToast } = useToast();
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropLocation, setDropLocation] = useState('');

  // User and Rides State
  const [user, setUser] = useState<UserData | null>(null);
  const [rideHistory, setRideHistory] = useState<Ride[]>([]);
  const [loadingUser, setLoadingUser] = useState(true);
  const [loadingRides, setLoadingRides] = useState(true);
  const [ridesError, setRidesError] = useState<string | null>(null);

  

  // Schedule Ride Modal State
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  // Payment State
  const [showPaymentModalState, setShowPaymentModalState] = useState(false);
  const [pendingRideForPayment, setPendingRideForPayment] = useState<Ride | null>(null);

  // Payment Methods State
  const [selectedCardId, setSelectedCardId] = useState<string | null>(null);

  // Location search state
  const [pickup, setPickup] = useState('');
  const [drop, setDrop] = useState('');
  const [pickupCoords, setPickupCoords] = useState<{lat: number, lon: number} | null>(null);
  const [dropCoords, setDropCoords] = useState<{lat: number, lon: number} | null>(null);
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [estimatedCost, setEstimatedCost] = useState('₹0');
  const [estimatedTime, setEstimatedTime] = useState('0 min');
  const [activeInput, setActiveInput] = useState<'pickup' | 'drop'>('pickup');

  // Fetch User Profile on mount
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('authToken');
        if (!token) {
          onNavigate('auth');
          return;
        }

        const res = await fetch(`${API_BASE}/api/users/me`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (!res.ok) {
          if (res.status === 401) {
            localStorage.removeItem('authToken');
            onNavigate('auth');
            return;
          }
          throw new Error('Failed to fetch user');
        }

        const data = await res.json();
        if (data.success && data.user) {
          setUser(data.user);
        }
      } catch (err) {
        console.error('Error fetching user:', err);
      } finally {
        setLoadingUser(false);
      }
    };

    fetchUser();
  }, [onNavigate]);

  // Fetch User Rides
  useEffect(() => {
    const fetchRides = async () => {
      setLoadingRides(true);
      setRidesError(null);
      try {
        const token = localStorage.getItem('authToken');
        if (!token) return;

        const res = await fetch(`${API_BASE}/api/rides/my`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });

        if (!res.ok) throw new Error('Failed to fetch rides');

        const data = await res.json();
        if (data.success && Array.isArray(data.rides)) {
          setRideHistory(data.rides);
        }
      } catch (err) {
        console.error('Error fetching rides:', err);
        setRidesError('Failed to load rides');
      } finally {
        setLoadingRides(false);
      }
    };

    fetchRides();
  }, []);

  const searchLocation = async (query: string) => {
    if (query.length < 3) {
      setSuggestions([]);
      return;
    }
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`
      );
      const data: LocationSuggestion[] = await res.json();
      setSuggestions(data.slice(0, 5));
    } catch (error) {
      console.error('Error fetching suggestions:', error);
      setSuggestions([]);
    }
  };

  const selectSuggestion = (suggestion: LocationSuggestion, type: 'pickup' | 'drop') => {
    if (type === 'pickup') {
      setPickup(suggestion.display_name);
      setPickupCoords({ lat: parseFloat(suggestion.lat), lon: parseFloat(suggestion.lon) });
    } else {
      setDrop(suggestion.display_name);
      setDropCoords({ lat: parseFloat(suggestion.lat), lon: parseFloat(suggestion.lon) });
    }
    setSuggestions([]);
  };

  const calculateRoute = async () => {
    if (!pickupCoords || !dropCoords) return;
    try {
      const res = await fetch(
        `https://router.project-osrm.org/route/v1/driving/${pickupCoords.lon},${pickupCoords.lat};${dropCoords.lon},${dropCoords.lat}?overview=false`
      );
      const data = await res.json();
      if (data.routes && data.routes.length > 0) {
        const route = data.routes[0];
        const distanceKm = route.distance / 1000;
        const durationMin = Math.round(route.duration / 60);
        const fare = 50 + (distanceKm * 12);
        setEstimatedTime(`${durationMin} min`);
        setEstimatedCost(`₹${fare.toFixed(0)}`);
      }
    } catch (error) {
      console.error('Error calculating route:', error);
    }
  };

  const handleBookRide = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pickup && drop) {
      if (pickupCoords && dropCoords) {
        await calculateRoute();
      }
      
      // Create ride
      try {
        const token = localStorage.getItem('authToken');
        const price = parseInt(estimatedCost.replace('₹', '')) || 0;
        
        const res = await fetch(`${API_BASE}/api/rides`, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            pickupLocation: pickup,
            dropoffLocation: drop,
            price
          })
        });

        if (res.ok) {
          const data = await res.json();
          
          // Set pending ride for payment
          if (data.success && data.ride) {
            setPendingRideForPayment(data.ride);
            setShowPaymentModalState(true);
            showToast('Ride created! Complete payment to confirm booking.', 'info');
          }
          
          // Refresh rides
          const ridesRes = await fetch(`${API_BASE}/api/rides/my`, {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          });
          const ridesData = await ridesRes.json();
          if (ridesData.success && Array.isArray(ridesData.rides)) {
            setRideHistory(ridesData.rides);
          }
        } else {
          showToast('Failed to create ride. Please try again.', 'error');
        }
      } catch (err) {
        console.error('Error booking ride:', err);
        showToast('Failed to book ride. Please try again.', 'error');
      }
    }
  };

  const handlePaymentSuccess = async (paymentIntentId: string) => {
    showToast('Payment successful! Your ride is confirmed.', 'success');
    
    // Refresh rides to show updated status
    try {
      const token = localStorage.getItem('authToken');
      const ridesRes = await fetch(`${API_BASE}/api/rides/my`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      const ridesData = await ridesRes.json();
      if (ridesData.success && Array.isArray(ridesData.rides)) {
        setRideHistory(ridesData.rides);
      }
    } catch (err) {
      console.error('Error refreshing rides:', err);
    }

    setPendingRideForPayment(null);
  };

  const handleScheduleRide = async (date: Date, time: string) => {
    try {
      const token = localStorage.getItem('authToken');
      const price = parseInt(estimatedCost.replace('₹', '')) || 0;
      
      const res = await fetch(`${API_BASE}/api/rides/schedule`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          pickupLocation: pickup,
          dropoffLocation: drop,
          price,
          scheduledDate: date.toISOString().split('T')[0],
          scheduledTime: time
        })
      });

      if (res.ok) {
        showToast('Ride scheduled successfully!', 'success');
        setShowScheduleModal(false);
        
        // Refresh rides
        const ridesRes = await fetch(`${API_BASE}/api/rides/my`, {
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          }
        });
        const ridesData = await ridesRes.json();
        if (ridesData.success && Array.isArray(ridesData.rides)) {
          setRideHistory(ridesData.rides);
        }
      } else {
        showToast('Failed to schedule ride. Please try again.', 'error');
      }
    } catch (err) {
      console.error('Error scheduling ride:', err);
      showToast('Failed to schedule ride. Please try again.', 'error');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    onNavigate('landing');
  };

  const userName = user?.name || 'User';
  const userEmail = user?.email || '';
  const firstName = userName.split(' ')[0];

  return (
    <div className="min-h-screen bg-[#0B1220] animate-fade-in">
      <div className="fixed inset-0 bg-gradient-to-b from-[#14B8A6]/5 via-transparent to-transparent pointer-events-none" />

      {/* Top Navbar - Enhanced */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#0B1220]/80 border-b border-white/5 animate-slide-down">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-4">
              <div className="relative animate-scale-in">
                <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-2xl blur opacity-40 animate-glow-pulse" />
                <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center shadow-lg">
                  <Shield className="w-7 h-7 text-[#0B1220]" strokeWidth={2.5} />
                </div>
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">SafeRide</span>
            </div>

            <div className="flex items-center gap-4">
              <button className="relative p-3 text-[#9CA3AF] hover:text-white hover:bg-white/5 rounded-xl transition-all duration-300 hover:scale-110 active:scale-95">
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full animate-pulse-soft" />
              </button>

              {/* Profile Dropdown - Enhanced */}
              <div className="relative">
                <button
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 rounded-xl transition-all duration-300 hover:scale-105 active:scale-95"
                >
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center shadow-lg animate-scale-in">
                    <User className="w-5 h-5 text-[#0B1220]" strokeWidth={2.5} />
                  </div>
                  <div className="hidden md:block text-left">
                    <div className="text-white text-sm font-semibold">{loadingUser ? 'Loading...' : userName}</div>
                    <div className="text-[#9CA3AF] text-xs font-light">Premium Member</div>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-[#9CA3AF] transition-transform duration-300 ${profileMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {profileMenuOpen && (
                  <div 
                    className="absolute right-0 mt-3 w-64 glass-card-strong rounded-2xl overflow-hidden z-50 animate-slide-down"
                    style={{ boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.6)' }}
                  >
                    <div className="p-5 border-b border-white/10">
                      <div className="text-white font-semibold text-base">{userName}</div>
                      <div className="text-[#9CA3AF] text-sm font-light mt-1">{userEmail}</div>
                      <Badge variant="info" size="sm" className="mt-3">Premium Plan</Badge>
                    </div>
                    <div className="py-2">
                      <button className="w-full px-5 py-3 text-left text-[#F9FAFB] hover:bg-white/5 transition-all duration-300 flex items-center gap-3 font-light group">
                        <User className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        My Profile
                      </button>
                      <button className="w-full px-5 py-3 text-left text-[#F9FAFB] hover:bg-white/5 transition-all duration-300 flex items-center gap-3 font-light group">
                        <Settings className="w-4 h-4 group-hover:rotate-90 transition-transform duration-500" />
                        Settings
                      </button>
                      <button className="w-full px-5 py-3 text-left text-[#F9FAFB] hover:bg-white/5 transition-all duration-300 flex items-center gap-3 font-light group">
                        <CreditCard className="w-4 h-4 group-hover:scale-110 transition-transform" />
                        Billing
                      </button>
                    </div>
                    <div className="py-2 border-t border-white/10">
                      <button
                        onClick={handleLogout}
                        className="w-full px-5 py-3 text-left text-[#EF4444] hover:bg-red-500/10 transition-all duration-300 flex items-center gap-3 font-light group"
                      >
                        <LogOut className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Emergency Callout Banner - Enhanced */}
      <div className="bg-gradient-to-r from-red-950/40 via-red-900/30 to-red-950/40 border-b border-red-500/20 backdrop-blur-sm animate-slide-down">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16 py-4">
          <div className="flex items-center justify-center gap-3">
            <div className="w-2 h-2 rounded-full bg-red-500/80 animate-pulse-soft"></div>
            <p className="text-center text-[#F9FAFB] font-light text-sm md:text-base">
              <span className="font-semibold text-red-400">Drunk? Don't Drive.</span> Hire a Professional Driver.
            </p>
            <div className="w-2 h-2 rounded-full bg-red-500/80 animate-pulse-soft hidden md:block"></div>
          </div>
        </div>
      </div>

      {/* Main Content - Enhanced */}
      <div className="relative max-w-[1440px] mx-auto px-8 lg:px-16 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Booking Card */}
          <div className="lg:col-span-2 space-y-8">
            {/* Welcome Section - Enhanced */}
            <div className="space-y-3 animate-slide-up">
              <div className="flex items-center gap-2">
                <span className="text-[#14B8A6] text-sm font-semibold">👋 Welcome back</span>
              </div>
              <h1 className="text-5xl lg:text-6xl font-bold text-white tracking-tight">
                Hey, <span className="gradient-text">{firstName}</span>!
              </h1>
              <p className="text-xl text-[#9CA3AF] font-light">Ready for your next safe ride home?</p>
            </div>

            {/* Main Booking Card - Enhanced */}
            <GlassCard className="animate-slide-up animate-stagger-1 hover" hover>
              <div className="flex items-center gap-4 mb-8">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-2xl blur-md opacity-50 animate-glow-pulse" />
                  <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center shadow-lg">
                    <Navigation className="w-7 h-7 text-[#0B1220]" strokeWidth={2.5} />
                  </div>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white tracking-tight">Hire a Driver</h2>
                  <p className="text-[#9CA3AF] font-light">Get home safely in minutes</p>
                </div>
              </div>

              <form onSubmit={handleBookRide} className="space-y-6">
                {/* Pickup Location Input - Enhanced */}
                <div className="space-y-2 group">
                  <label className="text-[#F9FAFB] text-sm font-medium flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#14B8A6]" />
                    Pickup Location
                  </label>
                  <div className="relative">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#14B8A6] group-focus-within:scale-125 transition-transform duration-300 pointer-events-none">
                      <MapPin className="w-5 h-5" strokeWidth={2.5} />
                    </div>
                    <input
                      type="text"
                      value={pickup}
                      onChange={(e) => {
                        setPickup(e.target.value);
                        setActiveInput('pickup');
                        searchLocation(e.target.value);
                      }}
                      className="w-full pl-14 pr-4 py-4 bg-[#1F2937]/50 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder-[#9CA3AF] focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all duration-300 font-light hover:border-white/20"
                      style={{ boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.3)' }}
                      placeholder="Enter your current location"
                      required
                    />
                  </div>
                  {suggestions.length > 0 && activeInput === 'pickup' && (
                    <div className="glass-card rounded-xl p-2 animate-slide-down">
                      {suggestions.map((s) => (
                        <button
                          key={s.place_id}
                          type="button"
                          onClick={() => selectSuggestion(s, 'pickup')}
                          className="w-full text-left px-4 py-3 text-white hover:bg-white/10 rounded-lg text-sm transition-all duration-300 hover:translate-x-1"
                        >
                          <MapPin className="w-3 h-3 inline mr-2 text-[#14B8A6]" />
                          {s.display_name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Drop-off Location Input - Enhanced */}
                <div className="space-y-2 group">
                  <label className="text-[#F9FAFB] text-sm font-medium flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#10B981]" />
                    Drop-off Location
                  </label>
                  <div className="relative">
                    <div className="absolute left-5 top-1/2 -translate-y-1/2 text-[#10B981] group-focus-within:scale-125 transition-transform duration-300 pointer-events-none">
                      <MapPin className="w-5 h-5" strokeWidth={2.5} />
                    </div>
                    <input
                      type="text"
                      value={drop}
                      onChange={(e) => {
                        setDrop(e.target.value);
                        setActiveInput('drop');
                        searchLocation(e.target.value);
                      }}
                      className="w-full pl-14 pr-4 py-4 bg-[#1F2937]/50 backdrop-blur-sm border border-white/10 rounded-xl text-white placeholder-[#9CA3AF] focus:outline-none focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 transition-all duration-300 font-light hover:border-white/20"
                      style={{ boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.3)' }}
                      placeholder="Where do you want to go?"
                      required
                    />
                  </div>
                  {suggestions.length > 0 && activeInput === 'drop' && (
                    <div className="glass-card rounded-xl p-2 animate-slide-down">
                      {suggestions.map((s) => (
                        <button
                          key={s.place_id}
                          type="button"
                          onClick={() => selectSuggestion(s, 'drop')}
                          className="w-full text-left px-4 py-3 text-white hover:bg-white/10 rounded-lg text-sm transition-all duration-300 hover:translate-x-1"
                        >
                          <MapPin className="w-3 h-3 inline mr-2 text-[#10B981]" />
                          {s.display_name}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                {/* Fare Estimate - Enhanced */}
                {pickupCoords && dropCoords && (
                  <div className="glass-card-strong p-6 animate-scale-in">
                    <div className="grid grid-cols-2 gap-6">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-[#9CA3AF] text-xs mb-1">
                          <Clock className="w-3 h-3" />
                          Estimated Time
                        </div>
                        <div className="text-white font-bold text-lg">{estimatedTime}</div>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-[#9CA3AF] text-xs mb-1">
                          <TrendingUp className="w-3 h-3" />
                          Estimated Fare
                        </div>
                        <div className="text-[#14B8A6] font-black text-2xl">{estimatedCost}</div>
                      </div>
                    </div>
                  </div>
                )}

                <GradientButton 
                  type="submit"
                  size="lg"
                  className="w-full"
                >
                  Hire Driver Now
                </GradientButton>
              </form>
            </GlassCard>

            {/* Driver Sessions History - Enhanced */}
            <div className="animate-slide-up animate-stagger-2">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-white tracking-tight">Driver Sessions</h2>
                  <p className="text-[#9CA3AF] font-light mt-1">Your ride history and sessions</p>
                </div>
                <Badge variant="neutral">{rideHistory.length} total</Badge>
              </div>

              <div className="space-y-4">
                {loadingRides ? (
                  <>
                    {[1, 2, 3].map((idx) => (
                      <SkeletonCard key={idx} />
                    ))}
                  </>
                ) : ridesError ? (
                  <div className="p-12 glass-card rounded-3xl text-center border-red-500/30 animate-fade-in">
                    <Activity className="w-12 h-12 text-red-400 mx-auto mb-4" />
                    <div className="text-red-400 font-semibold mb-2">Failed to Load Rides</div>
                    <div className="text-red-400/70 text-sm font-light">Please try again later</div>
                  </div>
                ) : rideHistory.length === 0 ? (
                  <EmptyState
                    icon={<Calendar className="w-10 h-10 text-[#14B8A6]" strokeWidth={1.5} />}
                    title="No Driver Sessions Yet"
                    description="Your driver session history will appear here once you hire your first professional driver. Book your first ride to get started!"
                  />
                ) : (
                  rideHistory.map((ride, index) => (
                    <RideSessionCard key={ride._id} ride={ride} index={index} />
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Quick Stats - Enhanced */}
          <div className="space-y-6">
            {/* Premium Card - Enhanced */}
            <div 
              className="relative bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-3xl p-8 text-[#0B1220] overflow-hidden animate-slide-up animate-glow-pulse"
              style={{ boxShadow: '0 25px 60px -15px rgba(20, 184, 166, 0.5)' }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl animate-pulse-soft" />
              <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-white/5 rounded-full blur-2xl" />
              
              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="w-9 h-9" strokeWidth={2.5} />
                  <h3 className="text-2xl font-bold">Premium Member</h3>
                </div>
                <p className="mb-6 opacity-90 font-light leading-relaxed">
                  Enjoy exclusive benefits, priority support, and special rewards
                </p>
                <div className="space-y-3 mb-6">
                  <div className="flex items-center gap-2 opacity-90">
                    <div className="w-1.5 h-1.5 rounded-full bg-current" />
                    <span className="text-sm">Priority driver matching</span>
                  </div>
                  <div className="flex items-center gap-2 opacity-90">
                    <div className="w-1.5 h-1.5 rounded-full bg-current" />
                    <span className="text-sm">24/7 premium support</span>
                  </div>
                  <div className="flex items-center gap-2 opacity-90">
                    <div className="w-1.5 h-1.5 rounded-full bg-current" />
                    <span className="text-sm">Flexible cancellation</span>
                  </div>
                </div>
                <div className="text-5xl font-black mb-2">15% Off</div>
                <div className="text-sm opacity-90 font-light">Next 3 driver sessions</div>
              </div>
            </div>

            {/* Stats Cards - Enhanced */}
            <div className="space-y-4">
              <StatCard
                icon={<Calendar className="w-5 h-5" />}
                label="Total Sessions"
                value={rideHistory.length.toString()}
                trend="All time"
                color="primary"
                delay={100}
              />
              
              <StatCard
                icon={<Activity className="w-5 h-5" />}
                label="This Month"
                value={rideHistory.filter(r => new Date(r.createdAt).getMonth() === new Date().getMonth()).length.toString()}
                trend="Current period"
                color="success"
                delay={200}
              />
              
              <StatCard
                icon={<Star className="w-5 h-5" />}
                label="Avg. Rating"
                value="4.9"
                trend="Excellent"
                color="warning"
                delay={300}
              />
            </div>

            {/* Quick Actions Card - Premium Upgrade */}
            <GlassCard className="animate-slide-up animate-stagger-3">
              <h3 className="text-white font-bold text-lg mb-6">Quick Actions</h3>
              <div className="space-y-4">
                <ActionTile
                  icon={<Clock className="w-5 h-5" strokeWidth={2} />}
                  title="Schedule Ride"
                  description="Book for later"
                  onClick={() => setShowScheduleModal(true)}
                  variant="secondary"
                />
                <ActionTile
                  icon={<Star className="w-5 h-5" strokeWidth={2} />}
                  title="Rate Drivers"
                  description="Share feedback"
                  onClick={() => alert('Rating feature coming soon!')}
                  variant="accent"
                />
              </div>
            </GlassCard>

            {/* Saved Cards Section - Premium Uber/Ola Quality */}
            {user && (
              <div className="animate-slide-up animate-stagger-3">
                <SavedCardsSection
                  userId={user._id}
                  onCardSelect={(cardId) => setSelectedCardId(cardId)}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Schedule Ride Modal */}
      <ScheduleRideModal
        isOpen={showScheduleModal}
        onClose={() => setShowScheduleModal(false)}
        onSchedule={handleScheduleRide}
      />

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModalState}
        onClose={() => {
          setShowPaymentModalState(false);
          setPendingRideForPayment(null);
        }}
        amount={pendingRideForPayment?.price || 0}
        rideId={pendingRideForPayment?._id}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
}
