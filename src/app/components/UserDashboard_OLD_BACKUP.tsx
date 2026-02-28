// import { useState } from 'react';
// import { Shield, MapPin, Calendar, Clock, Star, ChevronDown, LogOut, User, Settings, Bell, Search, Navigation, TrendingUp } from 'lucide-react';

// interface UserDashboardProps {
//   onNavigate: (page: 'landing' | 'auth' | 'user-dashboard' | 'driver-dashboard', type?: 'user' | 'driver') => void;
// }

// export default function UserDashboard({ onNavigate }: UserDashboardProps) {
//   const [profileMenuOpen, setProfileMenuOpen] = useState(false);
//   const [pickupLocation, setPickupLocation] = useState('');
//   const [dropLocation, setDropLocation] = useState("");

//   const rideHistory = [
//     {
//       id: 1,
//       date: '2026-02-08',
//       time: '11:45 PM',
//       from: 'The Grand Hotel',
//       to: '742 Evergreen Terrace',
//       driver: 'John Smith',
//       rating: 5,
//       status: 'completed',
//       amount: '₹45.00'
//     },
//     {
//       id: 2,
//       date: '2026-02-01',
//       time: '10:30 PM',
//       from: 'Downtown Restaurant',
//       to: '742 Evergreen Terrace',
//       driver: 'Sarah Johnson',
//       rating: 5,
//       status: 'completed',
//       amount: '₹38.00'
//     },
//     {
//       id: 3,
//       date: '2026-01-28',
//       time: '11:15 PM',
//       from: 'Sky Bar Lounge',
//       to: '742 Evergreen Terrace',
//       driver: 'Michael Chen',
//       rating: 4,
//       status: 'completed',
//       amount: '₹42.00'
//     }
//   ];

//   const handleBookRide = (e: React.FormEvent) => {
//     e.preventDefault();
//     alert('Ride booked successfully! A driver will arrive shortly.');
//   };
//   // Ye new add kiyahai 
//   const [pickup, setPickup] = useState("");
//   const [drop, setDrop] = useState("");

//   const [pickupCoords, setPickupCoords] = useState<{lat: string, lon: string} | null>(null);
//   const [dropCoords, setDropCoords] = useState<{lat: string, lon: string} | null>(null);

//   const [suggestions, setSuggestions] = useState([]);
//   const [estimatedCost, setEstimatedCost] = useState("₹0");
//   const [estimatedTime, setEstimatedTime] = useState("0 min");


//   // ye bhi new hai 2

//   const searchLocation = async (query: string) => {

//   if (query.length < 3) return;

//   const res = await fetch(
//     `https://nominatim.openstreetmap.org/search?format=json&q=${query}`
//   );

//   const data = await res.json();
//   setSuggestions(data);
// };

//   return (
//     <div className="min-h-screen bg-[#0B1220]">
//       {/* Subtle gradient overlay */}
//       <div className="fixed inset-0 bg-gradient-to-b from-[#14B8A6]/5 via-transparent to-transparent pointer-events-none" />

//       {/* Top Navbar */}
//       <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#0B1220]/70 border-b border-white/5">
//         <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
//           <div className="flex items-center justify-between h-24">
//             {/* Logo */}
//             <div className="flex items-center gap-4">
//               <div className="relative">
//                 <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-2xl blur opacity-40" />
//                 <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center shadow-lg">
//                   <Shield className="w-7 h-7 text-[#0B1220]" strokeWidth={2.5} />
//                 </div>
//               </div>
//               <span className="text-2xl font-bold text-white tracking-tight">SafeRide</span>
//             </div>

//             {/* Right Side */}
//             <div className="flex items-center gap-5">
//               <button className="p-3 text-[#9CA3AF] hover:text-white hover:bg-white/5 rounded-xl transition-all">
//                 <Bell className="w-5 h-5" />
//               </button>

//               {/* Profile Dropdown */}
//               <div className="relative">
//                 <button
//                   onClick={() => setProfileMenuOpen(!profileMenuOpen)}
//                   className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 rounded-xl transition-all"
//                 >
//                   <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center shadow-lg">
//                     <User className="w-6 h-6 text-[#0B1220]" strokeWidth={2.5} />
//                   </div>
//                   <div className="hidden md:block text-left">
//                     <div className="text-white text-sm font-semibold">Alex Thompson</div>
//                     <div className="text-[#9CA3AF] text-xs font-light">Premium Member</div>
//                   </div>
//                   <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />
//                 </button>

//                 {profileMenuOpen && (
//                   <div 
//                     className="absolute right-0 mt-3 w-60 bg-[#111827] rounded-2xl overflow-hidden"
//                     style={{ boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.6)' }}
//                   >
//                     <div className="p-5 border-b border-white/5">
//                       <div className="text-white font-semibold">Alex Thompson</div>
//                       <div className="text-[#9CA3AF] text-sm font-light">alex@example.com</div>
//                     </div>
//                     <div className="py-2">
//                       <button className="w-full px-5 py-3 text-left text-[#F9FAFB] hover:bg-white/5 transition-colors flex items-center gap-3 font-light">
//                         <User className="w-4 h-4" />
//                         Profile
//                       </button>
//                       <button className="w-full px-5 py-3 text-left text-[#F9FAFB] hover:bg-white/5 transition-colors flex items-center gap-3 font-light">
//                         <Settings className="w-4 h-4" />
//                         Settings
//                       </button>
//                     </div>
//                     <div className="py-2 border-t border-white/5">
//                       <button
//                         onClick={() => onNavigate('landing')}
//                         className="w-full px-5 py-3 text-left text-[#EF4444] hover:bg-white/5 transition-colors flex items-center gap-3 font-light"
//                       >
//                         <LogOut className="w-4 h-4" />
//                         Sign Out
//                       </button>
//                     </div>
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>
//         </div>
//       </nav>

