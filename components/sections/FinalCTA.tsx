'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ArrowRight, Calendar } from 'lucide-react';

export default function FinalCTA() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section ref={ref} className="relative py-32 bg-gradient-to-b from-blue-50 to-white">
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-50 border border-green-200 mb-8">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
            <span className="text-sm font-medium text-green-700">Free 30-minute diagnosis</span>
          </div>

          <h2 className="text-4xl lg:text-6xl font-bold mb-6 font-[family-name:var(--font-space-grotesk)] text-gray-900">
            Ready to make your data{' '}
            <span className="gradient-text">work for you</span>?
          </h2>

          <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
            Book a free diagnosis call. We'll audit your data ecosystem and map a custom transformation roadmap.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
            <button className="group px-10 py-5 bg-blue-600 text-white rounded-lg font-semibold text-lg hover:bg-blue-700 transition-all hover:scale-105 shadow-lg flex items-center justify-center gap-2">
              <Calendar className="w-5 h-5" />
              Schedule free diagnosis
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
            {[
              { label: 'No commitment', value: 'Free audit' },
              { label: 'Quick start', value: '45-90 days' },
              { label: 'ROI focused', value: '3.5x return' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <p className="text-2xl font-bold gradient-text mb-1">{item.value}</p>
                <p className="text-sm text-gray-600">{item.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
