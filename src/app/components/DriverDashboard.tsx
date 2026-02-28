// import { useState } from 'react';
// import { Shield, DollarSign, Clock, MapPin, User, ChevronDown, LogOut, Settings, Bell, TrendingUp, CheckCircle, X } from 'lucide-react';

// interface DriverDashboardProps {
//   onNavigate: (page: 'landing' | 'auth' | 'user-dashboard' | 'driver-dashboard', type?: 'user' | 'driver') => void;
// }

// import { useState, useEffect } from 'react';
// import { DollarSign, Clock, MapPin } from 'lucide-react';


// const MyComponent = () => {
 
//   const [data, setData] = useState(null);

//   return (
//     <div className="p-4">
//       {/* आपके आइकन्स का इस्तेमाल कुछ इस तरह होगा */}
//       <div className="flex items-center gap-2">
//         <DollarSign size={20} />
//         <span>Price: $100</span>
//       </div>
      
//       <div className="flex items-center gap-2">
//         <Clock size={20} />
//         <span>Time: 10:00 AM</span>
//       </div>

//       <div className="flex items-center gap-2">
//         <MapPin size={20} />
//         <span>Location: New Delhi</span>
//       </div>
//     </div>
//   );
// };

// export default MyComponent;
// import React, { useEffect, useState } from 'react';
// // ... other imports
// const DriverDashboard = () => {
//   const [location, setLocation] = useState(null);
//   const [error, setError] = useState(null);
//   useEffect(() => {
//     if (navigator.geolocation) {
//       navigator.geolocation.getCurrentPosition(
//         (position) => {
//           setLocation({
//             latitude: position.coords.latitude,
//             longitude: position.coords.longitude,
//           });
//         },
//         (error) => {
//           setError(error.message);
//         }
//       );
//     } else {
//       setError("Geolocation is not supported by your browser.");
//     }
//   }, []);
//   // ... rest of the component
// };
// export default function DriverDashboard({ onNavigate }: DriverDashboardProps) {
//   const [profileMenuOpen, setProfileMenuOpen] = useState(false);
//   const [isOnline, setIsOnline] = useState(false);
//   const [showRideRequest, setShowRideRequest] = useState(true);

//   const earnings = {
//     today: 285.50,
//     week: 1247.80,
//     month: 5432.20
//   };

//   const rideRequest = {
//     passenger: 'Sarah Mitchell',
//     rating: 4.8,
//     pickupLocation: 'The Grand Hotel, 5th Avenue',
//     dropLocation: '742 Evergreen Terrace',
//     distance: '8.5 mi',
//     estimatedEarnings: '₹45.00',
//     estimatedTime: '25 min'
//   };

//   const recentRides = [
//     {
//       id: 1,
//       date: '2026-02-08',
//       time: '11:30 PM',
//       passenger: 'John Davis',
//       rating: 5,
//       earnings: '₹42.50',
//       distance: '7.2 mi'
//     },
//     {
//       id: 2,
//       date: '2026-02-08',
//       time: '9:45 PM',
//       passenger: 'Emma Wilson',
//       rating: 5,
//       earnings: '₹38.00',
//       distance: '6.8 mi'
//     },
//     {
//       id: 3,
//       date: '2026-02-07',
//       time: '10:15 PM',
//       passenger: 'Michael Brown',
//       rating: 4,
//       earnings: '₹51.20',
//       distance: '9.5 mi'
//     }
//   ];

//   const handleAcceptRide = () => {
//     setShowRideRequest(false);
//     alert('Ride accepted! Navigate to pickup location.');
//   };

//   const handleRejectRide = () => {
//     setShowRideRequest(false);
//   };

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
//               <span className="px-4 py-1.5 bg-[#14B8A6]/10 border border-[#14B8A6]/20 rounded-full text-[#14B8A6] text-sm font-medium">
//                 Driver
//               </span>
//             </div>

//             {/* Right Side */}
//             <div className="flex items-center gap-5">
//               {/* Online/Offline Toggle */}
//               <div 
//                 className="flex items-center gap-4 px-5 py-3 bg-[#111827] rounded-2xl"
//                 style={{ boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.3)' }}
//               >
//                 <span className="text-[#9CA3AF] text-sm font-light">Status:</span>
//                 <button
//                   onClick={() => setIsOnline(!isOnline)}
//                   className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 ${
//                     isOnline ? 'bg-[#14B8A6]' : 'bg-[#374151]'
//                   }`}
//                   style={isOnline ? { boxShadow: '0 0 20px rgba(20, 184, 166, 0.3)' } : {}}
//                 >
//                   <span
//                     className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform shadow-lg ${
//                       isOnline ? 'translate-x-6' : 'translate-x-1'
//                     }`}
//                   />
//                 </button>
//                 <span className={`text-sm font-semibold ${isOnline ? 'text-[#14B8A6]' : 'text-[#9CA3AF]'}`}>
//                   {isOnline ? 'Online' : 'Offline'}
//                 </span>
//               </div>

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
//                     <div className="text-white text-sm font-semibold">Michael Roberts</div>
//                     <div className="text-[#9CA3AF] text-xs font-light">Professional Driver</div>
//                   </div>
//                   <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />
//                 </button>

