'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { TrendingUp, Users, Clock, Target } from 'lucide-react';

const stats = [
  { icon: Users, value: '150+', label: 'Companies transformed' },
  { icon: Target, value: '94%', label: 'Prediction accuracy' },
  { icon: Clock, value: '500+', label: 'Hours saved monthly' },
  { icon: TrendingUp, value: '3.5x', label: 'Average ROI increase' },
];

export default function SocialProof() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section ref={ref} className="relative py-20 bg-white border-y border-gray-200">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-2xl bg-blue-50 flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-8 h-8 text-blue-600" />
              </div>
              <div className="text-4xl font-bold text-blue-600 mb-2 font-[family-name:var(--font-space-grotesk)]">
                {stat.value}
              </div>
              <p className="text-gray-600 text-sm">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-500 text-sm mb-8 uppercase tracking-wider">Trusted by leaders in</p>
          <div className="flex flex-wrap justify-center items-center gap-8">
            {['E-commerce', 'Healthcare', 'Finance', 'Manufacturing', 'Retail', 'Tech'].map((industry, i) => (
              <motion.div
                key={industry}
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                className="px-6 py-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-blue-300 transition-colors"
              >
                <span className="text-gray-700 font-medium text-sm">{industry}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
