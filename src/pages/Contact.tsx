import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Check, ArrowRight } from 'lucide-react';
import { SectionEyebrow } from '../components/shared/SectionEyebrow';
import { MagneticButton } from '../components/shared/MagneticButton';
const contactMethods = [
{
  icon: MapPin,
  label: 'Visit our home',
  value: '123 Organic Farm Road, Hyderabad 500033',
  action: 'Get directions'
},
{
  icon: Phone,
  label: 'Call us up',
  value: '+91 98765 43210',
  action: 'Mon–Sat · 9 to 6'
},
{
  icon: Mail,
  label: 'Drop a note',
  value: 'hello@srisaimillets.com',
  action: 'We reply within 24h'
}];

const faqs = [
{
  q: 'Do you ship internationally?',
  a: 'Right now we ship across India only. International shipping is in the works — sign up for our newsletter to know when it launches.'
},
{
  q: 'Are your products certified organic?',
  a: 'Yes. Every product carries India Organic & Jaivik Bharat certification. Our farms are inspected annually.'
},
{
  q: 'How long do the products last?',
  a: '6–9 months from manufacture when stored in a cool, dry place. We print the date on every pack.'
},
{
  q: 'Can I order in bulk?',
  a: "Absolutely — for cafés, gift hampers, or your own pantry. Email us and we'll send a wholesale rate card."
},
{
  q: 'Is there a subscription option?',
  a: 'Yes! Subscribe-and-save on your favourite ragi noodles or sweets, and get 10% off every delivery.'
},
{
  q: "What if I don't like the product?",
  a: "No worries — write to us within 7 days of delivery and we'll refund or replace. No questions asked."
}];

