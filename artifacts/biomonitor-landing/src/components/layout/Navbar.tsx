import React, { useState, useEffect } from 'react';
import { Activity, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-background/80 backdrop-blur-lg border-b border-border shadow-sm py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 z-50">
            <Activity className={`w-8 h-8 ${scrolled ? 'text-primary' : 'text-accent'}`} />
            <span className={`text-xl font-display font-bold ${scrolled ? 'text-foreground' : 'text-white'}`}>
              BioMonitor AI
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className={`text-sm font-medium transition-colors hover:text-accent ${scrolled ? 'text-muted-foreground' : 'text-white/80'}`}>Features</a>
            <a href="#how-it-works" className={`text-sm font-medium transition-colors hover:text-accent ${scrolled ? 'text-muted-foreground' : 'text-white/80'}`}>How it works</a>
            <a href="#faq" className={`text-sm font-medium transition-colors hover:text-accent ${scrolled ? 'text-muted-foreground' : 'text-white/80'}`}>FAQ</a>
            <Button className={`rounded-full px-6 transition-all hover:scale-105 ${scrolled ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'bg-white text-primary hover:bg-white/90'}`} data-testid="nav-login">
              Sign In
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden z-50 p-2"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className={`w-6 h-6 ${scrolled ? 'text-foreground' : 'text-white'}`} />
            ) : (
              <Menu className={`w-6 h-6 ${scrolled ? 'text-foreground' : 'text-white'}`} />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background pt-24 px-6 md:hidden"
          >
            <div className="flex flex-col gap-6 text-center">
              <a href="#features" className="text-2xl font-display font-medium text-foreground" onClick={() => setMobileMenuOpen(false)}>Features</a>
              <a href="#how-it-works" className="text-2xl font-display font-medium text-foreground" onClick={() => setMobileMenuOpen(false)}>How it works</a>
              <a href="#faq" className="text-2xl font-display font-medium text-foreground" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
              <Button size="lg" className="mt-8 rounded-full w-full bg-primary text-white" onClick={() => setMobileMenuOpen(false)}>
                Sign In
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
