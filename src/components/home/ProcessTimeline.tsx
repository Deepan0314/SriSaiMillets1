import React from 'react';
import { motion } from 'framer-motion';
import { SectionEyebrow } from '../shared/SectionEyebrow';
const steps = [
{
  number: '01',
  title: 'Hand-Picked Seeds',
  description:
  'We start with heirloom seeds preserved by generations of farmers.',
  image:
  'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400'
},
{
  number: '02',
  title: 'Organic Farming',
  description:
  'Grown without synthetic pesticides, relying on natural ecosystem balance.',
  image:
  'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=400'
},
{
  number: '03',
  title: 'Traditional Processing',
  description:
  'Stone-ground and sun-dried to retain maximum nutritional value.',
  image:
  'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=400'
},
{
  number: '04',
  title: 'Quality Testing',
  description:
  'Rigorous checks ensure purity, taste, and safety in every batch.',
  image:
  'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&q=80&w=400'
},
{
  number: '05',
  title: 'Delivered Fresh',
  description: 'Packed sustainably and shipped directly to your kitchen.',
  image:
  'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400'
}];

export function ProcessTimeline() {
  return (
    <section className="py-16 sm:py-20 md:py-24 bg-cream relative">
      <div className="max-w-5xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <SectionEyebrow text="Our Process" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-charcoal">
            From Farm to Your Bowl
          </h2>
        </div>

        <div className="relative">
          {/* Center Line (Desktop) */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-borderCream -translate-x-1/2" />

          <div className="space-y-12 sm:space-y-16 md:space-y-24">
            {steps.map((step, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={step.number}
                  initial={{
                    opacity: 0,
                    y: 50
                  }}
                  whileInView={{
                    opacity: 1,
                    y: 0
                  }}
                  viewport={{
                    once: true,
                    margin: '-100px'
                  }}
                  transition={{
                    duration: 0.8
                  }}
                  className={`relative flex flex-col md:flex-row items-center gap-6 sm:gap-8 md:gap-16 ${isEven ? 'md:flex-row-reverse' : ''}`}>
                  
                  {/* Center Dot */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary ring-4 ring-cream z-10" />

                  {/* Content */}
                  <div
                    className={`flex-1 text-center md:text-left ${isEven ? 'md:text-right' : ''}`}>
                    
                    <span className="font-serif text-3xl sm:text-4xl md:text-5xl text-secondary/30 mb-2 sm:mb-4 block">
                      {step.number}
                    </span>
                    <h3 className="text-lg sm:text-xl md:text-2xl font-serif text-charcoal mb-2 sm:mb-3">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-charcoal/70 font-sans">
                      {step.description}
                    </p>
                  </div>

                  {/* Image */}
                  <div className="flex-1 w-full max-w-xs sm:max-w-sm">
                    <div className="aspect-[4/3] rounded-xl sm:rounded-2xl overflow-hidden shadow-lg border border-white/50">
                      <img
                        src={step.image}
                        alt={step.title}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                      
                    </div>
                  </div>
                </motion.div>);

            })}
          </div>
        </div>
      </div>
    </section>);

}