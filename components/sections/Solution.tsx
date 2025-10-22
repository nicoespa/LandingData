'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { X, Check, ArrowRight } from 'lucide-react';

export default function Solution() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section ref={ref} className="relative py-32 bg-white">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-[family-name:var(--font-space-grotesk)] text-gray-900">
            The{' '}
            <span className="gradient-text">transformation</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            From reactive chaos to proactive intelligence
          </p>
        </motion.div>

        {/* Transformation Flow */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Before */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="bg-red-50 rounded-2xl p-8 border-2 border-red-200 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
                  <X className="w-6 h-6 text-red-600" />
                </div>
                <h3 className="text-2xl font-bold text-red-900">Before</h3>
              </div>
              <ul className="space-y-4">
                {[
                  'Fragmented data silos',
                  'Manual reporting',
                  'Reactive decisions',
                  'Zero prediction'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <X className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Process */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex items-center justify-center"
          >
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 border-2 border-blue-200 text-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center mx-auto mb-4">
                <ArrowRight className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">Our Process</h3>
              <div className="space-y-2 text-sm text-gray-600">
                <p>→ Data Integration</p>
                <p>→ AI Model Training</p>
                <p>→ Automation Setup</p>
                <p>→ Continuous Optimization</p>
              </div>
            </div>
          </motion.div>

          {/* After */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="bg-green-50 rounded-2xl p-8 border-2 border-green-200 h-full">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
                  <Check className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-green-900">After</h3>
              </div>
              <ul className="space-y-4">
                {[
                  'Unified data ecosystem',
                  'Automated insights',
                  'Proactive strategies',
                  'Predictive accuracy'
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>

        {/* Bottom Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <div className="inline-block bg-blue-50 rounded-2xl p-6 border-2 border-blue-200">
            <p className="text-xl text-gray-900">
              Average transformation timeline:{' '}
              <span className="gradient-text font-bold">45-90 days</span>
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
