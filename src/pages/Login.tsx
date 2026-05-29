import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, ArrowRight } from 'lucide-react';
import { GrainParticles } from '../components/shared/GrainParticles';
import { MagneticButton } from '../components/shared/MagneticButton';
export function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  return (
    <div className="min-h-screen flex">
      {/* Left Form Panel */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center px-4 sm:px-8 md:px-16 lg:px-24 py-16 sm:py-20 md:py-24 lg:py-32 bg-cream relative z-10">
        <div className="max-w-md w-full mx-auto">
          <div className="mb-6 sm:mb-8 md:mb-10">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif text-charcoal mb-2 sm:mb-3">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-xs sm:text-sm md:text-base text-charcoal/60 font-sans">
              {isLogin ?
              'Enter your details to access your account.' :
              'Join the Srisai family for healthy living.'}
            </p>
          </div>

          {/* Toggle */}
          <div className="flex p-1 bg-lightCream rounded-full mb-6 sm:mb-8 border border-borderCream relative">
            <button
              onClick={() => setIsLogin(true)}
              className={`flex-1 py-2 rounded-full font-accent text-xs sm:text-sm font-semibold transition-colors relative z-10 ${isLogin ? 'text-white' : 'text-charcoal/60'}`}>
              
              Login
            </button>
            <button
              onClick={() => setIsLogin(false)}
              className={`flex-1 py-2 rounded-full font-accent text-xs sm:text-sm font-semibold transition-colors relative z-10 ${!isLogin ? 'text-white' : 'text-charcoal/60'}`}>
              
              Sign Up
            </button>
            <motion.div
              className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-primary rounded-full z-0"
              animate={{
                left: isLogin ? '4px' : 'calc(50%)'
              }}
              transition={{
                type: 'spring',
                stiffness: 300,
                damping: 30
              }} />
            
          </div>

          {/* Form */}
          <form className="space-y-4 sm:space-y-5" onSubmit={(e) => e.preventDefault()}>
            {!isLogin &&
            <div className="space-y-2">
                <label className="text-xs sm:text-sm font-accent font-medium text-charcoal/70">
                  Full Name
                </label>
                <input
                type="text"
                required
                className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl text-sm sm:text-base bg-surface border border-borderCream focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
              
              </div>
            }
            <div className="space-y-2">
              <label className="text-xs sm:text-sm font-accent font-medium text-charcoal/70">
                Email Address
              </label>
              <input
                type="email"
                required
                className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl text-sm sm:text-base bg-surface border border-borderCream focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all" />
              
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-xs sm:text-sm font-accent font-medium text-charcoal/70">
                  Password
                </label>
                {isLogin &&
                <a
                  href="#"
                  className="text-[10px] sm:text-xs text-primary hover:underline font-accent">
                  
                    Forgot?
                  </a>
                }
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  className="w-full px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl text-sm sm:text-base bg-surface border border-borderCream focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary transition-all pr-10" />
                
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-charcoal/40 hover:text-primary transition-colors">
                  
                  {showPassword ?
                  <EyeOff className="w-4 h-4 sm:w-5 sm:h-5" /> :

                  <Eye className="w-4 h-4 sm:w-5 sm:h-5" />
                  }
                </button>
              </div>
            </div>

            <MagneticButton type="submit" className="w-full mt-6 sm:mt-8 text-sm sm:text-base">
              {isLogin ? 'Sign In' : 'Create Account'}{' '}
              <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4 ml-2" />
            </MagneticButton>
          </form>

          <div className="mt-6 sm:mt-8 relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-borderCream"></div>
            </div>
            <div className="relative flex justify-center text-xs sm:text-sm">
              <span className="px-4 bg-cream text-charcoal/40 font-sans">
                Or continue with
              </span>
            </div>
          </div>

          <div className="mt-6 sm:mt-8 grid grid-cols-2 gap-3 sm:gap-4">
            <button className="flex items-center justify-center gap-2 py-2 sm:py-3 px-3 sm:px-4 border border-borderCream rounded-lg sm:rounded-xl bg-surface hover:bg-cream transition-colors font-accent text-[10px] sm:text-sm font-medium text-charcoal">
              <img
                src="https://www.svgrepo.com/show/475656/google-color.svg"
                alt="Google"
                className="w-4 h-4 sm:w-5 sm:h-5" />
              
              <span className="hidden sm:inline">Google</span>
            </button>
            <button className="flex items-center justify-center gap-2 py-2 sm:py-3 px-3 sm:px-4 border border-borderCream rounded-lg sm:rounded-xl bg-surface hover:bg-cream transition-colors font-accent text-[10px] sm:text-sm font-medium text-charcoal">
              <img
                src="https://www.svgrepo.com/show/511330/apple-173.svg"
                alt="Apple"
                className="w-4 h-4 sm:w-5 sm:h-5" />
              
              <span className="hidden sm:inline">Apple</span>
            </button>
          </div>
        </div>
      </div>

      {/* Right Image Panel */}
      <div className="hidden lg:block w-1/2 bg-darkGreen relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=1200')] bg-cover bg-center opacity-30 mix-blend-overlay" />
        <GrainParticles count={50} />

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 md:p-12 lg:p-16">
          <motion.div
            initial={{
              opacity: 0,
              scale: 0.9
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            transition={{
              duration: 1
            }}
            className="max-w-md">
            
            <div className="w-16 h-16 md:w-20 md:h-20 bg-secondary rounded-full flex items-center justify-center text-white mx-auto mb-6 md:mb-8 shadow-2xl">
              <span className="font-serif italic text-3xl md:text-4xl leading-none">S</span>
            </div>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-serif text-white mb-4 md:mb-6">
              Nourish Your Body,
              <br />
              Respect The Earth.
            </h2>
            <p className="text-sm md:text-base lg:text-lg text-lightCream/80 font-sans">
              Join thousands of families who have made the switch to
              traditional, organic millets.
            </p>
          </motion.div>
        </div>
      </div>
    </div>);

}