'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ClipboardCheck, Target, Database, Brain, BarChart, Workflow, TrendingUp } from 'lucide-react';

const steps = [
  {
    number: 1,
    title: 'Diagnosis',
    description: 'Free audit of your data ecosystem',
    icon: ClipboardCheck,
  },
  {
    number: 2,
    title: 'Strategy',
    description: 'Design KPIs and metrics',
    icon: Target,
  },
  {
    number: 3,
    title: 'Integration',
    description: 'Connect all data sources',
    icon: Database,
  },
  {
    number: 4,
    title: 'AI Models',
    description: 'Build predictive algorithms',
    icon: Brain,
  },
  {
    number: 5,
    title: 'Dashboards',
    description: 'Real-time visualization',
    icon: BarChart,
  },
  {
    number: 6,
    title: 'Automation',
    description: 'Set up intelligent workflows',
    icon: Workflow,
  },
  {
    number: 7,
    title: 'Optimization',
    description: 'Continuous improvement',
    icon: TrendingUp,
  },
];

export default function Process() {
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
            Our{' '}
            <span className="gradient-text">7-step process</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Simple, proven methodology to transform your data
          </p>
        </motion.div>

        {/* Simple Horizontal Steps */}
        <div className="grid grid-cols-1 md:grid-cols-7 gap-6 mb-16">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="text-center"
            >
              {/* Step Number */}
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-blue-100 text-blue-600 font-bold text-lg mb-4">
                {step.number}
              </div>

              {/* Icon */}
              <div className="w-16 h-16 rounded-xl bg-gray-50 border-2 border-gray-200 flex items-center justify-center mx-auto mb-3">
                <step.icon className="w-8 h-8 text-gray-700" />
              </div>

              {/* Title */}
              <h3 className="font-bold text-gray-900 mb-2 text-sm">
                {step.title}
              </h3>

              {/* Description */}
              <p className="text-xs text-gray-500 leading-relaxed">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Simple Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center"
        >
          <div className="inline-block bg-blue-50 rounded-lg px-6 py-3 border border-blue-200">
            <p className="text-gray-700">
              Timeline: <span className="font-bold text-blue-600">45-90 days</span> from start to finish
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
