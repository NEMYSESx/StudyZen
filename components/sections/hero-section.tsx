'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import {
  ArrowRight,
  BookOpen,
  Brain,
  Zap,
  Target,
  Sparkles,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { TypewriterEffect } from '../common/typewriter-effect';
import Link from 'next/link';

const AnimatedBackground = dynamic(
  () =>
    import('../common/animated-background').then((mod) => ({
      default: mod.AnimatedBackground,
    })),
  {
    ssr: false,
    loading: () => <div className="absolute inset-0" />, // Placeholder for SSR
  },
);

export function HeroSection() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5 px-4 py-20 pt-16">
      {/* Client-only animated background */}
      <AnimatedBackground />

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <motion.h1
          className="text-5xl lg:text-7xl font-black mb-6 text-balance leading-tight"
          initial={{ opacity: 0, y: -50, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            duration: 1,
            delay: 0.2,
            type: 'spring',
            stiffness: 100,
          }}
        >
          <span className="inline-block">Transform Your </span>
          <span className="text-transparent bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text inline-block">
            Study Materials
          </span>
          <span className="inline-block"> Into </span>
          <span className="relative inline-block">
            Smart Learning
            {isClient && (
              <motion.div
                className="absolute -inset-2 bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg blur-lg"
                animate={{
                  opacity: [0, 0.5, 0],
                  scale: [0.8, 1.1, 0.8],
                }}
                transition={{
                  duration: 2,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: 'easeInOut',
                }}
              />
            )}
          </span>
        </motion.h1>

        <motion.p
          className="text-xl mb-12 text-pretty text-muted-foreground leading-relaxed max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.5 }}
        >
          <span className="inline-block">
            Upload your notes and documents. Our AI instantly creates{' '}
          </span>
          <span className="text-primary font-semibold relative inline-block">
            personalized quizzes
            {isClient && (
              <motion.div
                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-primary to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 2.1 }}
              />
            )}
          </span>
          <span className="inline-block"> and </span>
          <span className="text-accent font-semibold relative inline-block">
            practice tests
            {isClient && (
              <motion.div
                className="absolute -bottom-1 left-0 right-0 h-0.5 bg-gradient-to-r from-accent to-transparent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.8, delay: 2.4 }}
              />
            )}
          </span>
          <span className="inline-block">
            {' '}
            tailored to your learning style.
          </span>
        </motion.p>

        <motion.div
          className="text-lg mb-8 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.8 }}
        >
          <span className="text-muted-foreground">Experience the power of </span>
          <TypewriterEffect 
            words={['AI-driven learning', 'smart study tools', 'adaptive algorithms', 'intelligent tutoring']}
            className="text-primary font-semibold"
            speed={100}
            deleteSpeed={50}
            pauseTime={2000}
          />
        </motion.div>

        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 2.5 }}
        >
          <motion.div
            whileHover={
              isClient
                ? {
                    scale: 1.05,
                    boxShadow: '0 20px 40px rgba(var(--primary), 0.3)',
                  }
                : {}
            }
            whileTap={isClient ? { scale: 0.95 } : {}}
            className="relative"
          >
            <Link href="/dashboard">
              <Button
                size="lg"
                className="text-lg px-8 py-6 bg-slate-900 hover:bg-slate-800 font-semibold rounded-xl shadow-lg text-white group relative overflow-hidden"
              >
                {isClient && (
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">Start Learning Free</span>
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform relative z-10" />
              </Button>
            </Link>
          </motion.div>
          <motion.div
            whileHover={
              isClient
                ? {
                    scale: 1.05,
                    borderColor: 'rgba(var(--primary), 0.5)',
                  }
                : {}
            }
            whileTap={isClient ? { scale: 0.95 } : {}}
          >
            <Link href="/demo">
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 font-semibold rounded-xl border-2 hover:bg-primary/5 hover:text-primary bg-transparent backdrop-blur-sm"
              >
                Watch Demo
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          className="grid grid-cols-3 gap-8 max-w-md mx-auto"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 2.8 }}
        >
          {[
            { value: '50K+', label: 'Students', color: 'primary' },
            { value: '1M+', label: 'Quizzes', color: 'accent' },
            { value: '95%', label: 'Success', color: 'secondary' },
          ].map((stat, index) => (
            <motion.div
              key={index}
              whileHover={
                isClient
                  ? {
                      scale: 1.1,
                      rotateY: 10,
                      boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                    }
                  : {}
              }
              className="bg-card/50 backdrop-blur-sm rounded-lg p-3 border border-primary/10 relative overflow-hidden group"
              initial={{ opacity: 0, rotateX: -90 }}
              animate={{ opacity: 1, rotateX: 0 }}
              transition={{ duration: 0.6, delay: 3 + index * 0.1 }}
            >
              {isClient && (
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100"
                  transition={{ duration: 0.3 }}
                />
              )}
              <motion.div
                className={`text-2xl font-bold text-${stat.color} mb-1 relative z-10`}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                  duration: 0.5,
                  delay: 3.2 + index * 0.1,
                  type: 'spring',
                }}
              >
                {stat.value}
              </motion.div>
              <div className="text-xs font-medium text-muted-foreground relative z-10">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
