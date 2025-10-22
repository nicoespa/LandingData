'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Database, AlertCircle, FileQuestion, BarChart3 } from 'lucide-react';

const problems = [
  {
    icon: Database,
    title: 'Scattered data across multiple tools',
    description: 'CRM, spreadsheets, analytics platforms... your data is everywhere except where you need it.',
  },
  {
    icon: AlertCircle,
    title: 'Decisions based on gut feeling',
    description: 'When data is chaotic, intuition becomes the default. But intuition doesn\'t scale.',
  },
  {
    icon: FileQuestion,
    title: 'Reports that nobody uses',
    description: 'Beautiful dashboards collecting dust. If insights don\'t drive action, they\'re just noise.',
  },
  {
    icon: BarChart3,
    title: 'Missed opportunities from lack of prediction',
    description: 'Reactive decisions cost money. Without forecasting, you\'re always one step behind.',
  },
];

export default function Problems() {
  const [ref, inView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <section ref={ref} className="relative py-32 bg-gray-50">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-[family-name:var(--font-space-grotesk)] text-gray-900">
            Do you have{' '}
            <span className="text-red-600">data</span>{' '}
            but no{' '}
            <span className="gradient-text">answers</span>?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Most companies are drowning in data but starving for insights.
          </p>
        </motion.div>

        {/* Problems Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {problems.map((problem, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="bg-white rounded-2xl p-8 border-2 border-gray-200 hover:border-blue-300 hover:shadow-lg transition-all duration-300 h-full">
                {/* Icon */}
                <div className="w-16 h-16 rounded-xl bg-red-50 flex items-center justify-center mb-6">
                  <problem.icon className="w-8 h-8 text-red-600" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 text-gray-900">
                  {problem.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {problem.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16 text-center"
        >
          <p className="text-2xl text-gray-700 font-semibold">
            Sound familiar?{' '}
            <span className="gradient-text">There's a better way.</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
}
