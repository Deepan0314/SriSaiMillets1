import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
interface MagneticButtonProps extends
  React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'ghost';
  className?: string;
}
export function MagneticButton({
  children,
  variant = 'primary',
  className = '',
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({
    x: 0,
    y: 0
  });
  const handleMouse = (e: React.MouseEvent<HTMLButtonElement>) => {
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current!.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({
      x: middleX * 0.2,
      y: middleY * 0.2
    });
  };
  const reset = () => {
    setPosition({
      x: 0,
      y: 0
    });
  };
  const baseStyles =
  'relative px-8 py-4 rounded-full font-accent font-semibold text-sm tracking-wide transition-colors duration-300 overflow-hidden group';
  const variants = {
    primary: 'bg-primary text-white hover:bg-darkGreen shadow-soft',
    ghost:
    'bg-transparent text-primary border border-primary hover:bg-primary hover:text-white'
  };
  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      animate={{
        x: position.x,
        y: position.y
      }}
      transition={{
        type: 'spring',
        stiffness: 150,
        damping: 15,
        mass: 0.1
      }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}>
      
      <span className="relative z-10 flex items-center justify-center gap-2">
        {children}
      </span>
      {variant === 'primary' &&
      <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_1.5s_infinite]" />
      }
    </motion.button>);

}