//                 {profileMenuOpen && (
//                   <div 
//                     className="absolute right-0 mt-3 w-60 bg-[#111827] rounded-2xl overflow-hidden"
//                     style={{ boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.6)' }}
//                   >
//                     <div className="p-5 border-b border-white/5">
//                       <div className="text-white font-semibold">Michael Roberts</div>
//                       <div className="text-[#9CA3AF] text-sm font-light">michael@example.com</div>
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
//           {/* Left Column - Earnings & Rides */}
//           <div className="lg:col-span-2 space-y-10">
//             {/* Welcome Section */}
//             <div className="space-y-3">
//               <h1 className="text-5xl font-bold text-white tracking-tight">Good evening, Michael!</h1>
//               <p className="text-xl text-[#9CA3AF] font-light">
//                 {isOnline ? "You're online and ready to accept assignments" : "Go online to start accepting assignments"}
//               </p>
//             </div>

//             {/* Earnings Summary Cards */}
//             <div className="grid md:grid-cols-3 gap-6">
//               {[
//                 { label: 'Today', amount: earnings.today, icon: <DollarSign className="w-6 h-6" strokeWidth={2} />, trend: '+12%' },
//                 { label: 'This Week', amount: earnings.week, icon: <TrendingUp className="w-6 h-6" strokeWidth={2} />, trend: '+8%' },
//                 { label: 'This Month', amount: earnings.month, icon: <arSign className="w-6 h-6" strokeWidth={2} />, trend: '+15%' }
//               ].map((item, index) => (
//                 <div
//                   key={index}
//                   className="bg-gradient-to-br from-[#111827] to-[#0B1220] rounded-3xl p-8 hover:-translate-y-1 transition-all duration-300"
//                   style={{ boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.5)' }}
//                 >
//                   <div className="flex items-center justify-between mb-5">
//                     <div className="text-[#9CA3AF] text-sm font-light">{item.label}</div>
//                     <div className="w-11 h-11 rounded-xl bg-[#14B8A6]/10 flex items-center justify-center text-[#14B8A6]">
//                       {item.icon}
//                     </div>
//                   </div>
//                   <div className="text-4xl font-bold text-white mb-2">
//                     ${item.amount.toFixed(2)}
//                   </div>
//                   <div className="flex items-center gap-2 text-sm">
//                     <span className="text-[#14B8A6] font-medium">{item.trend}</span>
//                     <span className="text-[#9CA3AF] font-light">vs last period</span>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Ride Request Notification */}
//             {showRideRequest && isOnline && (
//               <div 
//                 className="relative bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-3xl p-10 overflow-hidden"
//                 style={{ boxShadow: '0 25px 60px -15px rgba(20, 184, 166, 0.5)' }}
//               >
//                 <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
                
//                 <div className="relative">
//                   <div className="flex items-start justify-between mb-8">
//                     <div>
//                       <div className="inline-flex items-center gap-3 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full mb-4">
//                         <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
//                         <span className="text-white text-sm font-semibold tracking-wide">New Assignment</span>
//                       </div>
//                       <h2 className="text-3xl font-bold text-white mb-2">Driver Assignment Available</h2>
//                       <p className="text-white/80 font-light">Accept within 30 seconds</p>
//                     </div>
//                     <div className="text-5xl font-bold text-white">{rideRequest.estimatedEarnings}</div>
//                   </div>

//                   <div 
//                     className="bg-white/15 backdrop-blur-md rounded-2xl p-8 mb-8 space-y-6"
//                     style={{ boxShadow: '0 10px 30px -5px rgba(0, 0, 0, 0.2)' }}
//                   >
//                     <div className="flex items-center gap-4">
//                       <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg">
//                         <User className="w-7 h-7 text-white" strokeWidth={2.5} />
//                       </div>
//                       <div>
//                         <div className="text-white font-semibold text-lg">{rideRequest.passenger}</div>
//                         <div className="text-white/80 text-sm font-light">Rating: {rideRequest.rating} ⭐</div>
//                       </div>
//                     </div>

