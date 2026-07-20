import React from 'react';
import { motion } from 'framer-motion';

const topics = [
  { name: "Genetics & Inheritance", percentage: 100, color: "bg-blue-500" },
  { name: "Immunology", percentage: 100, color: "bg-teal-500" },
  { name: "Nervous System", percentage: 100, color: "bg-indigo-500" },
  { name: "Reproduction", percentage: 100, color: "bg-green-500" },
  { name: "Protein Synthesis", percentage: 100, color: "bg-cyan-500" },
];

export default function TopicsSection() {
  return (
    <section className="py-24 bg-[#0B2A46] text-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-secondary/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">
              Complete Curriculum Coverage
            </h2>
            <p className="text-blue-100/80 text-lg mb-10 leading-relaxed">
              Our content maps exactly to the Lebanese Ministry of Education requirements for the Life Sciences (LS) track. No irrelevant fluff, just the core topics you will be tested on.
            </p>
            
            <div className="space-y-6">
              {topics.map((topic, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                >
                  <div className="flex justify-between text-sm font-medium mb-2">
                    <span>{topic.name}</span>
                    <span className="text-blue-200">Covered</span>
                  </div>
                  <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                    <motion.div 
                      className={`h-full ${topic.color} rounded-full`}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${topic.percentage}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: 0.5 + (idx * 0.1), ease: "easeOut" }}
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <motion.div 
              className="glass-card rounded-3xl p-8 border border-white/10"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h3 className="text-2xl font-display font-bold mb-6">Exam Ready</h3>
              <div className="space-y-4">
                {[
                  "Document Analysis (Analyze, Interpret)",
                  "Hypothesis Formulation",
                  "Biological Drawing & Graphs",
                  "Knowledge Application"
                ].map((skill, i) => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors">
                    <div className="w-8 h-8 rounded-full bg-accent/20 text-accent flex items-center justify-center font-bold text-sm">
                      {i + 1}
                    </div>
                    <span className="font-medium">{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
