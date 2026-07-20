import React from 'react';
import { motion } from 'framer-motion';
import { Bot, LineChart, Target, Zap, Clock, ShieldCheck } from 'lucide-react';

const features = [
  {
    icon: <Bot className="w-6 h-6" />,
    title: "Smart Keyword Recognition",
    description: "The AI flags missing essential terms required by the Lebanese Ministry of Education rubrics."
  },
  {
    icon: <Target className="w-6 h-6" />,
    title: "Precision Targeting",
    description: "Focus on your weak chapters. The system analyzes your past mistakes and suggests targeted review."
  },
  {
    icon: <LineChart className="w-6 h-6" />,
    title: "Progress Analytics",
    description: "Visualize your journey from your first practice test to exam readiness with beautiful charts."
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: "Action-Verb Training",
    description: "Learn the crucial difference between 'Analyze', 'Interpret', and 'Deduce' in exam contexts."
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "Instant Results",
    description: "No more waiting for teachers to grade practice papers. Get comprehensive feedback in seconds."
  },
  {
    icon: <ShieldCheck className="w-6 h-6" />,
    title: "Curriculum Accuracy",
    description: "Built strictly around the current Grade 12 Life Sciences (LS) official syllabus."
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

export default function FeaturesSection() {
  return (
    <section className="py-24 bg-white dark:bg-card">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-primary font-bold tracking-wider uppercase text-sm mb-4">Core Capabilities</h2>
          <h3 className="text-3xl md:text-5xl font-display font-bold mb-6 text-foreground">
            Everything you need to <span className="text-gradient">score a 20/20</span>
          </h3>
        </div>

        <motion.div 
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {features.map((feature, idx) => (
            <motion.div 
              key={idx} 
              variants={cardVariants}
              className="p-8 rounded-3xl bg-background border border-border/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {feature.icon}
              </div>
              <h4 className="text-xl font-display font-bold mb-3 text-foreground">{feature.title}</h4>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
