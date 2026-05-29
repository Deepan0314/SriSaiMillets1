import React from 'react';
import { motion } from 'framer-motion';
import { Wheat, Sprout, Activity, Flame, X, Check } from 'lucide-react';
import { SectionEyebrow } from '../shared/SectionEyebrow';
const stats = [
{
  icon: Sprout,
  value: '5×',
  label: 'More Fibre',
  sub: 'than refined wheat'
},
{
  icon: Wheat,
  value: '100%',
  label: 'Gluten Free',
  sub: 'naturally'
},
{
  icon: Activity,
  value: 'Low',
  label: 'Glycemic Index',
  sub: 'steady energy'
},
{
  icon: Flame,
  value: '12g',
  label: 'Plant Protein',
  sub: 'per serving'
}];

const compare = [
{
  trait: 'Whole, unprocessed grain',
  refined: false,
  millet: true
},
{
  trait: 'Naturally gluten free',
  refined: false,
  millet: true
},
{
  trait: 'Slow-release carbs',
  refined: false,
  millet: true
},
{
  trait: 'Bleached & enriched',
  refined: true,
  millet: false
},
{
  trait: 'High glycemic spikes',
  refined: true,
  millet: false
},
{
  trait: 'Stripped of fibre',
  refined: true,
  millet: false
}];

export function HealthBenefits() {
  return (
    <section className="py-16 sm:py-20 md:py-28 bg-lightCream relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 md:mb-20">
          <SectionEyebrow text="Why Millets" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif text-charcoal leading-[1.05] mb-4 sm:mb-5">
            Tiny grains,
            <br />
            <span className="italic text-primary">enormous upgrade.</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base lg:text-lg text-charcoal/65 font-sans leading-relaxed px-2 sm:px-0">
            Ragi, foxtail, bajra & jowar are nutritional powerhouses — and they
            outperform refined grains on every metric that matters.
          </p>
        </div>

        {/* STAT STRIP — no boxes, divided by vertical lines */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          whileInView={{
            opacity: 1,
            y: 0
          }}
          viewport={{
            once: true
          }}
          transition={{
            duration: 0.7
          }}
          className="grid grid-cols-2 md:grid-cols-4 gap-y-8 sm:gap-y-12 mb-12 sm:mb-16 md:mb-24 border-y border-borderCream py-8 sm:py-12">
          
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={stat.label}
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
                  duration: 0.5,
                  delay: i * 0.1
                }}
                className={`flex flex-col items-center text-center px-2 sm:px-4 md:px-6 ${i < stats.length - 1 ? 'md:border-r md:border-borderCream' : ''}`}>
                
                <Icon className="w-4 h-4 sm:w-5 sm:h-5 md:w-6 md:h-6 text-primary mb-2 sm:mb-3 md:mb-4" strokeWidth={1.5} />
                <div className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-charcoal leading-none mb-2 sm:mb-3">
                  {stat.value}
                </div>
                <div className="font-accent text-[10px] sm:text-xs font-semibold text-charcoal uppercase tracking-[0.12em] sm:tracking-[0.15em] mb-1">
                  {stat.label}
                </div>
                <div className="text-[10px] sm:text-xs text-charcoal/50 font-sans italic">
                  {stat.sub}
                </div>
              </motion.div>);

          })}
        </motion.div>

        {/* COMPARE TABLE — refined vs millets */}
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
            once: true,
            margin: '-50px'
          }}
          transition={{
            duration: 0.7
          }}
          className="max-w-4xl mx-auto px-2 sm:px-0">
          
          <div className="text-center mb-6 sm:mb-8 md:mb-10">
            <span className="font-accent text-[10px] sm:text-xs font-semibold text-primary uppercase tracking-[0.15em] sm:tracking-[0.2em]">
              The Difference
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl md:text-4xl text-charcoal mt-2 sm:mt-3">
              Refined Grains <span className="text-charcoal/30">vs</span>{' '}
              Millets
            </h3>
          </div>

          <div className="rounded-2xl sm:rounded-3xl overflow-x-auto sm:overflow-visible border border-borderCream bg-surface">
            {/* Header row */}
            <div className="grid grid-cols-[1.2fr_auto_auto] items-center bg-lightCream px-3 sm:px-6 md:px-10 py-4 sm:py-5 border-b border-borderCream min-w-full sm:min-w-0">
              <div className="font-accent text-[10px] sm:text-xs uppercase tracking-wider text-charcoal/50">
                Trait
              </div>
              <div className="font-accent text-[10px] sm:text-xs uppercase tracking-wider text-charcoal/50 w-16 sm:w-20 text-center">
                Refined
              </div>
              <div className="font-accent text-[10px] sm:text-xs uppercase tracking-wider text-primary w-16 sm:w-20 text-center">
                Millets
              </div>
            </div>

            {/* Rows */}
            {compare.map((row, i) =>
            <motion.div
              key={i}
              initial={{
                opacity: 0,
                x: -10
              }}
              whileInView={{
                opacity: 1,
                x: 0
              }}
              viewport={{
                once: true
              }}
              transition={{
                duration: 0.4,
                delay: i * 0.06
              }}
              className={`grid grid-cols-[1.2fr_auto_auto] items-center px-3 sm:px-6 md:px-10 py-4 sm:py-5 ${i < compare.length - 1 ? 'border-b border-borderCream' : ''} hover:bg-lightCream/50 transition-colors min-w-full sm:min-w-0`}>
              
                <div className="font-serif text-xs sm:text-base md:text-lg text-charcoal">
                  {row.trait}
                </div>
                <div className="w-16 sm:w-20 flex justify-center">
                  {row.refined ?
                <Check className="w-4 h-4 sm:w-5 sm:h-5 text-charcoal/40" /> :

                <X className="w-4 h-4 sm:w-5 sm:h-5 text-charcoal/20" />
                }
                </div>
                <div className="w-16 sm:w-20 flex justify-center">
                  {row.millet ?
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <Check className="w-3 h-3 sm:w-4 sm:h-4 text-primary" strokeWidth={3} />
                    </div> :

                <X className="w-4 h-4 sm:w-5 sm:h-5 text-charcoal/20" />
                }
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>);

}