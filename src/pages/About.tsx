import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { SectionEyebrow } from '../components/shared/SectionEyebrow';
const manifesto = [
{
  n: '01',
  title: 'Source Direct',
  body: 'We buy our grains straight from small farms in Karnataka, Tamil Nadu and Andhra Pradesh. No middlemen. Fair prices. Real relationships.'
},
{
  n: '02',
  title: 'Grow Organic',
  body: 'Every grain is cultivated without synthetic pesticides or chemical fertilisers. Our soil is alive, our water is clean, our farms are certified.'
},
{
  n: '03',
  title: 'Process Gently',
  body: 'We stone-grind, sun-dry and hand-pack. No bleaching, no preservatives, no shortcuts. The grain is the star — we just get out of its way.'
},
{
  n: '04',
  title: 'Make it Delicious',
  body: 'Healthy is only useful if you actually eat it. We turn ragi, foxtail and bajra into the noodles, sweets and snacks your family will ask for.'
}];

const stats = [
{
  value: '200+',
  label: 'Partner Farmers'
},
{
  value: '50K kg',
  label: 'Grains Harvested'
},
{
  value: '10K+',
  label: 'Happy Families'
},
{
  value: '2018',
  label: 'Established'
}];

export function About() {
  return (
    <div className="min-h-screen bg-cream pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 md:pb-24">
      {/* HERO — magazine cover style */}
      <section className="max-w-5xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 mb-16 sm:mb-20 md:mb-32">
        <div className="flex items-center gap-2 sm:gap-3 mb-6 sm:mb-8 justify-center flex-wrap">
          <span className="font-accent text-[10px] sm:text-xs font-semibold text-primary uppercase tracking-[0.2em] sm:tracking-[0.25em]">
            Est. 2018
          </span>
          <span className="w-6 sm:w-8 h-px bg-borderCream" />
          <span className="font-accent text-[10px] sm:text-xs font-semibold text-charcoal/40 uppercase tracking-[0.2em] sm:tracking-[0.25em]">
            Hyderabad, India
          </span>
        </div>

        <motion.h1
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          className="text-3xl sm:text-5xl md:text-6xl lg:text-8xl font-serif text-charcoal text-center leading-[0.95] mb-8 sm:mb-10 tracking-tight px-2 sm:px-0">
          
          Old grains.
          <br />
          <span className="italic text-primary">New cravings.</span>
        </motion.h1>

        <motion.div
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            delay: 0.2
          }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-12 items-start max-w-4xl mx-auto px-2 sm:px-0">
          
          <div className="md:col-span-1 font-serif text-lg sm:text-xl md:text-2xl text-primary italic leading-snug">
            "A bowl of millets is a quiet act of going back home."
          </div>
          <div className="md:col-span-2 text-xs sm:text-sm md:text-base text-charcoal/70 font-sans leading-relaxed">
            Srisai Millets was born from a simple idea: take India's forgotten
            ancient grains — ragi, foxtail, bajra, jowar — and turn them into
            the everyday foods we already love. Noodles. Sweets. Snacks. All
            wholesome, all organic, all unapologetically traditional.
          </div>
        </motion.div>
      </section>

      {/* MANIFESTO — numbered editorial list */}
      <section className="max-w-5xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 mb-16 sm:mb-20 md:mb-32">
        <div className="text-center mb-12 sm:mb-16 md:mb-20">
          <SectionEyebrow text="Our Manifesto" />
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif text-charcoal">
            Four promises, kept daily.
          </h2>
        </div>

        <div className="space-y-0">
          {manifesto.map((item, i) =>
          <motion.div
            key={item.n}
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
              margin: '-80px'
            }}
            transition={{
              duration: 0.6,
              delay: i * 0.1
            }}
            className={`grid grid-cols-[auto_1fr] md:grid-cols-[140px_1fr_auto] gap-4 sm:gap-6 md:gap-12 items-start py-6 sm:py-8 md:py-10 group ${i < manifesto.length - 1 ? 'border-b border-borderCream' : ''}`}>
            
              <div className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-primary/30 group-hover:text-primary transition-colors duration-500 leading-none">
                {item.n}
              </div>
              <div>
                <h3 className="font-serif text-lg sm:text-2xl md:text-3xl text-charcoal mb-2 sm:mb-3">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm md:text-base lg:text-lg text-charcoal/65 font-sans leading-relaxed max-w-2xl">
                  {item.body}
                </p>
              </div>
              <ArrowRight className="hidden md:block w-6 h-6 text-charcoal/20 group-hover:text-primary group-hover:translate-x-1 transition-all duration-300 mt-2 self-start" />
            </motion.div>
          )}
        </div>
      </section>

      {/* STATS — minimal floating, no panel */}
      <section className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 mb-16 sm:mb-20 md:mb-32">
        <div className="grid grid-cols-2 md:grid-cols-4">
          {stats.map((stat, i) =>
          <motion.div
            key={stat.label}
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
              duration: 0.6,
              delay: i * 0.1
            }}
            className={`text-center py-6 sm:py-8 md:py-10 ${i < stats.length - 1 ? 'md:border-r border-borderCream' : ''} ${i % 2 === 0 ? 'border-r border-borderCream md:border-r' : ''}`}>
            
              <div className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-charcoal mb-2 sm:mb-3 leading-none">
                {stat.value}
              </div>
              <div className="font-accent text-[10px] sm:text-xs font-semibold text-charcoal/50 uppercase tracking-[0.15em] sm:tracking-[0.18em]">
                {stat.label}
              </div>
            </motion.div>
          )}
        </div>
      </section>

      {/* FOUNDER NOTE — image left, quote right */}
      <section className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12 lg:gap-20 items-center">
          <motion.div
            initial={{
              opacity: 0,
              x: -30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8
            }}
            className="relative aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden">
            
            <img
              src="https://images.unsplash.com/photo-1595856724083-d532462e2124?auto=format&fit=crop&q=80&w=1000"
              alt="Founder in the millet fields"
              className="w-full h-full object-cover" />
            
            <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 flex items-center gap-2 sm:gap-3">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-cream/90 backdrop-blur-sm flex items-center justify-center font-serif italic text-primary text-lg sm:text-xl">
                S
              </div>
              <div className="text-cream font-accent text-[10px] sm:text-xs">
                <div className="font-semibold tracking-wider uppercase">
                  From the Founder
                </div>
                <div className="opacity-80">Srinivas R., Hyderabad</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{
              opacity: 0,
              x: 30
            }}
            whileInView={{
              opacity: 1,
              x: 0
            }}
            viewport={{
              once: true
            }}
            transition={{
              duration: 0.8
            }}>
            
            <span className="font-serif text-5xl sm:text-6xl md:text-7xl text-primary/30 leading-none block mb-4">
              "
            </span>
            <p className="font-serif text-lg sm:text-2xl md:text-3xl text-charcoal italic leading-snug mb-6 sm:mb-8 px-2 sm:px-0">
              My grandmother fed me ragi porridge every morning. I didn't know
              it then, but she was handing me a piece of India that the world
              was forgetting. Srisai is my way of handing it back.
            </p>
            <div className="flex items-center gap-4 px-2 sm:px-0">
              <div className="font-serif italic text-lg sm:text-2xl text-primary">
                — Srinivas
              </div>
              <div className="w-12 h-px bg-borderCream" />
              <div className="font-accent text-xs uppercase tracking-wider text-charcoal/50">
                Founder & Farmer
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>);

}