import React from 'react';
import { motion } from 'framer-motion';
interface SectionEyebrowProps {
  text: string;
  className?: string;
}
export function SectionEyebrow({ text, className = '' }: SectionEyebrowProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 10
      }}
      whileInView={{
        opacity: 1,
        y: 0
      }}
      viewport={{
        once: true,
        margin: '-50px'
      }}
      className={`flex items-center justify-center gap-3 mb-6 ${className}`}>
      
      <span className="text-secondary text-xs">✦</span>
      <span className="font-accent text-sm font-semibold tracking-[0.2em] uppercase text-primary">
        {text}
      </span>
      <span className="text-secondary text-xs">✦</span>
    </motion.div>);

}