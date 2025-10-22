'use client';

import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Code2, Brain, Database, Cloud, BarChart3, Package, Cpu, Server, Network, Workflow, LineChart, Zap } from 'lucide-react';

const technologies = [
  { name: 'Python', category: 'Language', icon: Code2, color: 'bg-blue-50', iconColor: 'text-blue-600' },
  { name: 'TensorFlow', category: 'ML', icon: Brain, color: 'bg-orange-50', iconColor: 'text-orange-600' },
  { name: 'PostgreSQL', category: 'Database', icon: Database, color: 'bg-indigo-50', iconColor: 'text-indigo-600' },
  { name: 'AWS', category: 'Cloud', icon: Cloud, color: 'bg-amber-50', iconColor: 'text-amber-600' },
  { name: 'Power BI', category: 'Visualization', icon: BarChart3, color: 'bg-yellow-50', iconColor: 'text-yellow-600' },
  { name: 'Docker', category: 'DevOps', icon: Package, color: 'bg-cyan-50', iconColor: 'text-cyan-600' },
  { name: 'PyTorch', category: 'ML', icon: Zap, color: 'bg-red-50', iconColor: 'text-red-600' },
  { name: 'MongoDB', category: 'Database', icon: Server, color: 'bg-green-50', iconColor: 'text-green-600' },
  { name: 'Tableau', category: 'Visualization', icon: LineChart, color: 'bg-blue-50', iconColor: 'text-blue-600' },
  { name: 'Azure', category: 'Cloud', icon: Cloud, color: 'bg-sky-50', iconColor: 'text-sky-600' },
  { name: 'Apache Spark', category: 'Data', icon: Cpu, color: 'bg-orange-50', iconColor: 'text-orange-600' },
  { name: 'scikit-learn', category: 'ML', icon: Network, color: 'bg-purple-50', iconColor: 'text-purple-600' },
];

export default function TechStack() {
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
          className="text-center mb-16"
        >
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 font-[family-name:var(--font-space-grotesk)] text-gray-900">
            Powered by{' '}
            <span className="gradient-text">cutting-edge tech</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            We use the best tools in the industry to build your intelligent systems
          </p>
        </motion.div>

        {/* Tech Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {technologies.map((tech, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              className="group"
            >
              <div className="bg-white rounded-xl p-6 border-2 border-gray-200 hover:border-blue-400 hover:shadow-lg transition-all duration-300 text-center">
                <div className={`w-16 h-16 rounded-lg ${tech.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                  <tech.icon className={`w-8 h-8 ${tech.iconColor}`} />
                </div>
                <h3 className="font-bold text-gray-900 mb-1">{tech.name}</h3>
                <p className="text-xs text-gray-500">{tech.category}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Note */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600 max-w-xl mx-auto">
            We're technology-agnostic. Our stack evolves with your needs and the latest innovations.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
