'use client';

import { motion } from 'framer-motion';
import {
  Brain,
  Shield,
  Plug,
  MessageSquare,
  TrendingUp,
  Clock,
  CheckCircle2,
} from 'lucide-react';

const features = [
  {
    icon: Brain,
    title: 'Advanced AI Engine',
    description:
      'Multi-LLM system with proprietary voting for the best answers',
  },
  {
    icon: Shield,
    title: 'Private & Secure Deployment',
    description:
      'Run in the cloud or on your own private infrastructure - your data stays with you',
  },
  {
    icon: Plug,
    title: 'Seamless Integrations',
    description: 'Integrated with Odoo and other leading business platforms',
  },
];

const useCases = [
  {
    icon: TrendingUp,
    title: 'Sales Performance Updates',
    description:
      'Ask about sales targets, current numbers, or sales team performance and get an immediate summary.',
  },
  {
    icon: MessageSquare,
    title: 'Budget Overview',
    description:
      'Ask "How much did we spend on marketing last month?" or "What\'s our current budget status?" - no need to dig through spreadsheets.',
  },
  {
    icon: CheckCircle2,
    title: 'Product Information Lookup',
    description:
      'Quickly find product details, specs, or pricing without needing to search through documents.',
  },
  {
    icon: Clock,
    title: 'Real-Time Inventory Check',
    description:
      'Ask "How many units do we have in stock for Product X?" and get immediate inventory updates.',
  },
];

export default function AskDiana() {
  return (
    <section
      id="askdiana"
      className="py-24 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 relative overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center space-x-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full border border-blue-200 mb-6">
            <Brain className="w-5 h-5 text-blue-600" />
            <span className="text-blue-600 font-semibold">AI-Powered Solution</span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
              AskDiana AI
            </span>
          </h2>
          <p className="text-2xl md:text-3xl text-gray-800 max-w-4xl mx-auto font-bold mb-4">
            Smarter Business Decisions, Powered by Private AI
          </p>
          <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto mt-4 leading-relaxed">
            Ask any business question. Get instant answers. Transform your data into actionable intelligence.
          </p>
        </motion.div>

        {/* Main Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative bg-white rounded-3xl p-8 shadow-xl hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden card-hover"
              >
                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-6 shadow-lg group-hover:shadow-xl"
                >
                  <Icon className="w-10 h-10 text-white" />
                </motion.div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Use Cases Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-12">
            See How Teams Use AskDiana
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {useCases.map((useCase, index) => {
              const Icon = useCase.icon;
              return (
                <motion.div
                  key={useCase.title}
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white/80 backdrop-blur-md rounded-xl p-6 border border-gray-200 hover:border-blue-300 transition-all duration-300"
                >
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">
                        {useCase.title}
                      </h4>
                      <p className="text-gray-600">{useCase.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Security & Benefits */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-2xl p-8 md:p-12 shadow-xl border border-gray-100"
        >
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Enterprise Grade Security. Total Data Control.
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: 'Cloud/On-prem', desc: 'Use online OR host on corporate environment' },
              { label: 'No External API', desc: 'No external AI API calls' },
              { label: 'Encryption', desc: 'End to end encryption' },
              { label: 'GDPR Ready', desc: 'GDPR & compliance ready' },
            ].map((item, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-3">
                  <Shield className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">{item.label}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://askdiana.ai"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center space-x-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-5 rounded-full font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
          >
            <span>Get Started with AskDiana</span>
            <motion.span
              animate={{ x: [0, 4, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            >
              →
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}

