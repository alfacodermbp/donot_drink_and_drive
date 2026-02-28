// Premium Action Tiles & Modals for SafeRide
import React, { useState } from 'react';
import { Calendar, Clock, CreditCard, Star, X, ChevronLeft, ChevronRight } from 'lucide-react';

// Schedule Ride Modal Component
interface ScheduleRideModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSchedule: (date: Date, time: string) => void;
}

export const ScheduleRideModal: React.FC<ScheduleRideModalProps> = ({ isOpen, onClose, onSchedule }) => {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedTime, setSelectedTime] = useState({ hour: '09', minute: '00' });
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const getDaysInMonth = (date: Date) => {
    const year = date.getFullYear();
    const month = date.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();
    
    return { daysInMonth, startingDayOfWeek };
  };

  const { daysInMonth, startingDayOfWeek } = getDaysInMonth(currentMonth);

  const handlePrevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const handleNextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const handleDateClick = (day: number) => {
    const newDate = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
    setSelectedDate(newDate);
  };

  const handleSchedule = () => {
    const scheduledDateTime = new Date(selectedDate);
    scheduledDateTime.setHours(parseInt(selectedTime.hour), parseInt(selectedTime.minute));
    onSchedule(scheduledDateTime, `${selectedTime.hour}:${selectedTime.minute}`);
    onClose();
  };

  const isToday = (day: number) => {
    const today = new Date();
    return day === today.getDate() && 
           currentMonth.getMonth() === today.getMonth() && 
           currentMonth.getFullYear() === today.getFullYear();
  };

  const isSelected = (day: number) => {
    return day === selectedDate.getDate() && 
           currentMonth.getMonth() === selectedDate.getMonth() && 
           currentMonth.getFullYear() === selectedDate.getFullYear();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 animate-fade-in">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#0B1220]/80 backdrop-blur-md"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-md glass-card-strong rounded-3xl p-8 animate-scale-in" style={{ boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.7)' }}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center">
              <Clock className="w-5 h-5 text-[#0B1220]" strokeWidth={2.5} />
            </div>
            <h2 className="text-white text-xl font-bold">Schedule Ride</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-white transition-all duration-300 hover:rotate-90"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Calendar */}
        <div className="space-y-6">
          {/* Month Navigation */}
          <div className="flex items-center justify-between">
            <button
              onClick={handlePrevMonth}
              className="w-9 h-9 rounded-lg hover:bg-white/10 flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <div className="text-white font-semibold">
              {currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
            </div>
            <button
              onClick={handleNextMonth}
              className="w-9 h-9 rounded-lg hover:bg-white/10 flex items-center justify-center text-white transition-all duration-300 hover:scale-110"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Day Headers */}
          <div className="grid grid-cols-7 gap-2 mb-2">
            {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((day) => (
              <div key={day} className="text-center text-[#9CA3AF] text-xs font-semibold">
                {day}
              </div>
            ))}
          </div>

          {/* Days */}
          <div className="grid grid-cols-7 gap-2">
            {[...Array(startingDayOfWeek)].map((_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {[...Array(daysInMonth)].map((_, i) => {
              const day = i + 1;
              return (
                <button
                  key={day}
                  onClick={() => handleDateClick(day)}
                  className={`
                    h-10 rounded-lg text-sm font-medium transition-all duration-300 hover:scale-110
                    ${isSelected(day) 
                      ? 'bg-gradient-to-br from-[#14B8A6] to-[#10B981] text-[#0B1220] shadow-lg' 
                      : isToday(day)
                      ? 'bg-white/10 text-white border border-[#14B8A6]/50'
                      : 'text-white hover:bg-white/10'
                    }
                  `}
                >
                  {day}
                </button>
              );
            })}
          </div>

          {/* Time Picker */}
          <div className="space-y-3">
            <label className="text-[#F9FAFB] text-sm font-medium">Select Time</label>
            <div className="flex items-center gap-3">
              <select
                value={selectedTime.hour}
                onChange={(e) => setSelectedTime({ ...selectedTime, hour: e.target.value })}
                className="flex-1 px-4 py-3 bg-[#1F2937]/50 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all"
              >
                {[...Array(24)].map((_, i) => (
                  <option key={i} value={i.toString().padStart(2, '0')}>
                    {i.toString().padStart(2, '0')}
                  </option>
                ))}
              </select>
              <span className="text-white text-xl font-bold">:</span>
              <select
                value={selectedTime.minute}
                onChange={(e) => setSelectedTime({ ...selectedTime, minute: e.target.value })}
                className="flex-1 px-4 py-3 bg-[#1F2937]/50 backdrop-blur-sm border border-white/10 rounded-xl text-white focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all"
              >
                {['00', '15', '30', '45'].map((minute) => (
                  <option key={minute} value={minute}>
                    {minute}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 bg-white/10 backdrop-blur-sm text-white rounded-xl font-semibold border border-white/20 hover:bg-white/20 transition-all duration-300"
            >
              Cancel
            </button>
            <button
              onClick={handleSchedule}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-[#0B1220] rounded-xl font-semibold hover:shadow-xl hover:shadow-[#14B8A6]/50 hover:scale-105 active:scale-95 transition-all duration-300"
            >
              Schedule
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Premium Action Tile Component
interface ActionTileProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  onClick: () => void;
  variant?: 'primary' | 'secondary' | 'accent';
}

export const ActionTile: React.FC<ActionTileProps> = ({ 
  icon, 
  title, 
  description, 
  onClick,
  variant = 'primary'
}) => {
  const gradients = {
    primary: 'from-[#14B8A6] to-[#10B981]',
    secondary: 'from-[#3B82F6] to-[#2563EB]',
    accent: 'from-[#F59E0B] to-[#EF4444]'
  };

  return (
    <button
      onClick={onClick}
      className="group relative w-full p-5 bg-white/5 hover:bg-white/10 rounded-2xl transition-all duration-300 hover:-translate-y-1 overflow-hidden text-left"
      style={{ boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.2)' }}
    >
      {/* Glow Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#14B8A6]/0 via-[#14B8A6]/5 to-[#14B8A6]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
      <div className="relative flex items-start gap-4">
        {/* Icon with Gradient Circle */}
        <div className="relative flex-shrink-0">
          <div className={`absolute inset-0 bg-gradient-to-br ${gradients[variant]} rounded-xl blur opacity-40 group-hover:opacity-60 transition-opacity`} />
          <div className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${gradients[variant]} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
            {icon}
          </div>
        </div>
        
        {/* Content */}
        <div className="flex-1 min-w-0">
          <h4 className="text-white font-semibold text-base mb-1 group-hover:text-[#14B8A6] transition-colors">
            {title}
          </h4>
          <p className="text-[#9CA3AF] text-sm font-light leading-relaxed">
            {description}
          </p>
        </div>

        {/* Arrow Indicator */}
        <div className="flex-shrink-0 text-[#14B8A6] opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300">
          <ChevronRight className="w-5 h-5" />
        </div>
      </div>

      {/* Ripple Effect */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-active:opacity-20 bg-white transition-opacity duration-150 pointer-events-none" />
    </button>
  );
};

// Payment Method Card Component
interface PaymentMethodCardProps {
  brand: string;
  last4: string;
  expiry: string;
  isSelected?: boolean;
  onClick: () => void;
}

export const PaymentMethodCard: React.FC<PaymentMethodCardProps> = ({ 
  brand, 
  last4, 
  expiry,
  isSelected = false,
  onClick 
}) => {
  return (
    <button
      onClick={onClick}
      className={`relative group glass-card w-full p-6 rounded-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden text-left ${isSelected ? 'border-2 border-[#14B8A6]' : 'border border-white/5'}`}
    >
      {/* Shine Animation */}
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 pointer-events-none" />
      
      {/* Premium Border Glow */}
      {isSelected && (
        <div className="absolute inset-0 rounded-2xl transition-opacity duration-300 pointer-events-none" style={{
          boxShadow: '0 0 20px rgba(20, 184, 166, 0.5)',
        }} />
      )}

      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#14B8A6]/20 to-[#10B981]/10 flex items-center justify-center">
              <CreditCard className="w-5 h-5 text-[#14B8A6]" strokeWidth={2.5} />
            </div>
            <div>
              <div className="text-white font-semibold">{brand}</div>
              <div className="text-[#9CA3AF] text-xs font-light">•••• {last4}</div>
            </div>
          </div>
          {isSelected && (
            <span className="px-2.5 py-1 bg-[#14B8A6]/10 text-[#14B8A6] rounded-full text-xs font-semibold border border-[#14B8A6]/20">
              Selected
            </span>
          )}
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-[#9CA3AF] text-xs font-light">Expires {expiry}</span>
        </div>
      </div>
    </button>
  );
};
