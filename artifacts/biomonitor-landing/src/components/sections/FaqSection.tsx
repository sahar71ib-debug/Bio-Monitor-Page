import React from 'react';
import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    question: "Is BioMonitor AI only for the Lebanese Curriculum?",
    answer: "Yes, currently our content and AI grading rubric models are strictly aligned with the Lebanese Grade 12 Life Sciences (LS) official curriculum."
  },
  {
    question: "How accurate is the AI in grading answers?",
    answer: "Our AI is trained on thousands of official ministry answer keys and rubrics. It identifies required keywords, logical flow, and penalizes contradictory statements just like a human examiner."
  },
  {
    question: "Does it cover all chapters?",
    answer: "Absolutely. From Genetics and Protein Synthesis to Immunology and Nervous System, the entire syllabus is mapped out with visual lessons and practice questions."
  },
  {
    question: "Can I use it on my phone?",
    answer: "Yes, BioMonitor AI is a fully responsive web application. You can practice questions and review diagrams on your phone, tablet, or desktop."
  },
  {
    question: "Is there a free trial?",
    answer: "We offer early access users a comprehensive free trial to experience the visual learning and AI correction before committing."
  }
];

export default function FaqSection() {
  return (
    <section className="py-24 bg-slate-50 dark:bg-card">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold text-foreground mb-6">
            Frequently Asked Questions
          </h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, idx) => (
              <AccordionItem key={idx} value={`item-${idx}`} className="bg-background border border-border rounded-2xl px-6 data-[state=open]:shadow-md transition-all">
                <AccordionTrigger className="text-left font-display font-semibold text-lg hover:no-underline py-6">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground text-base leading-relaxed pb-6">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}