//                     <div className="space-y-4">
//                       <div className="flex items-start gap-4">
//                         <div className="w-3 h-3 rounded-full bg-white mt-1.5 shadow-lg shadow-white/50" />
//                         <div className="flex-1">
//                           <div className="text-white/80 text-sm font-light mb-1">Pickup</div>
//                           <div className="text-white font-medium">{rideRequest.pickupLocation}</div>
//                         </div>
//                       </div>
//                       <div className="flex items-start gap-4">
//                         <div className="w-3 h-3 rounded-full bg-white/60 mt-1.5" />
//                         <div className="flex-1">
//                           <div className="text-white/80 text-sm font-light mb-1">Drop-off</div>
//                           <div className="text-white font-medium">{rideRequest.dropLocation}</div>
//                         </div>
//                       </div>
//                     </div>

//                     <div className="grid grid-cols-2 gap-5 pt-6 border-t border-white/20">
//                       <div>
//                         <div className="text-white/80 text-sm font-light mb-1">Distance</div>
//                         <div className="text-white font-semibold text-lg">{rideRequest.distance}</div>
//                       </div>
//                       <div>
//                         <div className="text-white/80 text-sm font-light mb-1">Est. Time</div>
//                         <div className="text-white font-semibold text-lg">{rideRequest.estimatedTime}</div>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="flex gap-4">
//                     <button
//                       onClick={handleAcceptRide}
//                       className="flex-1 py-5 bg-white hover:bg-white/90 text-[#14B8A6] rounded-2xl transition-all duration-300 hover:scale-[1.02] font-bold text-lg flex items-center justify-center gap-3 shadow-2xl"
//                     >
//                       <CheckCircle className="w-6 h-6" strokeWidth={2.5} />
//                       Accept Ride
//                     </button>
//                     <button
//                       onClick={handleRejectRide}
//                       className="px-8 py-5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-2xl transition-all backdrop-blur-sm"
//                     >
//                       <X className="w-6 h-6" strokeWidth={2.5} />
//                     </button>
//                   </div>
//                 </div>
//               </div>
//             )}

//             {/* Recent Rides */}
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
//                 {recentRides.map((ride) => (
//                   <div
//                     key={ride.id}
//                     className="p-8 bg-[#1F2937]/30 backdrop-blur-sm rounded-2xl hover:-translate-y-1 transition-all duration-300"
//                     style={{ boxShadow: '0 4px 20px 0 rgba(0, 0, 0, 0.3)' }}
//                   >
//                     <div className="flex items-center justify-between mb-5">
//                       <div className="flex items-center gap-4">
//                         <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#14B8A6]/20 to-[#10B981]/20 flex items-center justify-center shadow-lg">
//                           <User className="w-6 h-6 text-[#14B8A6]" strokeWidth={2.5} />
//                         </div>
//                         <div>
//                           <div className="text-white font-semibold">{ride.passenger}</div>
//                           <div className="text-[#9CA3AF] text-sm font-light">{ride.date} • {ride.time}</div>
//                         </div>
//                       </div>
//                       <div className="text-right">
//                         <div className="text-white text-2xl font-bold">{ride.earnings}</div>
//                         <div className="text-[#9CA3AF] text-sm font-light">{ride.distance}</div>
//                       </div>
//                     </div>
//                     <div className="flex items-center gap-4 pt-5 border-t border-white/5">
//                       <div className="flex items-center gap-1">
//                         {[...Array(5)].map((_, i) => (
//                           <div
//                             key={i}
//                             className={`text-sm ${
//                               i < ride.rating ? 'text-[#14B8A6]' : 'text-[#374151]'
//                             }`}
//                           >
//                             ⭐
//                           </div>
//                         ))}
//                       </div>
//                       <div className="px-4 py-1.5 bg-[#14B8A6]/10 border border-[#14B8A6]/20 rounded-full">
//                         <span className="text-[#14B8A6] text-xs font-medium">Completed</span>
//                       </div>
//                     </div>
//                   </div>
//                 ))}
//               </div>
//             </div>
//           </div>

//           {/* Right Column - Stats & Quick Actions */}
//           <div className="space-y-8">
//             {/* Performance Stats */}
//             <div 
//               className="relative bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-3xl p-8 text-[#0B1220] overflow-hidden"
//               style={{ boxShadow: '0 25px 60px -15px rgba(20, 184, 166, 0.5)' }}
//             >
//               <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-3xl" />
//               <div className="relative">
//                 <div className="flex items-center gap-3 mb-6">
//                   <Shield className="w-9 h-9" strokeWidth={2.5} />
//                   <h3 className="text-2xl font-bold">Top Rated Driver</h3>
//                 </div>
//                 <div className="text-5xl font-bold mb-3">4.9</div>
//                 <div className="opacity-90 mb-6 font-light leading-relaxed">Average rating from 156 rides</div>
//                 <div className="pt-6 border-t border-white/20">
//                   <div className="text-sm opacity-90 font-light">Keep up the excellent service!</div>
//                 </div>
//               </div>
//             </div>

