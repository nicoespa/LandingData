'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Check } from 'lucide-react';

export default function Differentiators() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section ref={ref} className="relative py-32 bg-white">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-[family-name:var(--font-space-grotesk)] text-gray-900">
            Why we're <span className="gradient-text">different</span>
          </h2>
          <p className="text-xl text-gray-600">We don't just consult. We build, deploy, and optimize.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            { title: 'Full-Stack Team', description: 'Engineers, data scientists, and analysts working together' },
            { title: 'Industry-Specific Models', description: 'Pre-trained AI customized for your sector' },
            { title: 'Transparent Pricing', description: 'Fixed packages, no hidden costs' },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-gray-50 rounded-2xl p-8 border-2 border-gray-200 hover:border-blue-300 transition-all"
            >
              <div className="w-12 h-12 rounded-full bg-blue-600 flex items-center justify-center mb-4">
                <Check className="w-6 h-6 text-white" />
              </div>
              <h4 className="font-bold text-xl text-gray-900 mb-2">{item.title}</h4>
              <p className="text-gray-600">{item.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
