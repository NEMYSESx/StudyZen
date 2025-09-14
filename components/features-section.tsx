"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Upload, Brain, Target, Zap, FileText, BarChart3 } from "lucide-react"

const features = [
  {
    icon: Upload,
    title: "Smart Upload",
    description: "Drag & drop any study material - PDFs, notes, images, or documents. Our AI understands it all! 📚",
    color: "text-primary",
    bgColor: "bg-primary/20",
    emoji: "📤",
  },
  {
    icon: Brain,
    title: "AI Quiz Generation",
    description: "Advanced AI creates personalized quizzes, flashcards, and practice tests from your materials! 🤖",
    color: "text-accent",
    bgColor: "bg-accent/20",
    emoji: "🧠",
  },
  {
    icon: Target,
    title: "Adaptive Learning",
    description: "Questions adapt to your knowledge level, focusing on areas where you need the most practice! 🎯",
    color: "text-secondary",
    bgColor: "bg-secondary/20",
    emoji: "🎯",
  },
  {
    icon: Zap,
    title: "Instant Results",
    description: "Get immediate feedback and explanations to understand concepts better and learn faster! ⚡",
    color: "text-primary",
    bgColor: "bg-primary/20",
    emoji: "⚡",
  },
  {
    icon: FileText,
    title: "Multiple Formats",
    description: "Generate multiple choice, short answer, essay questions, and interactive flashcards! 📝",
    color: "text-accent",
    bgColor: "bg-accent/20",
    emoji: "📋",
  },
  {
    icon: BarChart3,
    title: "Progress Tracking",
    description: "Track your learning progress with detailed analytics and performance insights! 📊",
    color: "text-secondary",
    bgColor: "bg-secondary/20",
    emoji: "📈",
  },
]

export function FeaturesSection() {
  return (
    <section className="relative py-16 px-4 overflow-hidden bg-gradient-to-bl from-accent/5 via-background to-primary/5">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-32 right-16 w-32 h-32 bg-accent/10 rounded-full blur-2xl"
          animate={{
            scale: [1, 1.2, 1],
            y: [0, -20, 0],
          }}
          transition={{
            duration: 7,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-20 left-16 w-24 h-24 bg-primary/10 rounded-full blur-xl"
          animate={{
            scale: [1.1, 1, 1.1],
            x: [0, 15, 0],
          }}
          transition={{
            duration: 6,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <motion.div
          className="mb-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl lg:text-4xl font-black mb-4 text-balance leading-tight">
            Powerful Features for{" "}
            <span className="text-transparent bg-gradient-to-r from-accent to-secondary bg-clip-text">
              Smart Learning
            </span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed max-w-2xl mx-auto">
            AI-driven tools designed to transform how you study and retain information.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group"
            >
              <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-card/60 backdrop-blur-sm rounded-2xl overflow-hidden group-hover:bg-card/80 h-full">
                <CardContent className="p-6 flex items-start gap-4 h-full">
                  <motion.div
                    className={`w-12 h-12 rounded-xl ${feature.bgColor} flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 10 }}
                  >
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </motion.div>

                  <div className="flex-1">
                    <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors duration-300">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground text-sm text-pretty leading-relaxed">
                      {feature.description.replace(/[📚🤖🎯⚡📝📊🎉🌟📤📋📈]/gu, "").trim()}
                    </p>
                  </div>

                  <motion.div
                    className="text-xl flex-shrink-0"
                    animate={{
                      y: [0, -3, 0],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Number.POSITIVE_INFINITY,
                      delay: index * 0.3,
                    }}
                  >
                    {feature.emoji}
                  </motion.div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          className="max-w-2xl mx-auto p-6 bg-gradient-to-r from-primary/10 to-accent/10 rounded-2xl border border-primary/20 backdrop-blur-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-primary/20 flex items-center justify-center">
              <Zap className="w-5 h-5 text-primary" />
            </div>
            <h3 className="text-lg font-bold">Ready to Get Started?</h3>
          </div>
          <p className="text-sm text-muted-foreground text-pretty">
            Join thousands of students who are already acing their studies with StudyZen&apos;s AI-powered learning tools.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
