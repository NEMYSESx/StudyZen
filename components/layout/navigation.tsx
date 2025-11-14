"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import Link from "next/link"

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3"
          >
            <div className="w-10 h-10 rounded-lg overflow-hidden">
              <img 
                src="/studyzen-icon.jpg" 
                alt="StudyZen Icon" 
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-2xl font-bold text-foreground">StudyZen</span>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-10">
            <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors text-lg">
              Features
            </a>
            <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors text-lg">
              Reviews
            </a>
            <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors text-lg">
              Pricing
            </a>
            <Link href="/test-db" className="text-muted-foreground hover:text-foreground transition-colors text-lg">
              Test DB
            </Link>
            <Link href="/auth/signin">
              <Button 
                variant="outline" 
                size="default"
                className="hover:bg-primary/10 hover:border-primary/50 hover:text-primary transition-all duration-200"
              >
                Sign In
              </Button>
            </Link>
            <Link href="/dashboard">
              <Button 
                size="default"
                className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 transition-all duration-200"
              >
                Get Started
              </Button>
            </Link>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button variant="ghost" size="default" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden py-6 border-t border-border"
          >
            <div className="flex flex-col space-y-6">
              <a href="#features" className="text-muted-foreground hover:text-foreground transition-colors text-lg">
                Features
              </a>
              <a href="#testimonials" className="text-muted-foreground hover:text-foreground transition-colors text-lg">
                Reviews
              </a>
              <a href="#pricing" className="text-muted-foreground hover:text-foreground transition-colors text-lg">
                Pricing
              </a>
              <Link href="/test-db" className="text-muted-foreground hover:text-foreground transition-colors text-lg">
                Test DB
              </Link>
              <div className="flex flex-col space-y-3 pt-4">
                <Link href="/auth/signin">
                  <Button 
                    variant="outline" 
                    size="default"
                    className="w-full hover:bg-primary/10 hover:border-primary/50 hover:text-primary transition-all duration-200"
                  >
                    Sign In
                  </Button>
                </Link>
                <Link href="/dashboard">
                  <Button 
                    size="default"
                    className="w-full bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 transition-all duration-200"
                  >
                    Get Started
                  </Button>
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </nav>
  )
}
