
import React, { useState, useEffect } from 'react';
import { User, Mail, Lock, Eye, EyeOff, X, Sparkles, UserPlus, LogIn } from 'lucide-react';

const AuthPopup = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const [particles, setParticles] = useState([]);

  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [signupData, setSignupData] = useState({ fullName: '', email: '', password: '', confirmPassword: '' });

  // Generate floating particles for background animation
  useEffect(() => {
    if (!isOpen) return;
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 3 + 2,
      delay: Math.random() * 2
    }));
    setParticles(newParticles);
  }, [isOpen]);

  const handleLoginChange = (e) => {
    setLoginData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSignupChange = (e) => {
    setSignupData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setIsAnimating(true);
    setTimeout(() => {
      console.log('Login data:', loginData);
      alert('Login successful! Check console for data');
      setIsAnimating(false);
    }, 1000);
  };

  const handleSignupSubmit = (e) => {
    e.preventDefault();
    if (signupData.password !== signupData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }
    setIsAnimating(true);
    setTimeout(() => {
      console.log('Signup data:', signupData);
      alert('Account created successfully! Check console for data');
      setIsAnimating(false);
    }, 1000);
  };

  const resetForms = () => {
    setLoginData({ email: '', password: '' });
    setSignupData({ fullName: '', email: '', password: '', confirmPassword: '' });
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const openPopup = () => {
    setIsOpen(true);
    resetForms();
  };

  const closePopup = () => {
    setIsOpen(false);
    resetForms();
    setActiveTab('login');
  };

  const switchTab = (tab) => {
    setActiveTab(tab);
    resetForms();
  };

  return (
    <div className="absolute top-6 left-6 z-[9999]">
      {/* Floating Auth Button */}
      <div className="relative">
        <button
          onClick={openPopup}
          className="group relative overflow-hidden bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 hover:from-violet-500 hover:via-purple-500 hover:to-indigo-500 text-white px-6 py-3 rounded-full shadow-2xl hover:shadow-purple-500/25 transition-all duration-500 transform hover:scale-110 hover:-translate-y-1"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 opacity-0 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none" />
          <div className="relative flex items-center gap-2">
            <User className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
            <span className="font-semibold">Sign In</span>
            <Sparkles className="w-4 h-4 group-hover:rotate-180 transition-transform duration-500" />
          </div>
          <div className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:animate-ping pointer-events-none" />
        </button>

        {/* Glowing ring around button */}
        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 opacity-20 blur-xl animate-pulse pointer-events-none" />
      </div>

      {/* Popup Overlay */}
      {isOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-start justify-start p-6 overflow-y-auto z-[10000]">
          {/* Animated background particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {particles.map((particle) => (
              <div
                key={particle.id}
                className="absolute rounded-full bg-gradient-to-r from-purple-400 to-pink-400 opacity-20 animate-bounce pointer-events-none"
                style={{
                  left: `${particle.x}%`,
                  top: `${particle.y}%`,
                  width: `${particle.size}px`,
                  height: `${particle.size}px`,
                  animationDuration: `${particle.duration}s`,
                  animationDelay: `${particle.delay}s`
                }}
              />
            ))}
          </div>

          {/* Modal Card */}
          <div className="relative w-full max-w-md mx-auto">
            {/* Decorative gradient frame (non-blocking) */}
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 opacity-50 blur-sm pointer-events-none z-0" />

            <div className="relative z-10 bg-slate-900/95 backdrop-blur-xl rounded-3xl shadow-2xl border border-purple-500/20 overflow-hidden">
              {/* Close Button */}
              <button
                onClick={closePopup}
                className="absolute top-4 right-4 text-gray-400 hover:text-white transition-all duration-300 z-20 hover:rotate-90 hover:scale-110"
                aria-label="Close"
              >
                <X size={24} />
              </button>

              {/* Header */}
              <div className="relative bg-gradient-to-br from-violet-600 via-purple-600 to-indigo-600 p-8 text-center overflow-hidden">
                <div className="absolute inset-0 opacity-20 pointer-events-none z-0">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1)_0%,transparent_50%)] animate-pulse" />
                </div>

                <div className="relative z-10">
                  <div className="mb-4 inline-flex items-center justify-center w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm animate-bounce">
                    {activeTab === 'login' ? (
                      <LogIn className="w-8 h-8 text-white" />
                    ) : (
                      <UserPlus className="w-8 h-8 text-white" />
                    )}
                  </div>

                  <h2 className="text-3xl font-bold text-white mb-2">
                    {activeTab === 'login' ? 'Welcome Back!' : 'Join the Future!'}
                  </h2>
                  <p className="text-purple-100">
                    {activeTab === 'login' ? 'Continue your journey with us' : 'Start your amazing journey today'}
                  </p>
                </div>
              </div>

              {/* Tabs */}
              <div className="relative p-6 pb-4">
                <div className="flex bg-slate-800/50 backdrop-blur-sm rounded-2xl p-2 border border-purple-500/20">
                  <button
                    type="button"
                    onClick={() => switchTab('login')}
                    className={`relative flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-500 transform ${
                      activeTab === 'login'
                        ? 'bg-gradient-to-r from-violet-600 to-purple-600 text-white shadow-lg scale-105 shadow-purple-500/25'
                        : 'text-gray-300 hover:text-white hover:bg-slate-700/50 hover:scale-105'
                    }`}
                  >
                    <LogIn className="w-4 h-4 inline mr-2" />
                    Login
                  </button>
                  <button
                    type="button"
                    onClick={() => switchTab('signup')}
                    className={`relative flex-1 py-3 px-4 rounded-xl text-sm font-semibold transition-all duration-500 transform ${
                      activeTab === 'signup'
                        ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-lg scale-105 shadow-indigo-500/25'
                        : 'text-gray-300 hover:text-white hover:bg-slate-700/50 hover:scale-105'
                    }`}
                  >
                    <UserPlus className="w-4 h-4 inline mr-2" />
                    Sign Up
                  </button>
                </div>
              </div>

              {/* Forms */}
              <div className="px-6 pb-2 max-h-96 overflow-y-auto custom-scrollbar">
                {/* Login Form */}
                {activeTab === 'login' && (
                  <form onSubmit={handleLoginSubmit} className="space-y-6" noValidate>
                    <div className="group relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-purple-600 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl pointer-events-none z-0" />
                      <div className="relative z-10">
                        <Mail className="absolute left-4 top-4 text-gray-400 z-10" size={20} />
                        <input
                          type="email"
                          name="email"
                          autoComplete="email"
                          placeholder="Email address"
                          value={loginData.email}
                          onChange={handleLoginChange}
                          className="w-full pl-14 pr-4 py-4 bg-slate-800/50 backdrop-blur-sm border border-slate-600 hover:border-purple-500 focus:border-purple-400 rounded-xl text-white placeholder-gray-400 transition-all duration-300 focus:shadow-lg focus:shadow-purple-500/20"
                          required
                        />
                      </div>
                    </div>

                    <div className="group relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl pointer-events-none z-0" />
                      <div className="relative z-10">
                        <Lock className="absolute left-4 top-4 text-gray-400 z-10" size={20} />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          name="password"
                          autoComplete="current-password"
                          placeholder="Password"
                          value={loginData.password}
                          onChange={handleLoginChange}
                          className="w-full pl-14 pr-14 py-4 bg-slate-800/50 backdrop-blur-sm border border-slate-600 hover:border-purple-500 focus:border-purple-400 rounded-xl text-white placeholder-gray-400 transition-all duration-300 focus:shadow-lg focus:shadow-purple-500/20"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((s) => !s)}
                          className="absolute right-4 top-4 text-gray-400 hover:text-purple-400 transition-all duration-300 hover:scale-110 z-20"
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <label className="flex items-center text-gray-300 hover:text-white transition-colors cursor-pointer">
                        <input
                          type="checkbox"
                          className="mr-3 w-4 h-4 text-purple-600 bg-slate-800 border-slate-600 rounded focus:ring-purple-500 focus:ring-2"
                        />
                        Remember me
                      </label>
                      <button type="button" className="text-purple-400 hover:text-purple-300 transition-all duration-300 hover:underline font-medium">
                        Forgot password?
                      </button>
                    </div>

                    <button
                      type="submit"
                      disabled={isAnimating}
                      className="relative w-full py-4 bg-gradient-to-r from-violet-600 to-purple-600 hover:from-violet-500 hover:to-purple-500 text-white rounded-xl font-semibold transition-all duration-500 transform hover:scale-105 hover:shadow-xl hover:shadow-purple-500/25 disabled:opacity-50 overflow-hidden"
                    >
                      {isAnimating && <div className="absolute inset-0 bg-gradient-to-r from-violet-400 to-purple-400 animate-pulse pointer-events-none" />}
                      <span className="relative flex items-center justify-center gap-2">
                        {isAnimating ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Processing...
                          </>
                        ) : (
                          <>
                            <LogIn className="w-5 h-5" />
                            Sign In
                          </>
                        )}
                      </span>
                    </button>
                  </form>
                )}

                {/* Signup Form */}
                {activeTab === 'signup' && (
                  <form onSubmit={handleSignupSubmit} className="space-y-5" noValidate>
                    <div className="group relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl pointer-events-none z-0" />
                      <div className="relative z-10">
                        <User className="absolute left-4 top-4 text-gray-400 z-10" size={20} />
                        <input
                          type="text"
                          name="fullName"
                          placeholder="Full name"
                          value={signupData.fullName}
                          onChange={handleSignupChange}
                          className="w-full pl-14 pr-4 py-4 bg-slate-800/50 backdrop-blur-sm border border-slate-600 hover:border-purple-500 focus:border-purple-400 rounded-xl text-white placeholder-gray-400 transition-all duration-300 focus:shadow-lg focus:shadow-purple-500/20"
                          required
                        />
                      </div>
                    </div>

                    <div className="group relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl pointer-events-none z-0" />
                      <div className="relative z-10">
                        <Mail className="absolute left-4 top-4 text-gray-400 z-10" size={20} />
                        <input
                          type="email"
                          name="email"
                          autoComplete="email"
                          placeholder="Email address"
                          value={signupData.email}
                          onChange={handleSignupChange}
                          className="w-full pl-14 pr-4 py-4 bg-slate-800/50 backdrop-blur-sm border border-slate-600 hover:border-purple-500 focus:border-purple-400 rounded-xl text-white placeholder-gray-400 transition-all duration-300 focus:shadow-lg focus:shadow-purple-500/20"
                          required
                        />
                      </div>
                    </div>

                    <div className="group relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl pointer-events-none z-0" />
                      <div className="relative z-10">
                        <Lock className="absolute left-4 top-4 text-gray-400 z-10" size={20} />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          name="password"
                          autoComplete="new-password"
                          placeholder="Password"
                          value={signupData.password}
                          onChange={handleSignupChange}
                          className="w-full pl-14 pr-14 py-4 bg-slate-800/50 backdrop-blur-sm border border-slate-600 hover:border-purple-500 focus:border-purple-400 rounded-xl text-white placeholder-gray-400 transition-all duration-300 focus:shadow-lg focus:shadow-purple-500/20"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((s) => !s)}
                          className="absolute right-4 top-4 text-gray-400 hover:text-purple-400 transition-all duration-300 hover:scale-110 z-20"
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                          {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                      </div>
                    </div>

                    <div className="group relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl opacity-0 group-hover:opacity-20 transition-opacity duration-300 blur-xl pointer-events-none z-0" />
                      <div className="relative z-10">
                        <Lock className="absolute left-4 top-4 text-gray-400 z-10" size={20} />
                        <input
                          type={showConfirmPassword ? 'text' : 'password'}
                          name="confirmPassword"
                          autoComplete="new-password"
                          placeholder="Confirm password"
                          value={signupData.confirmPassword}
                          onChange={handleSignupChange}
                          className="w-full pl-14 pr-14 py-4 bg-slate-800/50 backdrop-blur-sm border border-slate-600 hover:border-purple-500 focus:border-purple-400 rounded-xl text-white placeholder-gray-400 transition-all duration-300 focus:shadow-lg focus:shadow-purple-500/20"
                          required
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword((s) => !s)}
                          className="absolute right-4 top-4 text-gray-400 hover:text-purple-400 transition-all duration-300 hover:scale-110 z-20"
                          aria-label={showConfirmPassword ? 'Hide confirm password' : 'Show confirm password'}
                        >
                          {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center text-sm">
                      <label className="flex items-start text-gray-300 hover:text-white transition-colors cursor-pointer">
                        <input
                          type="checkbox"
                          className="mr-3 mt-1 w-4 h-4 text-purple-600 bg-slate-800 border-slate-600 rounded focus:ring-purple-500 focus:ring-2"
                          required
                        />
                        <span>
                          I agree to the{' '}
                          <button type="button" className="text-purple-400 hover:text-purple-300 ml-1 transition-colors hover:underline font-medium">
                            Terms &amp; Conditions
                          </button>
                        </span>
                      </label>
                    </div>

                    <button
                      type="submit"
                      disabled={isAnimating}
                      className="relative w-full py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white rounded-xl font-semibold transition-all duration-500 transform hover:scale-105 hover:shadow-xl hover:shadow-indigo-500/25 disabled:opacity-50 overflow-hidden"
                    >
                      {isAnimating && <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-indigo-400 animate-pulse pointer-events-none" />}
                      <span className="relative flex items-center justify-center gap-2">
                        {isAnimating ? (
                          <>
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                            Creating Account...
                          </>
                        ) : (
                          <>
                            <UserPlus className="w-5 h-5" />
                            Create Account
                          </>
                        )}
                      </span>
                    </button>
                  </form>
                )}
              </div>

              {/* Footer */}
              <div className="px-6 pb-6 pt-4">
                <div className="flex items-center justify-center mb-6">
                  <div className="border-t border-slate-600 flex-1" />
                  <span className="px-4 text-gray-400 text-sm font-medium">or continue with</span>
                  <div className="border-t border-slate-600 flex-1" />
                </div>

                <div className="flex gap-4 justify-center">
                  <button type="button" className="flex-1 py-3 px-4 bg-slate-800/50 backdrop-blur-sm border border-slate-600 hover:border-purple-500 rounded-xl text-white font-medium hover:bg-slate-700/50 transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
                    <span className="text-red-400">G</span>oogle
                  </button>
                  <button type="button" className="flex-1 py-3 px-4 bg-slate-800/50 backdrop-blur-sm border border-slate-600 hover:border-purple-500 rounded-xl text-white font-medium hover:bg-slate-700/50 transition-all duration-300 transform hover:scale-105 hover:shadow-lg">
                    <span className="text-purple-400">Git</span>Hub
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Minimal, safe custom scrollbar */}
      <style>{`
        .custom-scrollbar::-webkit-scrollbar { width: 6px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: rgba(15,23,42,0.5); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(147,51,234,0.5); border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(147,51,234,0.8); }
      `}</style>
    </div>
  );
};

export default AuthPopup;
