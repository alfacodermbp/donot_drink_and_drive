// Premium Ride Session Card Component
import React from 'react';
import { MapPin, Calendar, Clock, Navigation } from 'lucide-react';

interface RideSessionCardProps {
  ride: {
    _id: string;
    pickupLocation: string;
    dropoffLocation: string;
    status: string;
    price: number;
    createdAt: string;
  };
  index: number;
}

export const RideSessionCard: React.FC<RideSessionCardProps> = ({ ride, index }) => {
  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'completed':
        return { bg: '#10B981', text: '#10B981', variant: 'success' as const };
      case 'accepted':
      case 'in-progress':
        return { bg: '#F97316', text: '#F97316', variant: 'warning' as const };
      case 'pending':
        return { bg: '#14B8A6', text: '#14B8A6', variant: 'info' as const };
      default:
        return { bg: '#14B8A6', text: '#14B8A6', variant: 'info' as const };
    }
  };

  const statusColor = getStatusColor(ride.status);

  return (
    <div
      className="group relative glass-card hover rounded-2xl overflow-hidden animate-slide-up"
      style={{ 
        animationDelay: `${index * 80}ms`,
        boxShadow: '0 8px 32px rgba(0, 0, 0, 0.3)'
      }}
    >
      {/* Premium Gradient Overlay on Hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#14B8A6]/0 via-[#14B8A6]/10 to-[#14B8A6]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      {/* Glowing Status Bar */}
      <div 
        className="absolute left-0 top-0 bottom-0 w-1 group-hover:w-1.5 transition-all duration-300 shadow-lg"
        style={{
          backgroundColor: statusColor.bg,
          boxShadow: `0 0 12px ${statusColor.bg}80`
        }}
      />
      
      <div className="relative p-6 md:p-8">
        {/* Header: Status Badge + Fare */}
        <div className="flex items-start justify-between mb-6">
          {/* Animated Status Badge */}
          <div className="flex items-center gap-2">
            <div 
              className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border transition-all duration-300 group-hover:scale-105`}
              style={{
                backgroundColor: `${statusColor.bg}15`,
                borderColor: `${statusColor.bg}40`,
                color: statusColor.text
              }}
            >
              {ride.status !== 'completed' && (
                <span className="w-2 h-2 rounded-full animate-pulse-soft" style={{ backgroundColor: statusColor.bg }} />
              )}
              <span className="text-xs font-bold capitalize">{ride.status}</span>
            </div>
          </div>

          {/* Large Fare Display */}
          <div className="text-right">
            <div className="text-white text-4xl font-black group-hover:text-[#14B8A6] transition-colors duration-300 leading-none">
              ₹{ride.price || 0}
            </div>
            <div className="text-[#9CA3AF] text-xs font-light mt-1">Total Fare</div>
          </div>
        </div>

        {/* Live Route Timeline */}
        <div className="space-y-4 mb-6">
          {/* Pickup */}
          <div className="flex items-start gap-4 group/route">
            <div className="flex flex-col items-center flex-shrink-0 pt-1">
              {/* Glowing Start Node */}
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-full blur opacity-60 animate-pulse-soft" />
                <div className="relative w-4 h-4 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#10B981] shadow-lg group-hover/route:scale-125 transition-transform duration-300" />
              </div>
              {/* Animated Route Line */}
              <div className="h-12 w-[2px] bg-gradient-to-b from-[#14B8A6] via-[#14B8A6]/50 to-[#9CA3AF]/30 relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-transparent animate-shimmer" />
              </div>
              {/* End Node */}
              <div className="w-3 h-3 rounded-full bg-[#9CA3AF] group-hover/route:scale-125 transition-transform duration-300" />
            </div>

            <div className="flex-1 min-w-0">
              {/* Pickup Location */}
              <div className="mb-4">
                <div className="flex items-center gap-2 mb-1">
                  <MapPin className="w-3.5 h-3.5 text-[#14B8A6]" strokeWidth={2.5} />
                  <span className="text-[#9CA3AF] text-xs font-medium">Pick-up</span>
                </div>
                <div className="text-white font-semibold text-base group-hover:text-[#14B8A6] transition-colors duration-300 truncate">
                  {ride.pickupLocation}
                </div>
              </div>

              {/* Dropoff Location */}
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Navigation className="w-3.5 h-3.5 text-[#9CA3AF]" strokeWidth={2.5} />
                  <span className="text-[#9CA3AF] text-xs font-medium">Drop-off</span>
                </div>
                <div className="text-white font-semibold text-base group-hover:text-[#14B8A6] transition-colors duration-300 truncate">
                  {ride.dropoffLocation}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer: Date & Time */}
        <div className="flex items-center gap-4 pt-4 border-t border-white/5">
          <div className="flex items-center gap-2 text-[#9CA3AF] text-sm font-light">
            <Calendar className="w-3.5 h-3.5" />
            <span>{new Date(ride.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <div className="flex items-center gap-2 text-[#9CA3AF] text-sm font-light">
            <Clock className="w-3.5 h-3.5" />
            <span>{new Date(ride.createdAt).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
