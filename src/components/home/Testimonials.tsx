import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../../data/products';
import { SectionEyebrow } from '../shared/SectionEyebrow';
export function Testimonials() {
  return (
    <section className="py-24 bg-lightCream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <SectionEyebrow text="What People Say" />
          <h2 className="text-4xl md:text-5xl font-serif text-charcoal mb-6">
            Healthier Homes, One Bowl at a Time
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) =>
          <motion.div
            key={testimonial.id}
            initial={{
              opacity: 0,
              y: 40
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
              duration: 0.6,
              delay: index * 0.2
            }}
            className="bg-surface p-8 rounded-3xl border border-borderCream relative shadow-soft">
            
              <Quote className="absolute top-8 right-8 w-10 h-10 text-secondary/20" />

              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) =>
              <Star
                key={i}
                className="w-5 h-5 fill-secondary text-secondary" />

              )}
              </div>

              <p className="text-charcoal/80 font-sans text-lg leading-relaxed mb-8 italic">
                "{testimonial.text}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-serif font-semibold text-xl">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-accent font-semibold text-charcoal">
                    {testimonial.name}
                  </h4>
                  <p className="text-sm text-charcoal/50 font-sans">
                    {testimonial.location}
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </section>);

}