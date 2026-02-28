import { useState } from 'react';
import { Shield, Mail, Lock, User, Phone, Eye, EyeOff, ArrowLeft } from 'lucide-react';

interface AuthPageProps {
  onNavigate: (page: 'landing' | 'auth' | 'user-dashboard' | 'driver-dashboard', type?: 'user' | 'driver') => void;
  userType: 'user' | 'driver';
}

// Feature flags for enabling/disabling auth methods
const AUTH_METHODS = {
  PHONE_LOGIN_ENABLED: false, // Change to true to enable phone login
};

export default function AuthPage({ onNavigate, userType }: AuthPageProps) {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [hoveredMethod, setHoveredMethod] = useState<'phone' | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/register';
      const payload = isLogin 
        ? { email: formData.email, password: formData.password }
        : { name: formData.name, email: formData.email, password: formData.password };

      console.log('Sending request to:', `http://localhost:5000${endpoint}`);
      console.log('Payload:', payload);

      const response = await fetch(`http://localhost:5000${endpoint}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();
      console.log('Backend response:', data);

      if (!response.ok) {
        throw new Error(data.message || 'Authentication failed');
      }

      if (data.success && data.token) {
        // Save token and user to localStorage
        localStorage.setItem('authToken', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        
        console.log('Token saved:', data.token);
        console.log('User saved:', data.user);

        // Navigate to appropriate dashboard
        if (userType === 'driver') {
          onNavigate('driver-dashboard');
        } else {
          onNavigate('user-dashboard');
        }
      } else {
        throw new Error('No token received from server');
      }
    } catch (err: any) {
      console.error('Authentication error:', err);
      setError(err.message || 'Authentication failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left Side - Branding */}
      <div className="hidden lg:flex flex-col justify-center p-16 xl:p-24 bg-gradient-to-br from-[#0B1220] via-[#0B1220] to-[#111827] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6]/8 via-transparent to-transparent pointer-events-none" />
        <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#14B8A6]/10 to-transparent blur-3xl pointer-events-none" />
        
        <div className="relative z-10 max-w-xl space-y-12">
          <div className="flex items-center gap-4">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-2xl blur opacity-40" />
              <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center shadow-lg">
                <Shield className="w-8 h-8 text-[#0B1220]" strokeWidth={2.5} />
              </div>
            </div>
            <span className="text-3xl font-bold text-white tracking-tight">SafeRide</span>
          </div>

          <div className="space-y-8">
            <h1 className="text-6xl xl:text-7xl font-bold text-white leading-[1.1] tracking-tight">
              {userType === 'driver' ? (
                <>Join Our Team of<br /><span className="text-[#14B8A6]">Professional Drivers</span></>
              ) : (
                <>Your Safety<br /><span className="text-[#14B8A6]">Our Priority</span></>
              )}
            </h1>

            <p className="text-xl text-[#9CA3AF] leading-relaxed font-light">
              {userType === 'driver' 
                ? 'Earn competitive income while helping people get home safely. Flexible hours, great support.'
                : 'Join thousands who trust SafeRide for safe, reliable rides home. Never worry about driving after drinking again.'
              }
            </p>
          </div>

          <div className="space-y-5">
            {[
              userType === 'driver' ? 'Flexible working hours' : 'Verified professional drivers',
              userType === 'driver' ? 'Competitive earnings' : 'Real-time ride tracking',
              userType === 'driver' ? 'Weekly payouts' : '24/7 customer support',
              userType === 'driver' ? 'Full insurance coverage' : 'Secure payment system'
            ].map((feature, index) => (
              <div key={index} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-xl bg-[#14B8A6]/10 flex items-center justify-center flex-shrink-0 shadow-lg">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#14B8A6]" />
                </div>
                <span className="text-lg text-[#F9FAFB] font-light">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex items-center justify-center p-8 lg:p-16 bg-[#0B1220] relative">
        <div className="absolute inset-0 bg-gradient-to-br from-transparent to-[#111827]/50 pointer-events-none" />
        
        <div className="w-full max-w-md relative z-10">
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-2xl blur opacity-40" />
              <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center shadow-lg">
                <Shield className="w-7 h-7 text-[#0B1220]" strokeWidth={2.5} />
              </div>
            </div>
            <span className="text-2xl font-bold text-white tracking-tight">SafeRide</span>
          </div>

          {/* Form Card */}
          <div 
            className="bg-gradient-to-br from-[#111827] to-[#0B1220] rounded-3xl p-10 backdrop-blur-xl"
            style={{ boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.6)' }}
          >
            <div className="mb-10">
              <h2 className="text-4xl font-bold text-white mb-3 tracking-tight">
                {isLogin ? 'Welcome Back' : 'Get Started'}
              </h2>
              <p className="text-[#9CA3AF] font-light text-lg">
                {isLogin 
                  ? `Sign in to your ${userType} account`
                  : `Create your ${userType} account`
                }
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {error && (
                <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-2xl">
                  <p className="text-red-400 text-sm font-light">{error}</p>
                </div>
              )}

              {!isLogin && (
                <div className="space-y-3">
                  <label className="text-[#F9FAFB] text-sm font-medium">Full Name</label>
                  <div className="relative group">
                    <User className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF] group-focus-within:text-[#14B8A6] transition-colors" />
                    <input
                      type="text"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full pl-14 pr-5 py-4 bg-[#1F2937]/50 backdrop-blur-sm border border-white/10 rounded-2xl text-white placeholder-[#9CA3AF] focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all font-light"
                      style={{ boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.3)' }}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <label className="text-[#F9FAFB] text-sm font-medium">Email Address</label>
                <div className="relative group">
                  <Mail className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF] group-focus-within:text-[#14B8A6] transition-colors" />
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full pl-14 pr-5 py-4 bg-[#1F2937]/50 backdrop-blur-sm border border-white/10 rounded-2xl text-white placeholder-[#9CA3AF] focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all font-light"
                    style={{ boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.3)' }}
                    placeholder="Enter your email"
                    required
                  />
                </div>
              </div>

              {!isLogin && (
                <div className="space-y-3">
                  <label className="text-[#F9FAFB] text-sm font-medium">Phone Number</label>
                  <div className="relative group">
                    <Phone className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF] group-focus-within:text-[#14B8A6] transition-colors" />
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full pl-14 pr-5 py-4 bg-[#1F2937]/50 backdrop-blur-sm border border-white/10 rounded-2xl text-white placeholder-[#9CA3AF] focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all font-light"
                      style={{ boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.3)' }}
                      placeholder="Enter your phone number"
                      required
                    />
                  </div>
                </div>
              )}

              <div className="space-y-3">
                <label className="text-[#F9FAFB] text-sm font-medium">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-[#9CA3AF] group-focus-within:text-[#14B8A6] transition-colors" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    className="w-full pl-14 pr-14 py-4 bg-[#1F2937]/50 backdrop-blur-sm border border-white/10 rounded-2xl text-white placeholder-[#9CA3AF] focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all font-light"
                    style={{ boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.3)' }}
                    placeholder="Enter your password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-5 top-1/2 -translate-y-1/2 text-[#9CA3AF] hover:text-[#14B8A6] transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {isLogin && (
                <div className="flex items-center justify-between text-sm">
                  <label className="flex items-center gap-3 text-[#9CA3AF] cursor-pointer font-light">
                    <input type="checkbox" className="w-5 h-5 rounded-lg border-white/10 bg-[#1F2937]/50 text-[#14B8A6] focus:ring-[#14B8A6]/20" />
                    Remember me
                  </label>
                  <a href="#" className="text-[#14B8A6] hover:text-[#10B981] transition-colors font-medium">
                    Forgot password?
                  </a>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 bg-[#14B8A6] hover:bg-[#10B981] text-[#0B1220] rounded-2xl font-semibold text-lg transition-all duration-300 hover:scale-[1.02] hover:-translate-y-0.5 mt-8 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 disabled:hover:translate-y-0"
                style={{ boxShadow: '0 10px 40px -10px rgba(20, 184, 166, 0.5)' }}
              >
                {loading ? 'Please wait...' : (isLogin ? 'Sign In' : 'Create Account')}
              </button>

              {/* Login Method Divider */}
              <div className="flex items-center gap-3 pt-4">
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-sm text-[#9CA3AF] font-light">Or continue with</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              {/* Google Login Button */}
              <button
                type="button"
                className="w-full py-4 border border-white/10 hover:border-white/20 hover:bg-white/5 rounded-2xl font-semibold text-lg text-[#F9FAFB] transition-all duration-300 flex items-center justify-center gap-3"
                style={{ boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.2)' }}
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 11.5V19.5H5C3.9 19.5 3 18.6 3 17.5V11.5H12Z" fill="#34A853"/>
                  <path d="M12 11.5V19.5H19C20.1 19.5 21 18.6 21 17.5V11.5H12Z" fill="#4285F4"/>
                  <path d="M12 6.5C12.5304 6.5 12.9 6.8696 12.9 7.4V11.5H3V7.4C3 6.8696 3.3696 6.5 3.9 6.5H12Z" fill="#FBBC04"/>
                  <path d="M12 6.5H21C21.55 6.5 22 6.95 22 7.5V11.5H12V6.5Z" fill="#EA4335"/>
                </svg>
                Google
              </button>

              {/* Phone Login Button - Disabled with Coming Soon Badge */}
              <div className="relative group">
                <button
                  type="button"
                  disabled={!AUTH_METHODS.PHONE_LOGIN_ENABLED}
                  onMouseEnter={() => !AUTH_METHODS.PHONE_LOGIN_ENABLED && setHoveredMethod('phone')}
                  onMouseLeave={() => setHoveredMethod(null)}
                  className={`w-full py-4 rounded-2xl font-semibold text-lg transition-all duration-300 flex items-center justify-center gap-3 ${
                    AUTH_METHODS.PHONE_LOGIN_ENABLED
                      ? 'border border-white/10 hover:border-white/20 hover:bg-white/5 text-[#F9FAFB]'
                      : 'border border-white/5 bg-white/[0.02] text-[#6B7280] cursor-not-allowed'
                  }`}
                  style={{ boxShadow: '0 4px 14px 0 rgba(0, 0, 0, 0.2)' }}
                >
                  <Phone className="w-5 h-5" />
                  Phone
                  
                  {/* Coming Soon Badge */}
                  {!AUTH_METHODS.PHONE_LOGIN_ENABLED && (
                    <span className="ml-2 px-2.5 py-0.5 bg-amber-500/20 text-amber-400 text-xs font-semibold rounded-full border border-amber-500/30">
                      Coming Soon
                    </span>
                  )}
                </button>

                {/* Tooltip - Show on hover when disabled */}
                {hoveredMethod === 'phone' && !AUTH_METHODS.PHONE_LOGIN_ENABLED && (
                  <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 px-3 py-2 bg-[#1F2937] text-white text-sm font-light rounded-lg border border-white/10 whitespace-nowrap pointer-events-none z-50"
                    style={{ boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.5)' }}
                  >
                    Phone OTP login launching soon
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-6 border-r-6 border-t-6 border-l-transparent border-r-transparent border-t-[#1F2937]" />
                  </div>
                )}
              </div>

              <div className="text-center pt-4">
                <button
                  type="button"
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-[#9CA3AF] hover:text-[#14B8A6] transition-colors font-light"
                >
                  {isLogin ? "Don't have an account? " : "Already have an account? "}
                  <span className="text-[#14B8A6] font-medium">
                    {isLogin ? 'Sign up' : 'Sign in'}
                  </span>
                </button>
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => onNavigate('landing')}
                  className="flex items-center gap-2 text-[#9CA3AF] hover:text-white transition-colors text-sm font-light"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Back to home
                </button>
              </div>
            </form>
          </div>

          {/* Terms */}
          <p className="text-center text-sm text-[#9CA3AF] mt-8 font-light">
            By continuing, you agree to SafeRide's{' '}
            <a href="#" className="text-[#14B8A6] hover:underline">Terms of Service</a>
            {' '}and{' '}
            <a href="#" className="text-[#14B8A6] hover:underline">Privacy Policy</a>
          </p>
        </div>
      </div>
    </div>
  );
}
