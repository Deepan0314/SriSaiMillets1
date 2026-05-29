import React from 'react';
import { motion } from 'framer-motion';
import { MagneticButton } from '../shared/MagneticButton';
export function Newsletter() {
  return (
    <section className="py-16 sm:py-20 md:py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5" />

      <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{
            opacity: 0,
            y: 30
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.8
          }}>
          
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-primary mb-4 sm:mb-6">
            Get Recipes. Get Goodness.
          </h2>
          <p className="text-sm sm:text-base md:text-lg text-charcoal/70 font-sans mb-6 sm:mb-8 md:mb-10 max-w-2xl mx-auto px-2 sm:px-0">
            Ragi recipes, millet meal ideas, and member-only offers — straight
            to your inbox. Wholesome inspiration, never spam.
          </p>

          <form
            className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 md:gap-4 max-w-xl mx-auto px-2 sm:px-0"
            onSubmit={(e) => e.preventDefault()}>
            
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full sm:flex-1 px-4 sm:px-6 py-3 sm:py-4 text-sm sm:text-base rounded-full bg-surface border border-borderCream focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all font-sans text-charcoal placeholder:text-charcoal/40"
              required />
            
            <MagneticButton
              type="submit"
              className="w-full sm:w-auto whitespace-nowrap text-sm sm:text-base">
              
              Subscribe Now
            </MagneticButton>
          </form>

          <p className="mt-4 sm:mt-6 text-xs sm:text-sm text-charcoal/50 font-sans px-2 sm:px-0">
            We respect your privacy. No spam, just wholesome goodness.
          </p>
        </motion.div>
      </div>
    </section>);

}