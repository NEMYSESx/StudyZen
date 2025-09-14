'use client';

import { motion } from 'framer-motion';
import { BookOpen, Brain, Zap, Target, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

export function AnimatedBackground() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const floatingIcons = [
    { Icon: BookOpen, delay: 0, x: 100, y: 200 },
    { Icon: Brain, delay: 1, x: -150, y: 150 },
    { Icon: Zap, delay: 2, x: 200, y: -100 },
    { Icon: Target, delay: 0.5, x: -200, y: -150 },
    { Icon: Sparkles, delay: 1.5, x: 150, y: -200 },
  ];

  return (
    <>
      <motion.div
        className="absolute inset-0 opacity-30"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, rgba(var(--primary), 0.1), transparent 40%)`,
        }}
      />

      <div className="absolute inset-0 overflow-hidden">
        {floatingIcons.map(({ Icon, delay, x, y }, index) => (
          <motion.div
            key={index}
            className="absolute opacity-20"
            style={{ left: `50%`, top: `50%` }}
            animate={{
              x: [x, x + 50, x - 30, x],
              y: [y, y - 40, y + 20, y],
              rotate: [0, 180, 360],
              scale: [1, 1.2, 0.8, 1],
            }}
            transition={{
              duration: 8 + index,
              repeat: Number.POSITIVE_INFINITY,
              ease: 'easeInOut',
              delay: delay,
            }}
          >
            <Icon className="w-8 h-8 text-primary" />
          </motion.div>
        ))}

        <motion.div
          className="absolute top-20 left-20 w-32 h-32 bg-gradient-to-r from-primary/20 to-accent/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.5, 1],
            opacity: [0.3, 0.7, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-32 right-32 w-40 h-40 bg-gradient-to-l from-accent/20 to-secondary/20 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.6, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: 'easeInOut',
            delay: 1,
          }}
        />
      </div>
    </>
  );
}
