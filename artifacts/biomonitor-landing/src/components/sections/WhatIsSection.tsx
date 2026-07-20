import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Microscope } from 'lucide-react';
import cellDiagram from '@assets/generated_images/cell-diagram.jpg';
import aiBrain from '@assets/generated_images/ai-brain.jpg';

export default function WhatIsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <motion.h2 
            className="text-4xl md:text-5xl font-display font-bold text-foreground mb-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            Two Pillars of Academic Excellence
          </motion.h2>
          <motion.p 
            className="text-lg text-muted-foreground"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            BioMonitor AI bridges the gap between understanding complex biological systems and effectively answering rigid exam questions.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center mb-24">
          <motion.div 
            className="order-2 md:order-1"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-4 mb-6 text-secondary">
              <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center">
                <Microscope className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-display font-bold text-foreground">Visual Biology Learning</h3>
            </div>
            <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
              Stop memorizing text. Understand systems. Our rich visual library breaks down the Grade 12 curriculum into stunning, easily digestible diagrams and interactive lessons. From protein synthesis to neurological pathways, see biology in action.
            </p>
            <ul className="space-y-4">
              {['High-definition cellular structures', 'Interactive physiology models', 'Curriculum-mapped visual journeys'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                  <div className="w-2 h-2 rounded-full bg-secondary" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div 
            className="order-1 md:order-2 relative rounded-3xl overflow-hidden shadow-2xl aspect-square md:aspect-[4/3]"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img src={cellDiagram} alt="Visual Biology" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          <motion.div 
            className="relative rounded-3xl overflow-hidden shadow-2xl aspect-square md:aspect-[4/3]"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <img src={aiBrain} alt="AI Exam Correction" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center gap-4 mb-6 text-accent">
              <div className="w-12 h-12 rounded-2xl bg-accent/10 flex items-center justify-center">
                <Brain className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-display font-bold text-foreground">AI Exam Correction</h3>
            </div>
            <p className="text-muted-foreground mb-6 text-lg leading-relaxed">
              Practicing official questions is useless if you don't know what you did wrong. Our AI engine is trained on Lebanese Official Exam grading rubrics. Submit your answers and get instantaneous, precise feedback on exactly where you lost points.
            </p>
            <ul className="space-y-4">
              {['Keyword detection algorithms', 'Logical flow analysis', 'Instant rubric-based scoring'].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-foreground font-medium">
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