export function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };
  return (
    <div className="min-h-screen bg-cream pt-24 sm:pt-28 md:pt-32 pb-16 sm:pb-20 md:pb-24">
      <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
        {/* TOP — asymmetric split */}
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-8 sm:gap-12 md:gap-16 lg:gap-24 mb-16 sm:mb-20 md:mb-32">
          {/* LEFT — editorial headline + contact methods */}
          <div>
            <SectionEyebrow text="Say Hello" className="!justify-start !mb-4 sm:!mb-6" />
            <motion.h1
              initial={{
                opacity: 0,
                y: 20
              }}
              animate={{
                opacity: 1,
                y: 0
              }}
              className="text-3xl sm:text-5xl md:text-6xl lg:text-7xl font-serif text-charcoal leading-[0.95] mb-6 sm:mb-8 tracking-tight px-2 sm:px-0">
              
              Let's talk
              <br />
              <span className="italic text-primary">millets.</span>
            </motion.h1>
            <p className="text-xs sm:text-sm md:text-base lg:text-lg text-charcoal/70 font-sans leading-relaxed mb-8 sm:mb-12 max-w-md px-2 sm:px-0">
              Questions, recipes, partnership ideas — we read every message
              ourselves. Pick the channel that suits you best.
            </p>

            {/* Contact methods — inline editorial list, no card boxes */}
            <div className="space-y-1 border-t border-borderCream">
              {contactMethods.map((method, i) => {
                const Icon = method.icon;
                return (
                  <motion.a
                    href="#"
                    key={i}
                    initial={{
                      opacity: 0,
                      x: -20
                    }}
                    animate={{
                      opacity: 1,
                      x: 0
                    }}
                    transition={{
                      delay: 0.2 + i * 0.1
                    }}
                    className="grid grid-cols-[auto_1fr_auto] items-center gap-3 sm:gap-4 md:gap-6 py-4 sm:py-6 border-b border-borderCream group cursor-pointer hover:pl-1 sm:hover:pl-2 transition-all duration-300">
                    
                    <Icon className="w-4 h-4 sm:w-5 sm:h-5 text-primary" strokeWidth={1.5} />
                    <div>
                      <div className="font-accent text-[8px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.2em] text-charcoal/50 mb-1">
                        {method.label}
                      </div>
                      <div className="font-serif text-sm sm:text-lg md:text-xl text-charcoal group-hover:text-primary transition-colors">
                        {method.value}
                      </div>
                    </div>
                    <div className="hidden sm:flex items-center gap-2 font-accent text-[8px] sm:text-xs uppercase tracking-wider text-charcoal/40 group-hover:text-primary transition-colors">
                      {method.action}
                      <ArrowRight className="w-2 h-2 sm:w-3 sm:h-3 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </motion.a>);

              })}
            </div>
          </div>

          {/* RIGHT — form, no card wrapper, floating */}
          <motion.div
            initial={{
              opacity: 0,
              y: 30
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              delay: 0.3
            }}
            className="pt-0 sm:pt-0 lg:pt-28">
            
            <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8 px-2 sm:px-0">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                <div className="group">
                  <label className="font-accent text-[8px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.2em] text-charcoal/50 block mb-2 sm:mb-3">
                    Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="What should we call you?"
                    className="w-full bg-transparent border-0 border-b border-borderCream pb-2 sm:pb-3 font-serif text-base sm:text-lg text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-primary transition-colors text-sm sm:text-base" />
                  
                </div>
                <div className="group">
                  <label className="font-accent text-[8px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.2em] text-charcoal/50 block mb-2 sm:mb-3">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    className="w-full bg-transparent border-0 border-b border-borderCream pb-2 sm:pb-3 font-serif text-base sm:text-lg text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-primary transition-colors text-sm sm:text-base" />
                  
                </div>
              </div>

              <div className="group">
                <label className="font-accent text-[8px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.2em] text-charcoal/50 block mb-2 sm:mb-3">
                  Subject
                </label>
                <input
                  type="text"
                  required
                  placeholder="What's on your mind?"
                  className="w-full bg-transparent border-0 border-b border-borderCream pb-2 sm:pb-3 font-serif text-base sm:text-lg text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-primary transition-colors text-sm sm:text-base" />
                
              </div>

              <div className="group">
                <label className="font-accent text-[8px] sm:text-[10px] uppercase tracking-[0.15em] sm:tracking-[0.2em] text-charcoal/50 block mb-2 sm:mb-3">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Tell us more…"
                  className="w-full bg-transparent border-0 border-b border-borderCream pb-2 sm:pb-3 font-serif text-base sm:text-lg text-charcoal placeholder:text-charcoal/30 focus:outline-none focus:border-primary transition-colors resize-none text-sm sm:text-base" />
                
              </div>

              <div className="pt-2 sm:pt-4">
                <MagneticButton type="submit" className="text-sm sm:text-base">
                  {isSubmitted ?
                  <span className="flex items-center gap-2">
                      <Check className="w-4 h-4 sm:w-5 sm:h-5" /> Message sent
                    </span> :

                  <>
                      Send message <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
                    </>
                  }
                </MagneticButton>
              </div>
            </form>
          </motion.div>
        </div>

        {/* FAQ — 2-col magazine grid, no accordion */}
        <div className="max-w-6xl mx-auto border-t border-borderCream pt-12 sm:pt-16 md:pt-20">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-6 sm:gap-8 md:gap-12 mb-12 sm:mb-16">
            <div>
              <SectionEyebrow text="FAQs" className="!justify-start !mb-4 sm:!mb-6" />
              <h2 className="font-serif text-2xl sm:text-3xl md:text-4xl lg:text-5xl text-charcoal leading-tight px-2 sm:px-0">
                Quick answers to common questions.
              </h2>
            </div>
            <div className="font-sans text-xs sm:text-sm md:text-base text-charcoal/60 self-end lg:pl-12 px-2 sm:px-0">
              Still curious? Drop us a line above — we love a good question.
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 md:gap-x-16 gap-y-2 px-2 sm:px-0">
            {faqs.map((faq, i) =>
            <motion.div
              key={i}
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
                duration: 0.5,
                delay: i * 0.08
              }}
              className="py-6 sm:py-8 border-t border-borderCream group">
              
                <div className="flex items-start gap-2 sm:gap-3 mb-2 sm:mb-3">
                  <span className="font-accent text-[8px] sm:text-xs font-semibold text-primary/60 mt-1.5">
                    0{i + 1}
                  </span>
                  <h4 className="font-serif text-base sm:text-lg md:text-xl text-charcoal group-hover:text-primary transition-colors flex-1">
                    {faq.q}
                  </h4>
                </div>
                <p className="text-xs sm:text-sm md:text-base text-charcoal/60 font-sans leading-relaxed pl-5 sm:pl-7">
                  {faq.a}
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>);

}