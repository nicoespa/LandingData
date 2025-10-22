'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

export default function UseCases() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  const cases = [
    { title: 'Churn Prediction', result: '43% reduction in churn', industry: 'SaaS' },
    { title: 'Sales Forecasting', result: '28% cost reduction', industry: 'E-commerce' },
    { title: 'Dynamic Pricing', result: '18% revenue increase', industry: 'Retail' },
  ];

  return (
    <section ref={ref} className="relative py-32 bg-gray-50">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-[family-name:var(--font-space-grotesk)] text-gray-900">
            Real <span className="gradient-text">use cases</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <div className="bg-white rounded-2xl p-8 border-2 border-gray-200 hover:shadow-lg transition-all h-full">
                <span className="inline-block px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-sm font-semibold mb-4">
                  {c.industry}
                </span>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{c.title}</h3>
                <p className="text-3xl font-bold gradient-text">{c.result}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
