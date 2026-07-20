import React from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function CtaSection() {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-primary z-0" />
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary to-accent opacity-90 z-0" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          className="max-w-4xl mx-auto text-center glass-card rounded-3xl p-10 md:p-16 border-white/20"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-4xl md:text-6xl font-display font-bold text-white mb-6 tracking-tight">
            Ready to secure your <span className="text-accent">success</span>?
          </h2>
          <p className="text-blue-100 text-lg md:text-xl mb-10 max-w-2xl mx-auto font-light">
            Join thousands of Lebanese students mastering Biology with AI. Get early access and transform the way you study.
          </p>
          
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto" onSubmit={(e) => e.preventDefault()}>
            <Input 
              type="email" 
              placeholder="Enter your email" 
              className="h-14 rounded-full bg-white/10 border-white/20 text-white placeholder:text-blue-200/60 focus-visible:ring-accent"
              required
            />
            <Button size="lg" className="h-14 px-8 rounded-full bg-accent hover:bg-accent/90 text-white font-medium border-0 transition-all shadow-lg hover:scale-105 shrink-0" data-testid="button-cta-signup">
              Get Access
            </Button>
          </form>
          <p className="text-white/60 text-sm mt-4">
            No credit card required for early access.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
