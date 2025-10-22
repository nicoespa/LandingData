'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Gauge, Clock, Target, TrendingUp } from 'lucide-react';

const benefits = [
  { icon: Gauge, title: 'Decision Speed', metric: '85%', description: 'Faster decision-making' },
  { icon: Target, title: 'Predictive Accuracy', metric: '94%', description: 'Average prediction accuracy' },
  { icon: Clock, title: 'Time Saved', metric: '520h', description: 'Hours saved monthly' },
  { icon: TrendingUp, title: 'ROI Growth', metric: '3.5x', description: 'Average ROI increase' },
];

export default function Results() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section ref={ref} className="relative py-32 bg-gray-50">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-[family-name:var(--font-space-grotesk)] text-gray-900">
            Measurable <span className="gradient-text">impact</span>
          </h2>
          <p className="text-xl text-gray-600">Real metrics from real transformations</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="bg-white rounded-2xl p-8 border-2 border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all h-full text-center">
                <div className="w-16 h-16 rounded-xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
                  <benefit.icon className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-sm font-semibold text-gray-700 mb-2">{benefit.title}</h3>
                <div className="text-5xl font-bold gradient-text mb-2 font-[family-name:var(--font-space-grotesk)]">
                  {benefit.metric}
                </div>
                <p className="text-sm text-gray-600">{benefit.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
