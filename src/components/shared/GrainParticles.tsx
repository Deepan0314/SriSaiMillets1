import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}
export function GrainParticles({ count = 30 }: {count?: number;}) {
  const [particles, setParticles] = useState<Particle[]>([]);
  useEffect(() => {
    const colors = [
    'bg-secondary/40',
    'bg-primary/20',
    'bg-accent/30',
    'bg-white/60'];

    const newParticles = Array.from({
      length: count
    }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * -20,
      color: colors[Math.floor(Math.random() * colors.length)]
    }));
    setParticles(newParticles);
  }, [count]);
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((p) =>
      <motion.div
        key={p.id}
        className={`absolute rounded-full ${p.color} blur-[1px]`}
        style={{
          width: p.size,
          height: p.size,
          left: `${p.x}%`,
          top: `${p.y}%`
        }}
        animate={{
          y: [0, -100, 0],
          x: [0, Math.random() * 50 - 25, 0],
          rotate: [0, 360],
          opacity: [0, 1, 0]
        }}
        transition={{
          duration: p.duration,
          repeat: Infinity,
          delay: p.delay,
          ease: 'linear'
        }} />

      )}
    </div>);

}