//             {/* Quick Stats */}
//             <div className="space-y-5">
//               {[
//                 { label: 'Assignments Today', value: '8', icon: <Clock className="w-5 h-5" />, info: 'Great pace' },
//                 { label: 'Hours Online', value: '6.5', icon: <Clock className="w-5 h-5" />, info: 'Active' },
//                 { label: 'Acceptance Rate', value: '98%', icon: <CheckCircle className="w-5 h-5" />, info: 'Excellent' }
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
//                   <div className="text-[#9CA3AF] text-sm font-light">{stat.info}</div>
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
//                   View Earnings Report
//                 </button>
//                 <button className="w-full px-5 py-4 bg-white/5 hover:bg-white/10 text-white rounded-xl transition-all text-left font-light">
//                   Vehicle Information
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


import React, { useState, useEffect } from 'react';
import { 
  Shield, DollarSign, Clock, MapPin, User, ChevronDown, 
  LogOut, Settings, Bell, TrendingUp, CheckCircle, X 
} from 'lucide-react';

interface DriverDashboardProps {
  onNavigate: (page: 'landing' | 'auth' | 'user-dashboard' | 'driver-dashboard', type?: 'user' | 'driver') => void;
}

export default function DriverDashboard({ onNavigate }: DriverDashboardProps) {
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const [isOnline, setIsOnline] = useState(false);
  const [showRideRequest, setShowRideRequest] = useState(true);
  const [location, setLocation] = useState<{latitude: number, longitude: number} | null>(null);
  const [geoError, setGeoError] = useState<string | null>(null);

  // Earnings data
  const earnings = {
    today: 285.50,
    week: 1247.80,
    month: 5432.20
  };

  // Ride request data
  const rideRequest = {
    passenger: 'Sarah Mitchell',
    rating: 4.8,
    pickupLocation: 'The Grand Hotel, 5th Avenue',
    dropLocation: '742 Evergreen Terrace',
    distance: '8.5 mi',
    estimatedEarnings: '₹45.00',
    estimatedTime: '25 min'
  };

  const recentRides = [
    { id: 1, date: '2026-02-08', time: '11:30 PM', passenger: 'John Davis', rating: 5, earnings: '₹42.50', distance: '7.2 mi' },
    { id: 2, date: '2026-02-08', time: '9:45 PM', passenger: 'Emma Wilson', rating: 5, earnings: '₹38.00', distance: '6.8 mi' },
    { id: 3, date: '2026-02-07', time: '10:15 PM', passenger: 'Michael Brown', rating: 4, earnings: '₹51.20', distance: '9.5 mi' }
  ];

  // Geolocation Effect
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          setGeoError(error.message);
        }
      );
    } else {
      setGeoError("Geolocation is not supported by your browser.");
    }
  }, []);

  const handleAcceptRide = () => {
    setShowRideRequest(false);
    alert('Ride accepted! Navigate to pickup location.');
  };

  const handleRejectRide = () => {
    setShowRideRequest(false);
  };

  return (
    <div className="min-h-screen bg-[#0B1220]">
      <div className="fixed inset-0 bg-gradient-to-b from-[#14B8A6]/5 via-transparent to-transparent pointer-events-none" />

      {/* Top Navbar */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#0B1220]/70 border-b border-white/5">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="flex items-center justify-between h-24">
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-2xl blur opacity-40" />
                <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center shadow-lg">
                  <Shield className="w-7 h-7 text-[#0B1220]" strokeWidth={2.5} />
                </div>
              </div>
              <span className="text-2xl font-bold text-white tracking-tight">SafeRide</span>
              <span className="px-4 py-1.5 bg-[#14B8A6]/10 border border-[#14B8A6]/20 rounded-full text-[#14B8A6] text-sm font-medium">Driver</span>
            </div>

            <div className="flex items-center gap-5">
              <div className="flex items-center gap-4 px-5 py-3 bg-[#111827] rounded-2xl shadow-lg">
                <span className="text-[#9CA3AF] text-sm font-light">Status:</span>
                <button
                  onClick={() => setIsOnline(!isOnline)}
                  className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 ${isOnline ? 'bg-[#14B8A6]' : 'bg-[#374151]'}`}
                >
                  <span className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${isOnline ? 'translate-x-6' : 'translate-x-1'}`} />
                </button>
                <span className={`text-sm font-semibold ${isOnline ? 'text-[#14B8A6]' : 'text-[#9CA3AF]'}`}>
                  {isOnline ? 'Online' : 'Offline'}
                </span>
              </div>

              <button className="p-3 text-[#9CA3AF] hover:text-white rounded-xl transition-all"><Bell className="w-5 h-5" /></button>

              <div className="relative">
                <button onClick={() => setProfileMenuOpen(!profileMenuOpen)} className="flex items-center gap-3 px-4 py-2.5 hover:bg-white/5 rounded-xl transition-all">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center shadow-lg">
                    <User className="w-6 h-6 text-[#0B1220]" strokeWidth={2.5} />
                  </div>
                  <ChevronDown className="w-4 h-4 text-[#9CA3AF]" />
                </button>

                {profileMenuOpen && (
                  <div className="absolute right-0 mt-3 w-60 bg-[#111827] rounded-2xl overflow-hidden shadow-2xl z-50">
                    <div className="p-5 border-b border-white/5 text-white">
                      <div className="font-semibold">Michael Roberts</div>
                      <div className="text-[#9CA3AF] text-xs font-light">Professional Driver</div>
                    </div>
                    <button onClick={() => onNavigate('landing')} className="w-full px-5 py-3 text-left text-[#EF4444] hover:bg-white/5 flex items-center gap-3"><LogOut className="w-4 h-4" /> Sign Out</button>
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
      <main className="relative max-w-[1440px] mx-auto px-8 lg:px-16 py-16">
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="lg:col-span-2 space-y-10">
            <div className="space-y-3">
              <h1 className="text-5xl font-bold text-white tracking-tight">Good evening, Michael!</h1>
              <p className="text-xl text-[#9CA3AF] font-light">{isOnline ? "You're online and ready to accept assignments" : "Go online to start accepting assignments"}</p>
            </div>

            {/* Earnings Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              {[
                { label: 'Today', amount: earnings.today, icon: <DollarSign />, trend: '+12%' },
                { label: 'This Week', amount: earnings.week, icon: <TrendingUp />, trend: '+8%' },
                { label: 'This Month', amount: earnings.month, icon: <DollarSign />, trend: '+15%' }
              ].map((item, idx) => (
                <div key={idx} className="bg-[#111827] rounded-3xl p-8 shadow-xl">
                  <div className="flex justify-between text-[#9CA3AF] mb-5">
                    <span className="text-sm font-light">{item.label}</span>
                    <div className="text-[#14B8A6]">{item.icon}</div>
                  </div>
                  <div className="text-4xl font-bold text-white mb-2">{item.amount.toLocaleString("en-IN", {
  style: "currency",
  currency: "INR"
})}
</div>
                  <div className="text-sm"><span className="text-[#14B8A6]">{item.trend}</span> <span className="text-[#9CA3AF]">vs last period</span></div>
                </div>
              ))}
            </div>

            {/* Ride Request */}
            {showRideRequest && isOnline && (
              <div className="bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-3xl p-10 shadow-2xl relative">
                <div className="relative z-10">
                   <h2 className="text-3xl font-bold text-white mb-6">New Assignment</h2>
                   <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 mb-6">
                      <div className="flex items-center gap-4 mb-4">
                        <User className="text-white" />
                        <span className="text-white font-bold">{rideRequest.passenger}</span>
                      </div>
                      <div className="text-white/90 space-y-2">
                        <p><MapPin className="inline w-4 h-4 mr-2" /> {rideRequest.pickupLocation}</p>
                        <p><CheckCircle className="inline w-4 h-4 mr-2" /> {rideRequest.dropLocation}</p>
                      </div>
                   </div>
                   <div className="flex gap-4">
                      <button onClick={handleAcceptRide} className="flex-1 py-4 bg-white text-[#14B8A6] rounded-xl font-bold text-lg shadow-lg">Accept Assignment</button>
                      <button onClick={handleRejectRide} className="px-6 py-4 bg-black/20 text-white rounded-xl"><X /></button>
                   </div>
                </div>
              </div>
            )}
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            <div className="bg-[#111827] rounded-3xl p-8 shadow-xl border border-white/5">
              <h3 className="text-white font-bold text-xl mb-4">Quick Stats</h3>
              <div className="space-y-6">
                <div className="flex justify-between items-center">
                  <span className="text-[#9CA3AF]">Acceptance Rate</span>
                  <span className="text-[#14B8A6] font-bold">98%</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-[#9CA3AF]">Rating</span>
                  <span className="text-white font-bold">4.9 ⭐</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}