'use client';

import { Mail, Linkedin, Twitter, Github } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative border-t border-gray-200 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold gradient-text mb-4 font-[family-name:var(--font-space-grotesk)]">
              DataFlow AI
            </h3>
            <p className="text-gray-600 text-sm mb-6">
              Transforming data chaos into intelligent automated decisions.
            </p>
            <div className="flex gap-4">
              {[Linkedin, Twitter, Github, Mail].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 rounded-lg bg-gray-100 hover:bg-blue-50 border border-gray-200 hover:border-blue-300 flex items-center justify-center transition-all"
                >
                  <Icon className="w-5 h-5 text-gray-600 hover:text-blue-600" />
                </a>
              ))}
            </div>
          </div>

          {[
            { title: 'Services', items: ['Data Strategy', 'AI Models', 'Automation', 'Dashboards'] },
            { title: 'Use Cases', items: ['Churn Prediction', 'Sales Forecasting', 'Dynamic Pricing'] },
            { title: 'Company', items: ['About', 'Case Studies', 'Blog', 'Contact'] },
          ].map((col, i) => (
            <div key={i}>
              <h4 className="font-semibold text-gray-900 mb-4">{col.title}</h4>
              <ul className="space-y-3">
                {col.items.map((item) => (
                  <li key={item}>
                    <a href="#" className="text-gray-600 hover:text-blue-600 text-sm transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="pt-8 border-t border-gray-200 text-center">
          <p className="text-gray-500 text-sm">
            © 2025 DataFlow AI. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
