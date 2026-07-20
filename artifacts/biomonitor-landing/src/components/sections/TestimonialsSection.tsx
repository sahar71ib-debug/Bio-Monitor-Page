import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote: "I used to lose so many points on 'Interpret' questions because my phrasing wasn't exact. BioMonitor AI trained me to write exactly what the rubric demands.",
    name: "Jana M.",
    school: "Beirut, LS Student",
    score: "Got 18/20 in Officials"
  },
  {
    quote: "The visual diagrams for Immunology finally made the chapter click for me. Plus, getting instant feedback at 2 AM while studying is a game changer.",
    name: "Karim H.",
    school: "Tripoli, LS Student",
    score: "Improved from 12 to 17"
  },
  {
    quote: "It's like having a private biology tutor who knows the Lebanese curriculum inside out. The progress charts kept me motivated all year.",
    name: "Sara K.",
    school: "Mount Lebanon, LS Student",
    score: "Top of her class"
  }
];

export default function TestimonialsSection() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
            Trusted by Lebanese Students
          </h2>
          <p className="text-muted-foreground text-lg">
            Don't just take our word for it. Here is what this year's LS students are saying.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, idx) => (
            <motion.div 
              key={idx}
              className="bg-card border border-border rounded-3xl p-8 relative hover:shadow-xl transition-shadow"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Quote className="w-10 h-10 text-primary/20 absolute top-8 right-8" />
              <p className="text-foreground text-lg mb-8 relative z-10 leading-relaxed font-medium">
                "{t.quote}"
              </p>
              <div>
                <div className="font-bold text-foreground">{t.name}</div>
                <div className="text-sm text-muted-foreground">{t.school}</div>
                <div className="mt-3 inline-block px-3 py-1 bg-secondary/10 text-secondary text-xs font-bold rounded-full">
                  {t.score}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
