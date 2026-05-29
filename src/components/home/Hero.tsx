import React, { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue } from
'framer-motion';
import { ChevronDown } from 'lucide-react';
import { MagneticButton } from '../shared/MagneticButton';
import { GrainParticles } from '../shared/GrainParticles';
import { Link } from 'react-router-dom';
export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start']
  });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  // Mouse parallax
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springConfig = {
    damping: 25,
    stiffness: 150
  };
  const mouseXSpring = useSpring(mouseX, springConfig);
  const mouseYSpring = useSpring(mouseY, springConfig);
  const handleMouseMove = (e: React.MouseEvent) => {
    const { clientX, clientY } = e;
    const { innerWidth, innerHeight } = window;
    const x = (clientX / innerWidth - 0.5) * 2; // -1 to 1
    const y = (clientY / innerHeight - 0.5) * 2;
    mouseX.set(x);
    mouseY.set(y);
  };
  const titleWords = 'Ancient Grains.'.split(' ');
  const subtitleWords = 'Modern Bites.'.split(' ');
  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden bg-cream">
      
      {/* Background Wash — soft white with green atmospheric glows */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,1)_0%,rgba(244,249,244,1)_100%)]" />
      {/* Subtle green glows */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(102,187,106,0.18)_0%,transparent_55%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(46,125,50,0.12)_0%,transparent_60%)]" />

      {/* Soft Blobs */}
      <motion.div
        style={{
          x: useTransform(mouseXSpring, [-1, 1], [-30, 30]),
          y: useTransform(mouseYSpring, [-1, 1], [-30, 30])
        }}
        className="absolute top-1/4 left-1/4 w-40 h-40 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-primary/5 rounded-full blur-3xl" />
      
      <motion.div
        style={{
          x: useTransform(mouseXSpring, [-1, 1], [30, -30]),
          y: useTransform(mouseYSpring, [-1, 1], [30, -30])
        }}
        className="absolute bottom-1/4 right-1/4 w-48 h-48 sm:w-72 sm:h-72 md:w-96 md:h-96 lg:w-[30rem] lg:h-[30rem] bg-secondary/5 rounded-full blur-3xl" />
      

      {/* Parallax Images */}
      <motion.div
        style={{
          x: useTransform(mouseXSpring, [-1, 1], [-50, 50]),
          y: useTransform(mouseYSpring, [-1, 1], [-50, 50]),
          rotate: -12
        }}
        className="absolute top-[15%] left-[10%] w-20 sm:w-28 md:w-40 lg:w-48 opacity-80 mix-blend-multiply">
        
        <img
          src="https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&q=80&w=400"
          alt="Millet"
          className="rounded-full blur-[1px]" />
        
      </motion.div>

      <motion.div
        style={{
          x: useTransform(mouseXSpring, [-1, 1], [80, -80]),
          y: useTransform(mouseYSpring, [-1, 1], [80, -80]),
          rotate: 15
        }}
        className="absolute bottom-[10%] right-[5%] w-32 sm:w-48 md:w-56 lg:w-72 opacity-95 shadow-2xl rounded-full overflow-hidden ring-1 ring-primary/10">
        
        <img
          src="https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=600"
          alt="Bowl of grains"
          className="scale-110" />
        
      </motion.div>

      <GrainParticles count={40} />

      {/* Main Content */}
      <motion.div
        style={{
          y,
          opacity
        }}
        className="relative z-10 text-center px-3 sm:px-4 max-w-5xl mx-auto mt-8 sm:mt-16">
        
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
            duration: 0.8,
            delay: 0.2
          }}
          className="inline-flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6 flex-wrap justify-center">
          
          <span className="text-secondary text-sm">✦</span>
          <span className="font-accent text-xs sm:text-sm font-semibold tracking-[0.15em] sm:tracking-[0.2em] uppercase text-primary">
            Millet Noodles · Ragi Sweets · Whole Goodness
          </span>
          <span className="text-secondary text-sm">✦</span>
        </motion.div>

        <h1 className="font-serif text-3xl sm:text-5xl md:text-7xl lg:text-8xl text-charcoal leading-[1.1] mb-4 sm:mb-6 tracking-tight">
          <div className="overflow-hidden pb-2">
            {titleWords.map((word, i) =>
            <motion.span
              key={i}
              initial={{
                y: '100%',
                opacity: 0
              }}
              animate={{
                y: 0,
                opacity: 1
              }}
              transition={{
                duration: 0.8,
                delay: 0.4 + i * 0.1,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="inline-block mr-4">
              
                {word}
              </motion.span>
            )}
          </div>
          <div className="overflow-hidden">
            {subtitleWords.map((word, i) =>
            <motion.span
              key={i}
              initial={{
                y: '100%',
                opacity: 0
              }}
              animate={{
                y: 0,
                opacity: 1
              }}
              transition={{
                duration: 0.8,
                delay: 0.6 + i * 0.1,
                ease: [0.22, 1, 0.36, 1]
              }}
              className="inline-block mr-4 italic text-secondary">
              
                {word}
              </motion.span>
            )}
          </div>
        </h1>

        <motion.p
          initial={{
            opacity: 0,
            y: 20
          }}
          animate={{
            opacity: 1,
            y: 0
          }}
          transition={{
            duration: 0.8,
            delay: 0.9
          }}
          className="text-sm sm:text-base md:text-lg lg:text-xl text-charcoal/80 max-w-2xl mx-auto mb-6 sm:mb-10 font-sans px-2 sm:px-0">
          
          From slurp-worthy ragi noodles to soul-warming ragi sweets — wholesome
          millet foods that taste as good as they're good for you.
        </motion.p>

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
            duration: 0.8,
            delay: 1.1
          }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4">
          
          <MagneticButton variant="primary"><Link to="/products"> Shop Now </Link></MagneticButton>
          
        </motion.div>

        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          transition={{
            duration: 1,
            delay: 1.5
          }}
          className="mt-16 flex items-center justify-center gap-6 text-sm font-accent text-charcoal/60">
          
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" /> 100%
            Organic
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-secondary" /> Farmer
            Direct
          </span>
          <span className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" /> No
            Preservatives
          </span>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{
          opacity: 0
        }}
        animate={{
          opacity: 1
        }}
        transition={{
          delay: 2,
          duration: 1
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-primary/50">
        
        <span className="text-xs font-accent tracking-widest uppercase">
          Scroll
        </span>
        <motion.div
          animate={{
            y: [0, 8, 0]
          }}
          transition={{
            duration: 1.5,
            repeat: Infinity,
            ease: 'easeInOut'
          }}>
          
          <ChevronDown className="w-4 h-4" />
        </motion.div>
      </motion.div>
    </section>);

}