//       {/* Main Content */}
//       <div className="relative max-w-[1440px] mx-auto px-8 lg:px-16 py-16">
//         <div className="grid lg:grid-cols-3 gap-10">
//           {/* Left Column - Booking Card */}
//           <div className="lg:col-span-2 space-y-10">
//             {/* Welcome Section */}
//             <div className="space-y-3">
//               <h1 className="text-5xl font-bold text-white tracking-tight">Welcome back, Alex!</h1>
//               <p className="text-xl text-[#9CA3AF] font-light">Ready for your next safe ride home?</p>
//             </div>

//             {/* Main Booking Card */}
//             <div 
//               className="bg-gradient-to-br from-[#111827] to-[#0B1220] rounded-3xl p-10"
//               style={{ boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.6)' }}
//             >
//               <div className="flex items-center gap-4 mb-10">
//                 <div className="relative">
//                   <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-2xl blur opacity-40" />
//                   <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center shadow-lg">
//                     <Navigation className="w-7 h-7 text-[#0B1220]" strokeWidth={2.5} />
//                   </div>
//                 </div>
//                 <div>
//                   <h2 className="text-3xl font-bold text-white tracking-tight">Book a Driver</h2>
//                   <p className="text-[#9CA3AF] font-light">Get home safely in minutes</p>
//                 </div>
//               </div>

//               <form onSubmit={handleBookRide} className="space-y-8">
//                 <div className="space-y-3">
//                   <label className="text-[#F9FAFB] text-sm font-medium">Pickup Location</label>
//                   <div className="relative group">
//                     <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#14B8A6] group-focus-within:scale-110 transition-transform" strokeWidth={2.5} />
//                     <input
//                       type="text"
//                       value={pickupLocation}
//                       onChange={(e) => setPickupLocation(e.target.value)}
//                       className="w-full pl-14 pr-14 py-5 bg-[#1F2937]/50 backdrop-blur-sm border border-white/10 rounded-2xl text-white placeholder-[#9CA3AF] focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all font-light"
//                       style={{ boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.3)' }}
//                       placeholder="Enter pickup location"
//                       required
//                     />
//                     <button
//                       type="button"
//                       className="absolute right-5 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#14B8A6] transition-colors"
//                     >
//                       <Search className="w-5 h-5" />
//                     </button>
//                   </div>
//                 </div>

//                 <div className="space-y-3">
//                   <label className="text-[#F9FAFB] text-sm font-medium">Drop-off Location</label>
//                   <div className="relative group">
//                     <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF] group-focus-within:text-[#14B8A6] transition-colors" />
                   
//                                <input
//                                   type="text"
//                                   value={drop}
//                                   onChange={(e) => {
//                                     setActiveInput("drop");
//                                     setDrop(e.target.value);
//                                     searchLocation(e.target.value);
//                                   }}
//                                   placeholder="Enter drop-off location"
//                                   className="w-full pl-14 pr-14 py-5 bg-[#1F2937]/50 backdrop-blur-sm border border-white/10 rounded-2xl text-white"
//                                   required
//                                     />

//                     <button
//                       type="button"
//                       className="absolute right-5 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#14B8A6] transition-colors"
//                     >
//                       <Search className="w-5 h-5" />
//                     </button>
//                   </div>
//                 </div>

//                 <div className="grid grid-cols-2 gap-5 pt-6">
//                   <div 
//                     className="p-6 bg-[#1F2937]/30 backdrop-blur-sm rounded-2xl"
//                     style={{ boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.2)' }}
//                   >
//                     <div className="text-[#9CA3AF] text-sm font-light mb-2">Estimated Time</div>
//                     <div className="text-white text-2xl font-bold">8-12 min</div>
//                   </div>
//                   <div 
//                     className="p-6 bg-[#1F2937]/30 backdrop-blur-sm rounded-2xl"
//                     style={{ boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.2)' }}
//                   >
//                     <div className="text-[#9CA3AF] text-sm font-light mb-2">Estimated Cost</div>
//                     <div className="text-white text-2xl font-bold">₹35-45</div>
//                   </div>
//                 </div>

//                 <button
//                   type="submit"
//                   className="w-full py-5 bg-[#14B8A6] hover:bg-[#10B981] text-[#0B1220] rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 mt-8"
//                   style={{ boxShadow: '0 10px 40px -10px rgba(20, 184, 166, 0.5)' }}
//                 >
//                   Request Driver Now
//                 </button>
//               </form>
//             </div>

//             {/* Ride History */}
//             <div 
//               className="bg-gradient-to-br from-[#111827] to-[#0B1220] rounded-3xl p-10"
//               style={{ boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.6)' }}
//             >
//               <div className="flex items-center justify-between mb-8">
//                 <h2 className="text-3xl font-bold text-white tracking-tight">Recent Rides</h2>
//                 <button className="text-[#14B8A6] hover:text-[#10B981] transition-colors text-sm font-medium">
//                   View All
//                 </button>
//               </div>

