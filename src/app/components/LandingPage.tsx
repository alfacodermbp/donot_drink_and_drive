import { Shield, Clock, CheckCircle, Star, Menu, X, ArrowRight, AlertCircle, Users, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface LandingPageProps {
  onNavigate: (page: 'landing' | 'auth' | 'user-dashboard' | 'driver-dashboard', type?: 'user' | 'driver') => void;
}

export default function LandingPage({ onNavigate }: LandingPageProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // Scroll animation hooks for different sections
  const howItWorks = useScrollAnimation();
  const safetyTrust = useScrollAnimation();
  const mission = useScrollAnimation();
  const useCases = useScrollAnimation();
  const becomeDriver = useScrollAnimation();

  return (
    <div className="min-h-screen bg-[#0B1220]">
      {/* Subtle gradient overlay */}
      <div className="fixed inset-0 bg-gradient-to-b from-[#14B8A6]/5 via-transparent to-transparent pointer-events-none" />
      
      {/* Sticky Navbar */}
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

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <button
                onClick={() => onNavigate('auth', 'user')}
                className="px-6 py-3 text-[#F9FAFB] hover:text-white transition-all duration-200"
              >
                Login
              </button>
              <button
                onClick={() => onNavigate('auth', 'user')}
                className="group relative px-8 py-3 bg-[#14B8A6] hover:bg-[#10B981] text-[#0B1220] rounded-2xl font-semibold transition-all duration-300 hover:scale-105"
                style={{ boxShadow: '0 4px 14px 0 rgba(20, 184, 166, 0.3)' }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Sign Up
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </span>
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden text-white"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-6 space-y-4 border-t border-white/5">
              <button
                onClick={() => onNavigate('auth', 'user')}
                className="block w-full text-left px-6 py-3 text-[#F9FAFB] hover:bg-white/5 rounded-xl transition-colors"
              >
                Login
              </button>
              <button
                onClick={() => onNavigate('auth', 'user')}
                className="block w-full px-6 py-3 bg-[#14B8A6] hover:bg-[#10B981] text-[#0B1220] rounded-xl font-semibold transition-all"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-gradient-to-br from-[#14B8A6]/20 to-transparent blur-3xl opacity-40 animate-pulse" />
          <div className="absolute bottom-0 left-1/4 w-[600px] h-[600px] bg-gradient-to-tr from-[#10B981]/10 to-transparent blur-3xl" />
        </div>
        
        <div className="relative max-w-[1440px] mx-auto px-8 lg:px-16 py-24 lg:py-40">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-10 opacity-100">
              <div className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-red-500/10 to-transparent backdrop-blur-sm rounded-full border border-red-500/20 hover:border-red-500/40 transition-all duration-300">
                <AlertCircle className="w-4 h-4 text-red-400 animate-pulse" />
                <span className="text-red-400 text-sm font-semibold tracking-wide uppercase">Preventing Drunk Driving in India</span>
              </div>
              
              <h1 className="text-6xl lg:text-7xl xl:text-8xl font-black text-white leading-[1.05] tracking-tighter bg-clip-text bg-gradient-to-br from-white via-white to-[#14B8A6]/80">
                Don't Drink<br />and Drive
              </h1>
              
              <p className="text-2xl lg:text-3xl font-bold bg-gradient-to-r from-[#14B8A6] via-[#10B981] to-[#14B8A6] bg-clip-text text-transparent leading-tight">
                Your car. Our professional driver. Zero risk.
              </p>
              
              <p className="text-xl text-[#C0CCCF] leading-relaxed max-w-xl font-light tracking-wide">
                Keep your vehicle safe. Get a verified, professional driver to handle it when you need to get home. 
                No ride-sharing. No compromises. Just responsible, safe transportation.
              </p>

              {/* Three-Point Value Proposition */}
              <div className="space-y-4 pt-4">
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-xs font-bold text-[#0B1220]">✓</span>
                  </div>
                  <p className="text-lg text-[#F9FAFB] font-light">You keep ownership of your vehicle</p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-xs font-bold text-[#0B1220]">✓</span>
                  </div>
                  <p className="text-lg text-[#F9FAFB] font-light">Verified professional driver arrives at your location</p>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-xs font-bold text-[#0B1220]">✓</span>
                  </div>
                  <p className="text-lg text-[#F9FAFB] font-light">Safe, responsible transport with real-time tracking</p>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-5 pt-6">
                <button
                  onClick={() => onNavigate('auth', 'user')}
                  className="group relative px-10 py-5 bg-gradient-to-r from-[#14B8A6] to-[#10B981] hover:from-[#10B981] hover:to-[#14B8A6] text-[#0B1220] rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-[1.06] hover:-translate-y-1.5 active:scale-95 shadow-xl hover:shadow-2xl overflow-hidden"
                  style={{ boxShadow: '0 15px 50px -10px rgba(20, 184, 166, 0.6)' }}
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-white/20 to-transparent transition-opacity duration-300" />
                  <span className="relative flex items-center justify-center gap-3">
                    Book Safe Transport
                    <CheckCircle className="w-6 h-6 group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300" strokeWidth={2.5} />
                  </span>
                </button>
                <button
                  onClick={() => onNavigate('auth', 'driver')}
                  className="group relative px-10 py-5 bg-gradient-to-r from-white/10 to-white/5 hover:from-white/15 hover:to-white/10 text-white rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-[1.06] hover:-translate-y-1.5 active:scale-95 backdrop-blur-md border border-white/20 hover:border-white/40 shadow-xl"
                  style={{ boxShadow: '0 8px 32px -8px rgba(255, 255, 255, 0.1)' }}
                >
                  <span className="flex items-center justify-center gap-3">
                    Become a Driver
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" strokeWidth={2.5} />
                  </span>
                </button>
              </div>

              <div className="flex items-center gap-6 pt-8">
                <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map((i) => (
                    <div 
                      key={i} 
                      className="w-12 h-12 rounded-full bg-gradient-to-br from-[#14B8A6] to-[#10B981] border-4 border-[#0B1220] shadow-lg"
                    />
                  ))}
                </div>
                <div>
                  <div className="flex gap-1 mb-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-5 h-5 fill-[#14B8A6] text-[#14B8A6]" />
                    ))}
                  </div>
                  <p className="text-sm text-[#9CA3AF]">4.9/5 from 12k+ reviews</p>
                </div>
              </div>
            </div>

            <div className="relative lg:block hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-[#14B8A6]/20 to-[#10B981]/20 rounded-[2rem] blur-3xl" />
              <div className="relative rounded-[2rem] overflow-hidden" style={{ boxShadow: '0 25px 60px -15px rgba(0, 0, 0, 0.6)' }}>
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1759429025886-74fc0ea762e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkcml2ZXIlMjBjYXIlMjBzYWZldHklMjBuaWdodHxlbnwxfHx8fDE3NzA2MDg0ODV8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Professional driver"
                  className="w-full h-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Drunk Driving Statistics Section */}
      <section className="relative py-24 lg:py-32 bg-gradient-to-b from-red-950/10 via-transparent to-transparent border-y border-red-500/10">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="text-center mb-16">
            <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">The Reality in India</h2>
            <p className="text-xl text-[#C0CCCF] max-w-2xl mx-auto font-light">
              Drunk driving remains a critical road safety issue. SafeRide is committed to preventing tragedy.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                stat: '~40%',
                label: 'of fatal accidents involve alcohol',
                source: 'WHO India Road Safety Report'
              },
              {
                stat: '1 in 3',
                label: 'night accidents in metro cities alcohol-related',
                source: 'National Crime Records Bureau'
              },
              {
                stat: '3.5X',
                label: 'higher fatality risk when impaired',
                source: 'Ministry of Road Transport'
              }
            ].map((item, index) => (
              <div key={index} className="relative group">
                <div className="absolute inset-0 bg-gradient-to-br from-red-500/10 to-red-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
                <div className="relative p-8 bg-gradient-to-br from-red-950/20 to-red-950/10 rounded-2xl border border-red-500/20 group-hover:border-red-500/40 transition-all duration-300">
                  <div className="text-5xl font-black bg-gradient-to-r from-red-400 to-red-500 bg-clip-text text-transparent mb-4">
                    {item.stat}
                  </div>
                  <p className="text-lg text-[#F9FAFB] font-light mb-3">{item.label}</p>
                  <p className="text-sm text-[#9CA3AF]">{item.source}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why We Exist - Mission Section */}
      <section className="relative py-32 lg:py-40" ref={mission.ref}>
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="text-center mb-20">
            <h2 className={`text-5xl lg:text-6xl font-bold text-white mb-8 tracking-tight transition-all duration-700 ${mission.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>Why We Exist</h2>
            <p className={`text-xl text-[#C0CCCF] max-w-3xl mx-auto font-light leading-relaxed transition-all duration-700 delay-100 ${mission.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              Road safety is a responsibility we all share. SafeRide exists to provide a practical, professional alternative that saves lives and builds a culture of responsible decision-making.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                number: '01',
                title: 'Preventable Deaths',
                description: 'Every year, thousands lose their lives to drunk driving. The solution exists. It\'s choosing to use it. SafeRide removes the barrier to responsible choices.'
              },
              {
                number: '02',
                title: 'A Safer Alternative',
                description: 'Professional drivers. Real-time monitoring. Your vehicle protected. We provide the infrastructure for responsible living—not judgment, just practical safety.'
              },
              {
                number: '03',
                title: 'Celebration Culture',
                description: 'Celebrations and social gatherings are important. So is getting home safely. We empower people to enjoy responsibly, knowing professional support is always available.'
              }
            ].map((item, index) => (
              <div
                key={index}
                className={`group relative transition-all duration-700 ${mission.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6]/8 via-transparent to-[#10B981]/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
                <div 
                  className="relative p-10 bg-gradient-to-br from-[#1F2937]/60 via-[#111827]/40 to-[#0B1220]/30 rounded-3xl border border-white/5 group-hover:border-[#14B8A6]/20 group-hover:-translate-y-2 transition-all duration-400 backdrop-blur-lg h-full flex flex-col"
                  style={{ boxShadow: '0 10px 30px -10px rgba(20, 184, 166, 0.05), inset 0 1px 0 rgba(255, 255, 255, 0.05)' }}
                >
                  <div className="mb-6">
                    <div className="inline-block">
                      <div className="text-5xl font-black text-white/10 group-hover:text-white/20 transition-colors duration-300">
                        {item.number}
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#14B8A6] group-hover:to-[#10B981] transition-all duration-300">
                    {item.title}
                  </h3>
                  
                  <p className="text-[#C0CCCF] leading-relaxed font-light group-hover:text-white/90 transition-colors duration-300 flex-grow">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="relative py-32 lg:py-40" ref={howItWorks.ref}>
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="text-center mb-20">
            <h2 className={`text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight transition-all duration-700 ${howItWorks.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>Simple & Secure</h2>
            <p className={`text-xl text-[#9CA3AF] max-w-2xl mx-auto font-light transition-all duration-700 delay-100 ${howItWorks.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              Get a professional driver in just three steps. Safe. Responsible. Reliable.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              {
                icon: <CheckCircle className="w-10 h-10" strokeWidth={2} />,
                step: '01',
                title: 'Request a Driver',
                description: 'Open SafeRide, provide your location, and request a verified driver. Instant confirmation.'
              },
              {
                icon: <Clock className="w-10 h-10" strokeWidth={2} />,
                step: '02',
                title: 'Professional Arrives',
                description: 'Background-verified driver arrives at your location within minutes. Always courteous and professional.'
              },
              {
                icon: <Shield className="w-10 h-10" strokeWidth={2} />,
                step: '03',
                title: 'Safe Home',
                description: 'Relax as our experienced driver safely operates your vehicle. Real-time GPS and monitoring throughout.'
              }
            ].map((item, index) => (
              <div
                key={index}
                className={`group relative transition-all duration-700 ${howItWorks.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6]/10 via-transparent to-[#10B981]/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
                <div 
                  className="relative p-10 bg-gradient-to-br from-[#1F2937]/80 via-[#111827]/60 to-[#0B1220]/40 rounded-3xl border border-white/5 group-hover:border-[#14B8A6]/30 group-hover:-translate-y-3 transition-all duration-400 backdrop-blur-xl"
                  style={{ boxShadow: '0 15px 40px -10px rgba(0, 0, 0, 0.4), inset 0 1px 0 rgba(255, 255, 255, 0.1)' }}
                >
                  <div className="flex items-start justify-between mb-8">
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-2xl blur opacity-50 group-hover:opacity-75 transition-opacity duration-400" />
                      <div className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center text-[#0B1220] shadow-lg group-hover:scale-110 transition-transform duration-300">
                        {item.icon}
                      </div>
                    </div>
                    <span className="text-7xl font-black text-white/8 leading-none group-hover:text-white/15 transition-colors duration-400">{item.step}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4 tracking-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#14B8A6] group-hover:to-[#10B981] transition-all duration-300">{item.title}</h3>
                  <p className="text-[#C0CCCF] leading-relaxed font-light group-hover:text-white/90 transition-colors duration-300">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety & Verification Section */}
      <section className="relative py-32 lg:py-40">
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="text-center mb-20">
            <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">Safety & Verification</h2>
            <p className="text-xl text-[#C0CCCF] max-w-2xl mx-auto font-light">
              Every SafeRide driver is rigorously vetted. Your safety is built on trust, verification, and accountability.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: '✓',
                title: 'Background Check',
                description: 'Comprehensive verification of criminal records, traffic violations, and driving history.',
                color: 'from-emerald-500/20 to-emerald-500/5'
              },
              {
                icon: '🆔',
                title: 'ID Verification',
                description: 'Government-issued ID validation and address confirmation. Zero anonymous drivers.',
                color: 'from-blue-500/20 to-blue-500/5'
              },
              {
                icon: '🎓',
                title: 'Professional Experience',
                description: 'Minimum 5+ years licensed driving experience. Only qualified professionals accepted.',
                color: 'from-purple-500/20 to-purple-500/5'
              },
              {
                icon: '📞',
                title: '24/7 Support',
                description: 'Real-time monitoring, emergency assistance, and dedicated support team. Always available.',
                color: 'from-amber-500/20 to-amber-500/5'
              }
            ].map((item, index) => (
              <div
                key={index}
                className="group relative"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl`} />
                <div 
                  className={`relative p-8 bg-gradient-to-br from-[#1F2937]/70 via-[#111827]/50 to-[#0B1220]/30 rounded-2xl border border-white/5 group-hover:border-white/15 group-hover:-translate-y-2 transition-all duration-300 backdrop-blur-lg h-full flex flex-col`}
                  style={{ boxShadow: '0 10px 30px -10px rgba(20, 184, 166, 0.05)' }}
                >
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  
                  <h3 className="text-lg font-bold text-white mb-3">
                    {item.title}
                  </h3>
                  
                  <p className="text-[#C0CCCF] text-sm leading-relaxed font-light group-hover:text-white/90 transition-colors duration-300 flex-grow">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Safety & Trust Section */}
      <section className="relative py-32 lg:py-40" ref={safetyTrust.ref}>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#111827]/50 to-transparent pointer-events-none" />
        
        <div className="relative max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div className={`inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-[#14B8A6]/10 to-transparent backdrop-blur-sm rounded-full border border-[#14B8A6]/20 transition-all duration-700 ${safetyTrust.isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'}`}>
                <Shield className="w-4 h-4 text-[#14B8A6]" />
                <span className="text-[#14B8A6] text-sm font-medium tracking-wide">Safety First</span>
              </div>
              
              <h2 className={`text-5xl lg:text-6xl font-bold text-white leading-tight tracking-tight transition-all duration-700 delay-100 ${safetyTrust.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
                Your Safety is<br />Our Priority
              </h2>
              
              <p className="text-xl text-[#9CA3AF] leading-relaxed font-light">
                Every driver on SafeRide goes through comprehensive background checks, 
                vehicle inspections, and safety training. We verify credentials and 
                monitor every ride to ensure your complete peace of mind.
              </p>

              <div className="space-y-5 pt-4">
                {[
                  'Comprehensive background checks',
                  'Real-time ride tracking',
                  '24/7 customer support',
                  'Insurance coverage on every ride',
                  'Driver rating system',
                  'Emergency assistance button'
                ].map((feature, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-xl bg-[#14B8A6]/10 flex items-center justify-center flex-shrink-0 shadow-lg">
                      <CheckCircle className="w-5 h-5 text-[#14B8A6]" strokeWidth={2.5} />
                    </div>
                    <span className="text-lg text-[#F9FAFB] font-light">{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
              {[
                { label: 'Active Drivers', value: '5,000+' },
                { label: 'Safe Rides', value: '100K+' },
                { label: 'Cities Covered', value: '50+' },
                { label: 'Avg. Response', value: '8 min' }
              ].map((stat, index) => (
                <div
                  key={index}
                  className={`group relative transition-all duration-700 ${safetyTrust.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6]/20 to-[#10B981]/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
                  <div 
                    className="relative p-10 bg-gradient-to-br from-[#1F2937]/80 via-[#111827]/60 to-[#0B1220]/40 rounded-3xl border border-white/5 group-hover:border-[#14B8A6]/40 group-hover:-translate-y-3 transition-all duration-400 backdrop-blur-lg"
                    style={{ boxShadow: '0 15px 40px -10px rgba(20, 184, 166, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.08)' }}
                  >
                    <div className="text-5xl font-black bg-clip-text bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-transparent mb-3 tracking-tight group-hover:from-white group-hover:via-[#14B8A6] group-hover:to-white transition-all duration-300">{stat.value}</div>
                    <div className="text-[#C0CCCF] font-light tracking-wide group-hover:text-white transition-colors duration-300">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases Section */}
      <section className="relative py-32 lg:py-40" ref={useCases.ref}>
        <div className="max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="text-center mb-20">
            <h2 className={`text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight transition-all duration-700 ${useCases.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>Designed for Real Life</h2>
            <p className={`text-xl text-[#C0CCCF] max-w-2xl mx-auto font-light transition-all duration-700 delay-100 ${useCases.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
              SafeRide serves every scenario where responsibility matters.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-5">
            {[
              {
                icon: '🎉',
                title: 'Party Nights',
                description: 'After celebrations, dinners, or nights out—get home safely in your own car.'
              },
              {
                icon: '🏢',
                title: 'Office Commute',
                description: 'Professional drivers for business meetings, client dinners, and corporate events.'
              },
              {
                icon: '🤝',
                title: 'Corporate Bookings',
                description: 'Fleet management and recurring bookings for business teams and companies.'
              },
              {
                icon: '🚨',
                title: 'Emergency Situations',
                description: 'Immediate assistance when you need a responsible driver right now.'
              },
              {
                icon: '👴',
                title: 'Elderly Support',
                description: 'Safe, courteous driving for senior family members and caregiving needs.'
              }
            ].map((useCase, index) => (
              <div
                key={index}
                className={`group relative transition-all duration-500 ${useCases.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
                style={{ transitionDelay: `${index * 50}ms` }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6]/10 to-[#10B981]/5 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-lg" />
                <div 
                  className="relative p-6 bg-gradient-to-br from-[#1F2937]/60 via-[#111827]/40 to-[#0B1220]/30 rounded-xl border border-white/5 group-hover:border-white/10 transition-all duration-300 backdrop-blur-sm h-full flex flex-col"
                  style={{ boxShadow: '0 8px 24px -8px rgba(0, 0, 0, 0.2)' }}
                >
                  <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">
                    {useCase.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {useCase.title}
                  </h3>
                  <p className="text-sm text-[#C0CCCF] leading-relaxed font-light group-hover:text-white/80 transition-colors duration-300 flex-grow">
                    {useCase.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Transparent Pricing Section */}
      <section className="relative py-32 lg:py-48 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1220] via-[#1F2937]/10 to-[#0B1220] pointer-events-none" />
        
        <div className="relative max-w-[1440px] mx-auto px-8 lg:px-16">
          {/* Section Header */}
          <div className="text-center mb-20">
            <h2 className="text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">Simple, Transparent Pricing</h2>
            <p className="text-xl text-[#9CA3AF] font-light max-w-2xl mx-auto">Professional drivers on demand. Pay only for what you use.</p>
          </div>

          {/* Pricing Cards Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Base Service Card */}
            <div className="group relative bg-gradient-to-br from-[#1F2937]/60 via-[#111827]/40 to-[#0B1220]/60 backdrop-blur-lg rounded-2xl border border-white/10 hover:border-[#14B8A6]/30 p-8 transition-all duration-300 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6]/0 via-[#14B8A6]/5 to-[#14B8A6]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="relative">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#14B8A6]/20 to-[#10B981]/10 rounded-xl mb-6">
                  <Shield className="w-6 h-6 text-[#14B8A6]" strokeWidth={2} />
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-2">Base Fare</h3>
                <p className="text-[#9CA3AF] text-sm font-light mb-6">Get started instantly</p>
                
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">₹50</span>
                    <span className="text-[#9CA3AF] font-light">base</span>
                  </div>
                  <p className="text-[#9CA3AF] text-xs font-light mt-2">Minimum booking charge</p>
                </div>
                
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                    <span className="text-[#C0CCCF] text-sm font-light">Professional driver</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                    <span className="text-[#C0CCCF] text-sm font-light">Safe journey</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Hourly Rate Card */}
            <div className="group relative bg-gradient-to-br from-[#1F2937]/60 via-[#111827]/40 to-[#0B1220]/60 backdrop-blur-lg rounded-2xl border border-white/10 hover:border-[#14B8A6]/30 p-8 transition-all duration-300 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6]/0 via-[#14B8A6]/5 to-[#14B8A6]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="relative">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#14B8A6]/20 to-[#10B981]/10 rounded-xl mb-6">
                  <Clock className="w-6 h-6 text-[#14B8A6]" strokeWidth={2} />
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-2">Hourly Rate</h3>
                <p className="text-[#9CA3AF] text-sm font-light mb-6">Extended trips</p>
                
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">₹400</span>
                    <span className="text-[#9CA3AF] font-light">/hour</span>
                  </div>
                  <p className="text-[#9CA3AF] text-xs font-light mt-2">Minimum 2 hours</p>
                </div>
                
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                    <span className="text-[#C0CCCF] text-sm font-light">Dedicated driver</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                    <span className="text-[#C0CCCF] text-sm font-light">Flexible scheduling</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Night Charges Card */}
            <div className="group relative bg-gradient-to-br from-[#1F2937]/60 via-[#111827]/40 to-[#0B1220]/60 backdrop-blur-lg rounded-2xl border border-white/10 hover:border-[#14B8A6]/30 p-8 transition-all duration-300 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6]/0 via-[#14B8A6]/5 to-[#14B8A6]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="relative">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#14B8A6]/20 to-[#10B981]/10 rounded-xl mb-6">
                  <Star className="w-6 h-6 text-[#14B8A6]" strokeWidth={2} />
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-2">Night Service</h3>
                <p className="text-[#9CA3AF] text-sm font-light mb-6">10 PM to 6 AM</p>
                
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">+25%</span>
                    <span className="text-[#9CA3AF] font-light">surcharge</span>
                  </div>
                  <p className="text-[#9CA3AF] text-xs font-light mt-2">Peak demand pricing</p>
                </div>
                
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                    <span className="text-[#C0CCCF] text-sm font-light">Premium drivers</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-[#10B981] flex-shrink-0 mt-0.5" />
                    <span className="text-[#C0CCCF] text-sm font-light">Fast response</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Corporate Packages Card */}
            <div className="group relative bg-gradient-to-br from-[#14B8A6]/15 via-[#10B981]/8 to-[#0B1220]/40 backdrop-blur-lg rounded-2xl border border-[#14B8A6]/30 p-8 transition-all duration-300 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6]/10 via-[#14B8A6]/5 to-[#14B8A6]/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              
              <div className="absolute top-4 right-4 inline-flex items-center gap-1.5 px-3 py-1 bg-[#14B8A6]/20 backdrop-blur-sm border border-[#14B8A6]/40 rounded-full">
                <TrendingUp className="w-3 h-3 text-[#14B8A6]" />
                <span className="text-[#14B8A6] text-xs font-semibold">Popular</span>
              </div>

              <div className="relative">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-[#14B8A6]/30 to-[#10B981]/20 rounded-xl mb-6">
                  <Users className="w-6 h-6 text-[#14B8A6]" strokeWidth={2} />
                </div>
                
                <h3 className="text-xl font-semibold text-white mb-2">Corporate Packages</h3>
                <p className="text-[#9CA3AF] text-sm font-light mb-6">For teams & businesses</p>
                
                <div className="mb-8">
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold text-white">Custom</span>
                  </div>
                  <p className="text-[#9CA3AF] text-xs font-light mt-2">Volume discounts available</p>
                </div>
                
                <ul className="space-y-3">
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-[#14B8A6] flex-shrink-0 mt-0.5" />
                    <span className="text-[#C0CCCF] text-sm font-light">Bulk pricing</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <CheckCircle className="w-4 h-4 text-[#14B8A6] flex-shrink-0 mt-0.5" />
                    <span className="text-[#C0CCCF] text-sm font-light">Dedicated account</span>
                  </li>
                </ul>
                
                <button className="w-full mt-8 py-3 bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-[#0B1220] rounded-xl font-semibold text-sm hover:shadow-lg hover:shadow-[#14B8A6]/40 hover:scale-105 transition-all duration-300">
                  Contact Sales
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Become a Driver - Recruitment Section */}
      <section className="relative py-32 lg:py-48 overflow-hidden" ref={becomeDriver.ref}>
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0B1220] via-[#1F2937]/20 to-[#14B8A6]/5 pointer-events-none" />
        
        {/* Animated Background Glows */}
        <div className="absolute -top-40 right-0 w-[600px] h-[600px] bg-gradient-to-br from-[#14B8A6]/15 to-transparent blur-3xl opacity-50 animate-pulse pointer-events-none" />
        <div className="absolute -bottom-40 left-1/4 w-[500px] h-[500px] bg-gradient-to-tr from-[#10B981]/10 to-transparent blur-3xl opacity-40 pointer-events-none" />
        
        <div className="relative max-w-[1440px] mx-auto px-8 lg:px-16">
          {/* Header */}
          <div className={`text-center mb-20 space-y-6 transition-all duration-700 ${becomeDriver.isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div className={`inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-[#14B8A6]/10 to-transparent backdrop-blur-sm rounded-full border border-[#14B8A6]/20 hover:border-[#14B8A6]/40 transition-all duration-300 ${becomeDriver.isVisible ? 'translate-y-0' : 'translate-y-6'}`}>
              <div className="w-2 h-2 rounded-full bg-[#14B8A6] animate-pulse" />
              <span className="text-[#14B8A6] text-sm font-semibold tracking-wide uppercase">Join Our Network</span>
            </div>
            
            <h2 className={`text-6xl lg:text-7xl font-black text-white leading-[1.2] tracking-tight transition-all duration-700 delay-100 ${becomeDriver.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
              Earn Money<br />On Your <span className="bg-clip-text bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-transparent">Own Terms</span>
            </h2>
            
            <p className={`text-2xl text-[#C0CCCF] font-light max-w-3xl mx-auto transition-all duration-700 delay-200 ${becomeDriver.isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
              Become a SafeRide driver and enjoy flexible earning opportunities with top-tier support and safety features.
            </p>
          </div>

          {/* Benefits Grid */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {[
              {
                icon: '💰',
                title: 'Competitive Earnings',
                description: 'Earn ₹500-2000 per ride with transparent pricing. No hidden commissions. Get paid instantly.',
                highlight: '₹50K+ Monthly'
              },
              {
                icon: '⏰',
                title: 'Flexible Schedule',
                description: 'Work whenever you want. Choose your own hours. Pick and accept rides on your terms.',
                highlight: 'Your Time'
              },
              {
                icon: '🛡️',
                title: 'Safety First',
                description: 'Professional support 24/7. Real-time assistance. Comprehensive insurance coverage included.',
                highlight: '24/7 Support'
              }
            ].map((benefit, index) => (
              <div
                key={index}
                className={`group relative transition-all duration-700 ${becomeDriver.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
              >
                {/* Hover Background Glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6]/20 to-[#10B981]/10 rounded-3xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-2xl" />
                
                {/* Card */}
                <div 
                  className="relative h-full p-10 bg-gradient-to-br from-[#1F2937]/80 via-[#111827]/60 to-[#0B1220]/40 rounded-3xl border border-white/5 group-hover:border-[#14B8A6]/40 group-hover:-translate-y-4 transition-all duration-400 backdrop-blur-xl overflow-hidden"
                  style={{ boxShadow: '0 20px 50px -15px rgba(20, 184, 166, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1)' }}
                >
                  {/* Corner Accent */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-[#14B8A6]/20 to-transparent rounded-bl-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  
                  {/* Icon */}
                  <div className="relative mb-8 inline-block">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-2xl blur opacity-50 group-hover:opacity-75 transition-opacity duration-400" />
                    <div className="relative w-16 h-16 rounded-2xl bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center text-3xl shadow-lg group-hover:scale-125 group-hover:rotate-6 transition-transform duration-300">
                      {benefit.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-[#14B8A6] group-hover:to-[#10B981] transition-all duration-300">
                    {benefit.title}
                  </h3>
                  
                  <p className="text-[#C0CCCF] font-light leading-relaxed mb-6 group-hover:text-white/90 transition-colors duration-300">
                    {benefit.description}
                  </p>

                  {/* Highlight Badge */}
                  <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-[#14B8A6]/20 to-[#10B981]/10 rounded-full border border-[#14B8A6]/30 group-hover:border-[#14B8A6]/60 transition-all duration-300">
                    <span className="text-sm font-bold bg-clip-text bg-gradient-to-r from-[#14B8A6] to-[#10B981] text-transparent">
                      {benefit.highlight}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Section */}
          <div className={`relative transition-all duration-700 ${becomeDriver.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
            <div className="absolute inset-0 bg-gradient-to-r from-[#14B8A6]/10 via-transparent to-[#10B981]/10 rounded-3xl blur-2xl opacity-50" />
            
            <div className="relative bg-gradient-to-br from-[#1F2937]/60 via-[#111827]/50 to-[#0B1220]/40 backdrop-blur-lg rounded-3xl p-12 lg:p-16 border border-white/5 text-center overflow-hidden" style={{ boxShadow: '0 25px 50px -15px rgba(20, 184, 166, 0.15)' }}>
              {/* Background Accent */}
              <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#14B8A6]/10 to-transparent blur-3xl opacity-50 -pointer-events-none" />
              
              <div className="relative space-y-8">
                <h3 className="text-4xl lg:text-5xl font-black text-white tracking-tight">
                  Ready to Start Earning?
                </h3>
                
                <p className="text-xl text-[#C0CCCF] font-light max-w-2xl mx-auto">
                  Join thousands of successful drivers who have chosen SafeRide for flexible, rewarding work with industry-leading support.
                </p>

                <div className="flex flex-col sm:flex-row gap-5 justify-center pt-6">
                  <button
                    onClick={() => onNavigate('auth', 'driver')}
                    className="group relative px-12 py-5 bg-gradient-to-r from-[#14B8A6] to-[#10B981] hover:from-[#10B981] hover:to-[#14B8A6] text-[#0B1220] rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-110 hover:-translate-y-2 active:scale-95 overflow-hidden"
                    style={{ boxShadow: '0 20px 50px -10px rgba(20, 184, 166, 0.6)' }}
                  >
                    {/* Shine Effect */}
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-white/30 via-transparent to-white/30 group-hover:animate-pulse transition-opacity duration-300" />
                    <span className="relative flex items-center justify-center gap-2">
                      Become a Driver
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" strokeWidth={2.5} />
                    </span>
                  </button>
                  
                  <button
                    className="px-12 py-5 bg-white/10 hover:bg-white/15 text-white rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-110 hover:-translate-y-2 active:scale-95 backdrop-blur-md border border-white/20 hover:border-white/40"
                    style={{ boxShadow: '0 8px 32px -8px rgba(255, 255, 255, 0.1)' }}
                  >
                    Learn More
                  </button>
                </div>

                {/* Trust Indicators */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-8 pt-8 border-t border-white/5">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#14B8A6]">5,000+</div>
                    <div className="text-sm text-[#C0CCCF] font-light">Active Drivers</div>
                  </div>
                  <div className="hidden sm:block w-px h-8 bg-white/10" />
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#14B8A6]">₹2.5Cr+</div>
                    <div className="text-sm text-[#C0CCCF] font-light">Paid to Drivers</div>
                  </div>
                  <div className="hidden sm:block w-px h-8 bg-white/10" />
                  <div className="text-center">
                    <div className="text-2xl font-bold text-[#14B8A6]">4.9★</div>
                    <div className="text-sm text-[#C0CCCF] font-light">Driver Rating</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-20 mt-20">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#14B8A6]/5 to-[#0B1220] pointer-events-none" />
        <div className="absolute inset-x-0 top-0 border-t border-gradient-to-r from-transparent via-[#14B8A6]/20 to-transparent" />
        
        <div className="relative max-w-[1440px] mx-auto px-8 lg:px-16">
          <div className="grid md:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#14B8A6] to-[#10B981] rounded-2xl blur opacity-50 group-hover:opacity-75 transition-opacity duration-300" />
                  <div className="relative w-12 h-12 rounded-2xl bg-gradient-to-br from-[#14B8A6] to-[#10B981] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                    <Shield className="w-7 h-7 text-[#0B1220]" strokeWidth={2.5} />
                  </div>
                </div>
                <span className="text-2xl font-black text-white tracking-tight">SafeRide</span>
              </div>
              <p className="text-[#C0CCCF] font-light leading-relaxed">
                Professional driver-on-demand service for safe journeys home.
              </p>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Company</h4>
              <ul className="space-y-3">
                {['About Us', 'How It Works', 'Safety', 'Careers'].map((item, index) => (
                  <li key={index}>
                    <a href="#" className="text-[#C0CCCF] hover:text-[#14B8A6] hover:translate-x-1.5 transition-all duration-300 font-light inline-block">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Support</h4>
              <ul className="space-y-3">
                {['Help Center', 'Contact', 'Safety Tips', 'FAQ'].map((item, index) => (
                  <li key={index}>
                    <a href="#" className="text-[#C0CCCF] hover:text-[#14B8A6] hover:translate-x-1.5 transition-all duration-300 font-light inline-block">{item}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white font-bold mb-6 uppercase text-sm tracking-widest">Legal</h4>
              <ul className="space-y-3">
                {['Privacy', 'Terms', 'Cookies', 'License'].map((item, index) => (
                  <li key={index}>
                    <a href="#" className="text-[#C0CCCF] hover:text-[#14B8A6] hover:translate-x-1.5 transition-all duration-300 font-light inline-block">{item}</a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <p className="text-[#C0CCCF] font-light text-sm">© 2024 SafeRide. All rights reserved.</p>
              <div className="flex gap-6">
                {['Twitter', 'Facebook', 'Instagram', 'LinkedIn'].map((social, index) => (
                  <a key={index} href="#" className="text-[#C0CCCF] hover:text-[#14B8A6] hover:scale-125 transition-all duration-300 font-light text-sm">{social}</a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
