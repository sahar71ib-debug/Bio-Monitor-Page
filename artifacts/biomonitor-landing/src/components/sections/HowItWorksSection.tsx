import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, PenTool, CheckCircle, TrendingUp } from 'lucide-react';

const steps = [
  {
    icon: <BookOpen className="w-8 h-8" />,
    title: "1. Visual Study",
    description: "Review core concepts using interactive, high-fidelity biological diagrams mapping the curriculum.",
    color: "from-blue-500 to-primary"
  },
  {
    icon: <PenTool className="w-8 h-8" />,
    title: "2. Practice Questions",
    description: "Tackle authentic official exam questions from previous years directly within the platform.",
    color: "from-accent to-blue-400"
  },
  {
    icon: <CheckCircle className="w-8 h-8" />,
    title: "3. AI Correction",
    description: "Submit your answer and let the AI grade it against official ministry marking schemes in seconds.",
    color: "from-secondary to-teal-400"
  },
  {
    icon: <TrendingUp className="w-8 h-8" />,
    title: "4. Iterative Mastery",
    description: "Review the missing keywords, adjust your phrasing, and watch your average score climb.",
    color: "from-purple-500 to-indigo-500"
  }
];

export default function HowItWorksSection() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
            The Pathway to Mastery
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A systematic approach designed specifically for the rigorous demands of the Lebanese Biology official exam.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connecting Line */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-gradient-to-r from-primary via-accent to-secondary hidden md:block -translate-y-1/2 opacity-20" />
          
          <div className="grid md:grid-cols-4 gap-12 md:gap-6 relative z-10">
            {steps.map((step, idx) => (
              <motion.div 
                key={idx}
                className="flex flex-col items-center text-center group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.2 }}
              >
                <div className={`w-20 h-20 rounded-3xl bg-gradient-to-br ${step.color} text-white flex items-center justify-center shadow-lg shadow-primary/20 mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  {step.icon}
                </div>
                <h3 className="text-xl font-display font-bold mb-3 text-foreground">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed px-4">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
