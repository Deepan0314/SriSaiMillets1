import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { categories, products } from '../../data/products';
import { SectionEyebrow } from '../shared/SectionEyebrow';
import { Link } from 'react-router-dom';
export function CategoriesCarousel() {
  const [hoveredIndex, setHoveredIndex] = useState(0);
  // Enrich categories with product counts
  const enriched = categories.map((cat) => ({
    ...cat,
    count: products.filter((p) => p.category === cat.name).length
  }));
  return (
    <section className="py-16 sm:py-20 md:py-28 bg-cream">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] items-end gap-4 sm:gap-6 mb-8 sm:mb-12 lg:mb-20 border-b border-borderCream pb-6 sm:pb-8 lg:pb-10">
          <div>
            <SectionEyebrow
              text="The Pantry"
              className="!justify-start !mb-3 sm:!mb-5" />
            
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-charcoal leading-[1.05] tracking-tight">
              A bowl for
              <br />
              <span className="italic text-primary">every craving.</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-charcoal/60 font-sans max-w-xs lg:max-w-sm lg:text-right px-2 sm:px-0">
            Six pantry essentials. One philosophy: ancient grains made
            irresistibly easy to eat.
          </p>
        </div>

        {/* TWO-COLUMN EDITORIAL LIST + STICKY PREVIEW */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-6 sm:gap-8 md:gap-12 lg:gap-20 items-start">
          {/* LEFT — text-led category list */}
          <div
            className="flex flex-col"
            onMouseLeave={() => setHoveredIndex(0)}>
            
            {enriched.map((cat, i) => {
              const isActive = hoveredIndex === i;
              return (
                <motion.a
                  href="#"
                  key={cat.name}
                  onMouseEnter={() => setHoveredIndex(i)}
                  initial={{
                    opacity: 0,
                    y: 20
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0
                  }}
                  viewport={{
                    once: true,
                    margin: '-50px'
                  }}
                  transition={{
                    duration: 0.5,
                    delay: i * 0.08
                  }}
                  className={`group grid grid-cols-[auto_1fr_auto] items-center gap-3 sm:gap-4 lg:gap-6 py-4 sm:py-6 lg:py-8 border-b border-borderCream transition-all duration-500 ${isActive ? 'lg:pl-4' : ''}`}>
                  
                  {/* Number */}
                  <span
                    className={`font-accent text-xs sm:text-sm font-medium tabular-nums transition-colors duration-500 ${isActive ? 'text-primary' : 'text-charcoal/30'}`}>
                    
                    0{i + 1}
                  </span>

                  {/* Name + count */}
                  <div className="flex items-baseline flex-wrap gap-2 sm:gap-x-4 gap-y-1">
                    <h3
                      className={`font-serif text-xl sm:text-3xl md:text-4xl lg:text-5xl transition-colors duration-500 ${isActive ? 'text-primary italic' : 'text-charcoal'}`}>
                      
                      {cat.name}
                    </h3>
                    <span className="font-accent text-[10px] sm:text-xs uppercase tracking-[0.15em] sm:tracking-[0.18em] text-charcoal/40">
                      {cat.count} {cat.count === 1 ? 'product' : 'products'}
                    </span>
                  </div>

                  {/* Mobile inline thumbnail */}
                  <div className="lg:hidden w-10 h-10 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl overflow-hidden shrink-0">
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="w-full h-full object-cover" />
                    
                  </div>

                  {/* Arrow (desktop) */}
                  <div
                    className={`hidden lg:flex items-center gap-2 transition-all duration-500 ${isActive ? 'opacity-100 translate-x-0 text-primary' : 'opacity-0 -translate-x-3 text-charcoal/40'}`}>
                    
                    <span className="font-accent text-xs uppercase tracking-[0.18em]">
                    <Link to="/products">  Shop</Link>
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </motion.a>);

            })}
          </div>

          {/* RIGHT — sticky preview image (desktop only) */}
          <div className="hidden lg:block sticky top-20 lg:top-32">
            <div className="relative aspect-[4/5] rounded-2xl lg:rounded-3xl overflow-hidden bg-lightCream">
              <AnimatePresence mode="wait">
                <motion.img
                  key={enriched[hoveredIndex].image}
                  src={enriched[hoveredIndex].image}
                  alt={enriched[hoveredIndex].name}
                  initial={{
                    opacity: 0,
                    scale: 1.08
                  }}
                  animate={{
                    opacity: 1,
                    scale: 1
                  }}
                  exit={{
                    opacity: 0,
                    scale: 1.02
                  }}
                  transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1]
                  }}
                  className="absolute inset-0 w-full h-full object-cover" />
                
              </AnimatePresence>

              {/* Bottom info bar */}
              <div className="absolute bottom-0 inset-x-0 p-4 lg:p-6 bg-gradient-to-t from-charcoal/80 via-charcoal/40 to-transparent">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={enriched[hoveredIndex].name}
                    initial={{
                      opacity: 0,
                      y: 10
                    }}
                    animate={{
                      opacity: 1,
                      y: 0
                    }}
                    exit={{
                      opacity: 0,
                      y: -10
                    }}
                    transition={{
                      duration: 0.4
                    }}
                    className="flex items-end justify-between gap-3 lg:gap-4">
                    
                    <div>
                      <div className="font-accent text-[8px] lg:text-[10px] uppercase tracking-[0.15em] lg:tracking-[0.2em] text-cream/70 mb-1">
                        0{hoveredIndex + 1} / 0{enriched.length}
                      </div>
                      <div className="font-serif text-lg lg:text-2xl text-cream italic leading-tight">
                        {enriched[hoveredIndex].name}
                      </div>
                    </div>
                    <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-full bg-cream text-primary flex items-center justify-center shrink-0 shadow-lg">
                      <ArrowUpRight className="w-4 h-4 lg:w-5 lg:h-5" />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}