//               <div className="space-y-5">
//                 {rideHistory.map((ride) => (
//                   <div
//                     key={ride.id}
//                     className="p-8 bg-[#1F2937]/30 backdrop-blur-sm rounded-2xl hover:-translate-y-1 transition-all duration-300"
//                     style={{ boxShadow: '0 4px 20px 0 rgba(0, 0, 0, 0.3)' }}
//                   >
//                     <div className="flex items-start justify-between mb-6">
//                       <div className="flex-1">
//                         <div className="flex items-center gap-3 mb-4">
//                           <div className="px-4 py-1.5 bg-[#14B8A6]/10 backdrop-blur-sm border border-[#14B8A6]/20 rounded-full">
//                             <span className="text-[#14B8A6] text-xs font-medium capitalize">{ride.status}</span>
//                           </div>
//                           <div className="flex gap-1">
//                             {[...Array(ride.rating)].map((_, i) => (
//                               <Star key={i} className="w-4 h-4 fill-[#14B8A6] text-[#14B8A6]" />
//                             ))}
//                           </div>
//                         </div>
//                         <div className="space-y-3">
//                           <div className="flex items-start gap-3">
//                             <div className="w-2.5 h-2.5 rounded-full bg-[#14B8A6] mt-2 shadow-lg shadow-[#14B8A6]/50" />
//                             <div>
//                               <div className="text-white font-medium">{ride.from}</div>
//                               <div className="text-[#9CA3AF] text-sm font-light">Pickup</div>
//                             </div>
//                           </div>
//                           <div className="flex items-start gap-3">
//                             <div className="w-2.5 h-2.5 rounded-full bg-[#9CA3AF] mt-2" />
//                             <div>
//                               <div className="text-white font-medium">{ride.to}</div>
//                               <div className="text-[#9CA3AF] text-sm font-light">Drop-off</div>
//                             </div>
//                           </div>
//                         </div>
//                       </div>
//                       <div className="text-right">
//                         <div className="text-white text-2xl font-bold mb-1">{ride.amount}</div>
//                         <div className="text-[#9CA3AF] text-sm font-light">{ride.date}</div>
//                         <div className="text-[#9CA3AF] text-sm font-light">{ride.time}</div>
//                       </div>
//                     </div>
//                     <div className="pt-5 border-t border-white/5">
//                       <div className="text-[#9CA3AF] text-sm font-light">
//                         Driver: <span className="text-white font-medium">{ride.driver}</span>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Right Column - Quick Stats */}
//           <div className="space-y-8">
//             {/* Premium Card */}
//             <div 
//               className="relative bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-3xl p-8 text-[#0B1220] overflow-hidden"
//               style={{ boxShadow: '0 25px 60px -15px rgba(20, 184, 166, 0.5)' }}
//             >
//               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
//               <div className="relative">
//                 <div className="flex items-center gap-3 mb-6">
//                   <Shield className="w-9 h-9" strokeWidth={2.5} />
//                   <h3 className="text-2xl font-bold">Premium Member</h3>
//                 </div>
//                 <p className="mb-6 opacity-90 font-light leading-relaxed">Enjoy exclusive benefits and priority support</p>
//                 <div className="text-4xl font-bold mb-2">15% Off</div>
//                 <div className="text-sm opacity-90 font-light">Next 3 rides</div>
//               </div>
//             </div>

//             {/* Stats Cards */}
//             <div className="space-y-5">
//               {[
//                 { label: 'Total Rides', value: '24', icon: <Calendar className="w-5 h-5" />, trend: '+3 this month' },
//                 { label: 'This Month', value: '3', icon: <Clock className="w-5 h-5" />, trend: 'On track' },
//                 { label: 'Avg. Rating', value: '4.9', icon: <Star className="w-5 h-5" />, trend: 'Excellent' }
//               ].map((stat, index) => (
//                 <div
//                   key={index}
//                   className="bg-gradient-to-br from-[#111827] to-[#0B1220] rounded-2xl p-8 hover:-translate-y-1 transition-all duration-300"
//                   style={{ boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.5)' }}
//                 >
//                   <div className="flex items-center justify-between mb-3">
//                     <div className="text-[#9CA3AF] font-light">{stat.label}</div>
//                     <div className="text-[#14B8A6]">{stat.icon}</div>
//                   </div>
//                   <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
//                   <div className="text-[#9CA3AF] text-sm font-light">{stat.trend}</div>
//                 </div>
//               ))}
//             </div>

//             {/* Quick Actions */}
//             <div 
//               className="bg-gradient-to-br from-[#111827] to-[#0B1220] rounded-2xl p-8"
//               style={{ boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.5)' }}
//             >
//               <h3 className="text-white font-bold text-lg mb-6">Quick Actions</h3>
//               <div className="space-y-3">
//                 <button className="w-full px-5 py-4 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all text-left font-light">
//                   Payment Methods
//                 </button>
//                 <button className="w-full px-5 py-4 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all text-left font-light">
//                   Saved Locations
//                 </button>
//                 <button className="w-full px-5 py-4 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all text-left font-light">
//                   Help & Support
//                 </button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import { useState, useEffect } from 'react';
import { Shield, MapPin, Calendar, Clock, Star, ChevronDown, LogOut, User, Settings, Bell, Search, Navigation, TrendingUp } from 'lucide-react';

interface UserDashboardProps {
  onNavigate: (page: 'landing' | 'auth' | 'user-dashboard' | 'driver-dashboard', type?: 'user' | 'driver') => void;
}

interface LocationSuggestion {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
}

