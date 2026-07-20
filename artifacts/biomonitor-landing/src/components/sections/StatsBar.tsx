import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: '1,200+', label: 'Questions Analyzed' },
  { value: '94%', label: 'Average Score Improvement' },
  { value: '24/7', label: 'AI Tutor Availability' },
  { value: '100%', label: 'Lebanese Curriculum Aligned' },
];

export default function StatsBar() {
  return (
    <section className="relative z-30 -mt-12 mb-20 px-6">
      <div className="container mx-auto">
        <motion.div 
          className="glass-card rounded-3xl p-8 md:p-12 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-4"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
        >
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="text-3xl md:text-5xl font-display font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-sm md:text-base text-muted-foreground font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