export default function UserDashboard({ onNavigate }: UserDashboardProps) {
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [pickupLocation, setPickupLocation] = useState('');
  const [dropLocation, setDropLocation] = useState("");

  const [rideHistory, setRideHistory] = useState<any[]>([]);
  const [loadingRides, setLoadingRides] = useState<boolean>(true);
  const [ridesError, setRidesError] = useState<string | null>(null);

  // Payment Methods State
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentMethods, setPaymentMethods] = useState([
    { id: 1, brand: 'Visa', number: '4242', expiry: '12/25', last4: '4242', cardType: 'visa' },
    { id: 2, brand: 'Mastercard', number: '5555', expiry: '08/26', last4: '5555', cardType: 'mastercard' },
  ]);
  const [selectedPayment, setSelectedPayment] = useState(1);

  useEffect(() => {
    let mounted = true;
    const loadRides = async () => {
      setLoadingRides(true);
      setRidesError(null);
      try {
        const res = await fetch('http://localhost:5000/api/rides');
        if (!res.ok) throw new Error('Network response was not ok');
        const data = await res.json();
        // expect { success: true, data: [...] }
        const rides = Array.isArray(data?.data) ? data.data : (Array.isArray(data) ? data : []);
        if (mounted) setRideHistory(rides);
      } catch (err) {
        if (mounted) setRidesError('Failed to load rides');
      } finally {
        if (mounted) setLoadingRides(false);
      }
    };

    loadRides();
    return () => { mounted = false; };
  }, []);

  const [pickup, setPickup] = useState("");
  const [drop, setDrop] = useState("");
  const [pickupCoords, setPickupCoords] = useState<{lat: number, lon: number} | null>(null);
  const [dropCoords, setDropCoords] = useState<{lat: number, lon: number} | null>(null);
  const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
  const [estimatedCost, setEstimatedCost] = useState("₹0");
  const [estimatedTime, setEstimatedTime] = useState("0 min");
  const [activeInput, setActiveInput] = useState<'pickup' | 'drop'>('pickup');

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
      setSuggestions(data.slice(0, 5)); // Limit to 5 suggestions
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
        const distanceKm = route.distance / 1000; // Convert to km
        const durationMin = Math.round(route.duration / 60); // Convert to minutes
        const fare = 50 + (distanceKm * 12); // Base ₹50 + ₹12 per km
        setEstimatedTime(`${durationMin} min`);
        setEstimatedCost(`₹${fare.toFixed(0)}`);
      }
    } catch (error) {
      console.error('Error calculating route:', error);
    }
  };

  const handleBookRide = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pickupCoords && dropCoords) {
      await calculateRoute();
    }
    alert('Ride booked successfully! A driver will arrive shortly.');
  };

  return (
    <div className="min-h-screen bg-[#0B1220]">
      {/* Subtle gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#14B8A6]/5 via-transparent to-transparent pointer-events-none" />

      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#0B1220]/70 border-b border-white/5">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="flex items-center justify-between h-24">
            {/* Logo */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-2xl blur opacity-40" />
                <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center shadow-lg">
                  <Shield className="w-7 h-7 text-[#0B1220]" strokeWidth={2.5} />
                </div>
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">SafeRide</span>
            </div>

            {/* Right Side */}
            <div className="flex items-center gap-5">
              <button className="p-3 text-[#9CA3AF] hover:text-white hover:bg-white/5 rounded-xl transition-all">
                <Bell className="w-5 h-5" />
              </button>

              {/* Profile Dropdown */}
              <div className="relative">
                <button
                  onClick={() => setProfileMenuOpen(!profileMenuOpen)}
                  className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 rounded-xl transition-all"
                >
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center shadow-lg">
                    <User className="w-6 h-6 text-[#0B1220]" strokeWidth={2.5} />
                  </div>
                  <div className="hidden md:block text-left">
                    <div className="text-white text-sm font-semibold">Alex Thompson</div>
                    <div className="text-[#9CA3AF] text-xs font-light">Premium Member</div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />
                </button>

                {profileMenuOpen && (
                  <div 
                    className="absolute right-0 mt-3 w-60 bg-[#111827] rounded-2xl overflow-hidden"
                    style={{ boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.6)' }}
                  >
                    <div className="p-5 border-b border-white/5">
                      <div className="text-white font-semibold">Alex Thompson</div>
                      <div className="text-[#9CA3AF] text-sm font-light">alex@example.com</div>
                    </div>
                    <div className="py-2">
                      <button className="w-full px-5 py-3 text-left text-[#F9FAFB] hover:bg-white/5 transition-colors flex items-center gap-3 font-light">
                        <User className="w-4 h-4" />
                        Profile
                      </button>
                      <button className="w-full px-5 py-3 text-left text-[#F9FAFB] hover:bg-white/5 transition-colors flex items-center gap-3 font-light">
                        <Settings className="w-4 h-4" />
                        Settings
                      </button>
                    </div>
                    <div className="py-2 border-t border-white/5">
                      <button
                        onClick={() => onNavigate('landing')}
                        className="w-full px-5 py-3 text-left text-[#EF4444] hover:bg-white/5 transition-colors flex items-center gap-3 font-light"
                      >
                        <LogOut className="w-4 h-4" />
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

      {/* Emergency Callout Banner */}
      <div className="bg-gradient-to-r from-red-950/40 via-red-900/30 to-red-950/40 border-b border-red-500/20 backdrop-blur-sm">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16 py-4">
          <div className="flex items-center justify-center gap-3">
            <div className="w-2 h-2 rounded-full bg-red-500/80 animate-pulse"></div>
            <p className="text-center text-[#F9FAFB] font-light text-sm md:text-base">
              <span className="font-semibold text-red-400">Drunk? Don't Drive.</span> Hire a Professional Driver.
            </p>
            <div className="w-2 h-2 rounded-full bg-red-500/80 animate-pulse hidden md:block"></div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative max-w-[1440px] mx-auto px-8 lg:px-16 py-16">
        <div className="grid lg:grid-cols-3 gap-10">
          {/* Left Column - Booking Card */}
          <div className="lg:col-span-2 space-y-10">
            {/* Welcome Section */}
            <div className="space-y-3">
              <h1 className="text-5xl font-bold text-white tracking-tight">Welcome back, Alex!</h1>
              <p className="text-xl text-[#9CA3AF] font-light">Ready to hire a professional driver?</p>
            </div>

            {/* Main Booking Card */}
            <div 
              className="bg-gradient-to-br from-[#111827] to-[#0B1220] rounded-3xl p-10"
              style={{ boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.6)' }}
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-2xl blur opacity-40" />
                  <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center shadow-lg">
                    <Navigation className="w-7 h-7 text-[#0B1220]" strokeWidth={2.5} />
                  </div>
                </div>
                <div>
                  <h2 className="text-3xl font-bold text-white tracking-tight">Hire a Driver</h2>
                  <p className="text-[#9CA3AF] font-light">Professional drivers available 24/7</p>
                </div>
              </div>

              <form onSubmit={handleBookRide} className="space-y-8">
                <div className="space-y-3">
                  <label className="text-[#F9FAFB] text-sm font-medium">Pickup Location</label>
                  <div className="relative group">
                    <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#14B8A6] group-focus-within:scale-110 transition-transform" strokeWidth={2.5} />
                    <input
                      type="text"
                      value={pickup}
                      onChange={(e) => {
                        setPickup(e.target.value);
                        setActiveInput('pickup');
                        searchLocation(e.target.value);
                      }}
                      className="w-full pl-14 pr-14 py-5 bg-[#1F2937]/50 backdrop-blur-sm border border-white/10 rounded-2xl text-white placeholder-[#9CA3AF] focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all font-light"
                      style={{ boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.3)' }}
                      placeholder="Enter pickup location"
                      required
                    />
                    <button
                      type="button"
                      className="absolute right-5 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#14B8A6] transition-colors"
                    >
                      <Search className="w-5 h-5" />
                    </button>
                  </div>
                  {activeInput === 'pickup' && suggestions.length > 0 && (

                    // edited by me 
                    <ul className="absolute z-10 w-full bg-[#1F2937] border border-white/10 rounded-2xl mt-1 max-h-40 overflow-y-auto">
                      {suggestions.map((suggestion) => {
                        const [primary, ...rest] = suggestion.display_name.split(',');
                        const secondary = rest.join(',').trim();
                        return (
                          <li
                            key={suggestion.place_id}
                            onClick={() => selectSuggestion(suggestion, 'pickup')}
                            className="px-4 py-2 hover:bg-white/5 cursor-pointer text-white"
                          >
                            <div className="flex items-start gap-3">
                              <div className="mt-0.5 text-[#9CA3AF]">
                                <MapPin className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-white text-sm font-medium truncate">{primary}</div>
                                {secondary && (
                                  <div className="text-[#9CA3AF] text-xs truncate">{secondary}</div>
                                )}
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                <div className="space-y-3">
                  <label className="text-[#F9FAFB] text-sm font-medium">Drop-off Location</label>
                  <div className="relative group">
                    <MapPin className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF] group-focus-within:text-[#14B8A6] transition-colors" />
                   
                    <input
                      type="text"
                      value={drop}
                      onChange={(e) => {
                        setDrop(e.target.value);
                        setActiveInput('drop');
                        searchLocation(e.target.value);
                      }}
                      placeholder="Enter drop-off location"
                      className="w-full pl-14 pr-14 py-5 bg-[#1F2937]/50 backdrop-blur-sm border border-white/10 rounded-2xl text-white"
                      required
                    />

                    <button
                      type="button"
                      className="absolute right-5 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#14B8A6] transition-colors"
                    >
                      <Search className="w-5 h-5" />
                    </button>
                  </div>
                  {activeInput === 'drop' && suggestions.length > 0 && (
                    <ul className="absolute z-10 w-full bg-[#1F2937] border border-white/10 rounded-2xl mt-1 max-h-40 overflow-y-auto">
                      {suggestions.map((suggestion) => {
                        const [primary, ...rest] = suggestion.display_name.split(',');
                        const secondary = rest.join(',').trim();
                        return (
                          <li
                            key={suggestion.place_id}
                            onClick={() => selectSuggestion(suggestion, 'drop')}
                            className="px-4 py-2 hover:bg-white/5 cursor-pointer text-white"
                          >
                            <div className="flex items-start gap-3">
                              <div className="mt-0.5 text-[#9CA3AF]">
                                <MapPin className="w-4 h-4" />
                              </div>
                              <div className="min-w-0">
                                <div className="text-white text-sm font-medium truncate">{primary}</div>
                                {secondary && (
                                  <div className="text-[#9CA3AF] text-xs truncate">{secondary}</div>
                                )}
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-5 pt-6">
                  <div 
                    className="p-6 bg-[#1F2937]/30 backdrop-blur-sm rounded-2xl"
                    style={{ boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.2)' }}
                  >
                    <div className="text-[#9CA3AF] text-sm font-light mb-2">Estimated Time</div>
                    <div className="text-white text-2xl font-bold">{estimatedTime}</div>
                  </div>
                  <div 
                    className="p-6 bg-[#1F2937]/30 backdrop-blur-sm rounded-2xl"
                    style={{ boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.2)' }}
                  >
                    <div className="text-[#9CA3AF] text-sm font-light mb-2">Estimated Cost</div>
                    <div className="text-white text-2xl font-bold">{estimatedCost}</div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-5 bg-[#14B8A6] hover:bg-[#10B981] text-[#0B1220] rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-[1.02] hover:-translate-y-1 mt-8"
                  style={{ boxShadow: '0 10px 40px -10px rgba(20, 184, 166, 0.5)' }}
                >
                  Hire Driver Now
                </button>
              </form>
            </div>

            {/* Ride History */}
            <div 
              className="bg-gradient-to-br from-[#111827] to-[#0B1220] rounded-3xl p-10"
              style={{ boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.6)' }}
            >
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-3xl font-bold text-white tracking-tight">Driver Sessions</h2>
                <button className="text-[#14B8A6] hover:text-[#10B981] transition-colors text-sm font-medium">
                  View All
                </button>
              </div>

              <div className="space-y-4">
                {loadingRides ? (
                  <>
                    {[1, 2, 3].map((i) => (
                      <div 
                        key={i} 
                        className="p-8 bg-gradient-to-r from-[#1F2937]/60 via-[#111827]/50 to-[#1F2937]/60 backdrop-blur-lg rounded-2xl border border-white/5 overflow-hidden"
                        style={{ 
                          boxShadow: '0 15px 40px -10px rgba(20, 184, 166, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                        }}
                      >
                        <div className="space-y-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1">
                              <div className="h-5 w-24 bg-white/10 rounded-lg mb-4 animate-pulse" />
                              <div className="space-y-4">
                                <div className="flex items-start gap-3">
                                  <div className="h-3 w-3 bg-white/10 rounded-full mt-1 flex-shrink-0 animate-pulse" />
                                  <div className="h-4 w-40 bg-white/10 rounded-lg animate-pulse" />
                                </div>
                                <div className="flex items-start gap-3">
                                  <div className="h-3 w-3 bg-white/10 rounded-full mt-1 flex-shrink-0 animate-pulse" />
                                  <div className="h-4 w-36 bg-white/10 rounded-lg animate-pulse" />
                                </div>
                              </div>
                            </div>
                            <div className="text-right flex-shrink-0">
                              <div className="h-6 w-20 bg-white/10 rounded-lg mb-3 animate-pulse" />
                              <div className="h-3 w-24 bg-white/10 rounded-lg mb-1 animate-pulse" />
                              <div className="h-3 w-20 bg-white/10 rounded-lg animate-pulse" />
                            </div>
                          </div>
                          <div className="pt-5 border-t border-white/5">
                            <div className="h-3 w-32 bg-white/10 rounded-lg animate-pulse" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </>
                ) : ridesError ? (
                  <div className="p-12 bg-gradient-to-br from-red-950/30 via-[#1F2937]/40 to-red-950/20 backdrop-blur-lg rounded-3xl border border-red-500/30 text-center" style={{ boxShadow: '0 15px 40px -10px rgba(239, 68, 68, 0.15)' }}>
                    <div className="text-red-400 font-semibold mb-2">Failed to Load Rides</div>
                    <div className="text-red-400/70 text-sm font-light">Please try again later</div>
                  </div>
                ) : rideHistory.length === 0 ? (
                  <div className="p-16 bg-gradient-to-br from-[#1F2937]/40 via-[#111827]/30 to-[#1F2937]/40 backdrop-blur-lg rounded-3xl border border-white/5 text-center" style={{ boxShadow: '0 15px 40px -10px rgba(20, 184, 166, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.05)' }}>
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#14B8A6]/10 to-[#10B981]/5 mb-6">
                      <Calendar className="w-8 h-8 text-[#14B8A6]" strokeWidth={1.5} />
                    </div>
                    <h3 className="text-white font-bold text-xl mb-3">No Driver Sessions Yet</h3>
                    <p className="text-[#C0CCCF] font-light max-w-xs mx-auto mb-8">Your driver session history will appear here once you hire your first professional driver.</p>
                    <button className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-[#0B1220] rounded-xl font-semibold hover:shadow-lg hover:shadow-[#14B8A6]/50 hover:scale-105 transition-all duration-300">
                      Hire Your First Driver
                    </button>
                  </div>
                ) : (
                  rideHistory.map((ride, idx) => (
                    <div
                      key={ride.id}
                      className="group relative p-10 bg-gradient-to-br from-[#1F2937]/80 via-[#111827]/60 to-[#0B1220]/40 backdrop-blur-lg rounded-2xl border border-white/5 hover:border-[#14B8A6]/40 hover:shadow-xl transition-all duration-300 overflow-hidden hover:-translate-y-2"
                      style={{ 
                        boxShadow: '0 15px 40px -10px rgba(20, 184, 166, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                      }}
                    >
                      {/* Hover Glow Background */}
                      <div className="absolute inset-0 bg-gradient-to-r from-[#14B8A6]/0 via-[#14B8A6]/5 to-[#14B8A6]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                      
                      {/* Status Indicator Bar */}
                      <div className="absolute left-0 top-0 bottom-0 w-1.5 rounded-r-lg group-hover:w-2 transition-all duration-300" style={{
                        backgroundColor: ride.status === 'completed' ? '#10B981' : ride.status === 'ongoing' ? '#F97316' : '#EF4444'
                      }} />
                      
                      <div className="relative flex flex-col md:flex-row md:items-start md:justify-between gap-6">
                        {/* Left Side - Location & Details */}
                        <div className="flex-1 pl-4">
                          {/* Status Badge & Rating */}
                          <div className="flex items-center gap-3 mb-6">
                            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-white/10 to-white/5 backdrop-blur-sm border border-white/10 group-hover:border-[#14B8A6]/30 rounded-full transition-all duration-300">
                              <div 
                                className="w-2 h-2 rounded-full"
                                style={{
                                  backgroundColor: ride.status === 'completed' ? '#10B981' : ride.status === 'ongoing' ? '#F97316' : '#EF4444'
                                }}
                              />
                              <span className="text-xs font-bold capitalize" style={{
                                color: ride.status === 'completed' ? '#10B981' : ride.status === 'ongoing' ? '#F97316' : '#EF4444'
                              }}>{ride.status}</span>
                            </div>
                            {ride.rating && (
                              <div className="flex items-center gap-1.5 px-3 py-1.5 bg-white/5 rounded-full">
                                {[...Array(ride.rating)].map((_, i) => (
                                  <Star key={i} className="w-3.5 h-3.5 fill-[#14B8A6] text-[#14B8A6]" />
                                ))}
                              </div>
                            )}
                          </div>
                          
                          {/* Location Details */}
                          <div className="space-y-3">
                            <div className="flex items-start gap-4">
                              <div className="flex flex-col items-center gap-2 flex-shrink-0 pt-1">
                                <div className="w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#10B981] shadow-lg shadow-[#14B8A6]/50" />
                                <div className="h-8 w-0.5 bg-gradient-to-b from-[#14B8A6]/50 to-[#9CA3AF]/30" />
                                <div className="w-2 h-2 rounded-full bg-[#9CA3AF]" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-white font-semibold text-base group-hover:text-[#14B8A6] transition-colors duration-300">{ride.from || ride.pickup || 'Pickup Location'}</div>
                                <div className="text-[#9CA3AF] text-xs font-light mt-1">Pick-up location</div>
                              </div>
                            </div>
                            
                            <div className="flex items-start gap-4">
                              <div className="flex flex-col items-center gap-2 flex-shrink-0 pt-1">
                                <div className="w-2.5 h-2.5 rounded-full bg-[#9CA3AF]" />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="text-white font-semibold text-base group-hover:text-[#14B8A6] transition-colors duration-300">{ride.to || ride.drop || 'Drop-off Location'}</div>
                                <div className="text-[#9CA3AF] text-xs font-light mt-1">Drop-off location</div>
                              </div>
                            </div>
                          </div>
                          
                          {/* Driver Info */}
                          <div className="mt-6 pt-6 border-t border-white/5 group-hover:border-[#14B8A6]/20 transition-colors duration-300">
                            <div className="text-[#C0CCCF] text-xs font-light">
                              Professional Driver: <span className="text-white font-semibold ml-1">{ride.driver}</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Right Side - Amount, Date & Time */}
                        <div className="md:text-right flex flex-row md:flex-col justify-between items-end md:items-end gap-4 md:gap-2 flex-shrink-0">
                          <div>
                            <div className="text-white text-3xl font-black bg-clip-text bg-gradient-to-r from-[#14B8A6] to-[#10B981] group-hover:from-white group-hover:via-[#14B8A6] group-hover:to-white transition-all duration-300" style={{ WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                              {ride.amount || ride.fare || '₹0'}
                            </div>
                            <div className="text-[#C0CCCF] text-xs font-light mt-2">Amount paid</div>
                          </div>
                          
                          <div className="flex flex-col items-end gap-1">
                            <div className="text-[#C0CCCF] text-sm font-light">{ride.date || new Date().toISOString().split('T')[0]}</div>
                            <div className="text-[#9CA3AF] text-xs font-light">{ride.time || '00:00'}</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Quick Stats */}
          <div className="space-y-8">
            {/* Premium Card */}
            <div 
              className="relative bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-3xl p-8 text-[#0B1220] overflow-hidden"
              style={{ boxShadow: '0 25px 60px -15px rgba(20, 184, 166, 0.5)' }}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <Shield className="w-9 h-9" strokeWidth={2.5} />
                  <h3 className="text-2xl font-bold">Premium Member</h3>
                </div>
                <p className="mb-6 opacity-90 font-light leading-relaxed">Enjoy exclusive benefits and priority support</p>
                <div className="text-4xl font-bold mb-2">15% Off</div>
                <div className="text-sm opacity-90 font-light">Next 3 driver sessions</div>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="space-y-5">
              {[
                { label: 'Total Sessions', value: '24', icon: <Calendar className="w-5 h-5" />, trend: '+3 this month' },
                { label: 'This Month', value: '3', icon: <Clock className="w-5 h-5" />, trend: 'On track' },
                { label: 'Avg. Rating', value: '4.9', icon: <Star className="w-5 h-5" />, trend: 'Excellent' }
              ].map((stat, index) => (
                <div
                  key={index}
                  className="bg-gradient-to-br from-[#111827] to-[#0B1220] rounded-2xl p-8 hover:-translate-y-1 transition-all duration-300"
                  style={{ boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.5)' }}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="text-[#9CA3AF] font-light">{stat.label}</div>
                    <div className="text-[#14B8A6]">{stat.icon}</div>
                  </div>
                  <div className="text-4xl font-bold text-white mb-2">{stat.value}</div>
                  <div className="text-[#9CA3AF] text-sm font-light">{stat.trend}</div>
                </div>
              ))}
            </div>

            {/* Payment Methods */}
            <div 
              className="bg-gradient-to-br from-[#111827] to-[#0B1220] rounded-2xl p-8 overflow-hidden"
              style={{ boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.5)' }}
            >
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-white font-bold text-lg">Payment Methods</h3>
                <button 
                  onClick={() => setShowPaymentModal(true)}
                  className="px-4 py-2 bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-[#0B1220] rounded-lg font-semibold text-sm hover:shadow-lg hover:shadow-[#14B8A6]/50 hover:scale-105 active:scale-95 transition-all duration-200"
                >
                  + Add Card
                </button>
              </div>

              <div className="space-y-4">
                {paymentMethods.map((card) => (
                  <div
                    key={card.id}
                    onClick={() => setSelectedPayment(card.id)}
                    className="group relative p-6 bg-gradient-to-br from-[#1F2937]/60 via-[#111827]/40 to-[#1F2937]/60 backdrop-blur-lg rounded-2xl border-2 cursor-pointer transition-all duration-300 overflow-hidden"
                    style={{
                      borderColor: selectedPayment === card.id ? '#14B8A6' : 'rgba(255, 255, 255, 0.1)',
                      boxShadow: selectedPayment === card.id 
                        ? '0 15px 40px -10px rgba(20, 184, 166, 0.3), inset 0 1px 0 rgba(255, 255, 255, 0.1)'
                        : '0 10px 25px -10px rgba(20, 184, 166, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.08)'
                    }}
                  >
                    {/* Hover Glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[#14B8A6]/0 via-[#14B8A6]/10 to-[#14B8A6]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                    
                    {/* Premium Card Design */}
                    <div className="relative flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-4">
                          {/* Card Brand Icon */}
                          <div className="flex-shrink-0">
                            {card.cardType === 'visa' && (
                              <div className="w-14 h-10 bg-gradient-to-br from-[#1434CB] to-[#1434CB] rounded-lg flex items-center justify-center text-white font-black text-sm">
                                VISA
                              </div>
                            )}
                            {card.cardType === 'mastercard' && (
                              <div className="w-14 h-10 bg-gradient-to-br from-[#EB001B] to-[#F79E1B] rounded-lg flex items-center justify-center">
                                <div className="flex">
                                  <div className="w-3.5 h-3.5 rounded-full bg-[#EB001B]" />
                                  <div className="w-3.5 h-3.5 rounded-full bg-[#F79E1B] -ml-1" />
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Card Details */}
                          <div>
                            <div className="text-[#C0CCCF] text-xs font-light uppercase tracking-wider mb-1">{card.brand} Card</div>
                            <div className="text-white font-semibold text-lg group-hover:text-[#14B8A6] transition-colors duration-300">
                              •••• •••• •••• {card.last4}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Expiry & Selection */}
                      <div className="text-right flex flex-col items-end gap-3">
                        <div className="text-[#9CA3AF] text-xs font-light">
                          Expires <span className="text-white font-semibold">{card.expiry}</span>
                        </div>
                        <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                          selectedPayment === card.id 
                            ? 'border-[#14B8A6] bg-gradient-to-br from-[#14B8A6] to-[#10B981]' 
                            : 'border-white/30 group-hover:border-[#14B8A6]/50'
                        }`}>
                          {selectedPayment === card.id && (
                            <div className="w-2 h-2 bg-[#0B1220] rounded-full" />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Card Actions */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#14B8A6]/20 to-transparent rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -pointer-events-none" />
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions - Saved Locations & Support */}
            <div className="grid grid-cols-2 gap-4">
              <button className="p-6 bg-gradient-to-br from-[#111827] to-[#0B1220] rounded-2xl hover:from-[#1F2937] hover:to-[#111827] transition-all duration-300 border border-white/5 hover:border-[#14B8A6]/20 group" style={{ boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.5)' }}>
                <div className="text-[#C0CCCF] text-sm font-light mb-2 group-hover:text-white transition-colors">Saved Locations</div>
                <div className="text-white font-semibold">3 Places</div>
              </button>
              <button className="p-6 bg-gradient-to-br from-[#111827] to-[#0B1220] rounded-2xl hover:from-[#1F2937] hover:to-[#111827] transition-all duration-300 border border-white/5 hover:border-[#14B8A6]/20 group" style={{ boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.5)' }}>
                <div className="text-[#C0CCCF] text-sm font-light mb-2 group-hover:text-white transition-colors">Help & Support</div>
                <div className="text-white font-semibold">24/7 Available</div>
              </button>
            </div>

            {/* Add Payment Method Modal */}
            {showPaymentModal && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ animation: 'fadeIn 0.3s ease-out' }}>
                {/* Backdrop */}
                <div 
                  className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                  onClick={() => setShowPaymentModal(false)}
                  style={{ animation: 'fadeIn 0.3s ease-out' }}
                />

                {/* Modal */}
                <div 
                  className="relative w-full max-w-md bg-gradient-to-br from-[#111827] to-[#0B1220] rounded-3xl p-8 border border-white/10 shadow-2xl"
                  style={{ 
                    animation: 'slideUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
                    boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.8), 0 0 60px -15px rgba(20, 184, 166, 0.2)'
                  }}
                >
                  {/* Close Button */}
                  <button
                    onClick={() => setShowPaymentModal(false)}
                    className="absolute top-6 right-6 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-all duration-300"
                  >
                    ✕
                  </button>

                  {/* Modal Header */}
                  <h2 className="text-2xl font-bold text-white mb-2 tracking-tight">Add Payment Method</h2>
                  <p className="text-[#C0CCCF] text-sm font-light mb-8">Enter your card details securely</p>

                  {/* Form */}
                  <form className="space-y-6">
                    {/* Card Number */}
                    <div>
                      <label className="block text-[#C0CCCF] text-sm font-light mb-3">Card Number</label>
                      <div className="relative">
                        <input
                          type="text"
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 focus:border-[#14B8A6] rounded-xl text-white placeholder-white/30 transition-all duration-300 font-mono text-sm"
                        />
                        <div className="absolute right-4 top-3.5 text-[#14B8A6]">💳</div>
                      </div>
                    </div>

                    {/* Cardholder Name */}
                    <div>
                      <label className="block text-[#C0CCCF] text-sm font-light mb-3">Cardholder Name</label>
                      <input
                        type="text"
                        placeholder="John Doe"
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 focus:border-[#14B8A6] rounded-xl text-white placeholder-white/30 transition-all duration-300"
                      />
                    </div>

                    {/* Expiry & CVV */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[#C0CCCF] text-sm font-light mb-3">Expiry Date</label>
                        <input
                          type="text"
                          placeholder="MM/YY"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 focus:border-[#14B8A6] rounded-xl text-white placeholder-white/30 transition-all duration-300 font-mono text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-[#C0CCCF] text-sm font-light mb-3">CVV</label>
                        <input
                          type="text"
                          placeholder="123"
                          className="w-full px-4 py-3 bg-white/5 border border-white/10 focus:border-[#14B8A6] rounded-xl text-white placeholder-white/30 transition-all duration-300 font-mono text-sm"
                        />
                      </div>
                    </div>

                    {/* Buttons */}
                    <div className="grid grid-cols-2 gap-4 pt-4">
                      <button
                        type="button"
                        onClick={() => setShowPaymentModal(false)}
                        className="px-6 py-3 bg-white/5 hover:bg-white/10 text-white rounded-xl font-semibold transition-all duration-300 border border-white/10"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="px-6 py-3 bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-[#0B1220] rounded-xl font-semibold hover:shadow-lg hover:shadow-[#14B8A6]/50 transition-all duration-300"
                        onClick={(e) => {
                          e.preventDefault();
                          setShowPaymentModal(false);
                        }}
                      >
                        Add Card
                      </button>
                    </div>
                  </form>

                  {/* Security Badge */}
                  <div className="mt-8 pt-6 border-t border-white/10 flex items-center justify-center gap-2">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center text-[#0B1220] text-xs font-bold">
                      ✓
                    </div>
                    <span className="text-[#C0CCCF] text-xs font-light">Secured by industry-standard encryption</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
 