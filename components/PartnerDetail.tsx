'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import Link from 'next/link';
import { 
  ArrowRight, 
  CheckCircle2, 
  ArrowLeft,
  Users,
  TrendingUp,
  Shield,
  Zap,
  ExternalLink
} from 'lucide-react';
import { Partner } from '@/data/partners';

interface PartnerDetailProps {
  partner: Partner;
}

export default function PartnerDetail({ partner }: PartnerDetailProps) {
  const [activeTab, setActiveTab] = useState<'usecases' | 'implementation' | 'fit'>('usecases');
  const Icon = partner.icon;

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className={`bg-gradient-to-br ${partner.color} text-white py-20 relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link
            href="/partners"
            className="inline-flex items-center space-x-2 text-white/80 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Partners</span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <div className="flex items-start space-x-6 mb-8">
              <div className={`w-24 h-24 rounded-3xl bg-white/20 backdrop-blur-md flex items-center justify-center shadow-2xl`}>
                <Icon className="w-12 h-12 text-white" />
              </div>
              <div>
                <h1 className="text-5xl md:text-6xl font-extrabold mb-4 tracking-tight">
                  {partner.name}
                </h1>
                <p className="text-xl md:text-2xl text-white/90 font-light mb-4">
                  {partner.tagline}
                </p>
                <span className="inline-block px-4 py-2 bg-white/20 backdrop-blur-md rounded-full text-sm font-semibold">
                  {partner.category}
                </span>
              </div>
            </div>

            <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-3xl mb-6">
              {partner.description}
            </p>
            
            <a
              href={partner.website}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-md text-white px-6 py-3 rounded-full font-semibold hover:bg-white/30 transition-all duration-300 border border-white/30"
            >
              <span>Visit {partner.name} Website</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {partner.useCases.length}
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wider">
                Use Cases
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {partner.howWeHelp.length}
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wider">
                Services
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {partner.industries.length}+
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wider">
                Industries
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">
                100%
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wider">
                Certified
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="py-8 bg-gray-50 border-b sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-1 overflow-x-auto">
            <button
              onClick={() => setActiveTab('usecases')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                activeTab === 'usecases'
                  ? 'bg-white text-blue-600 shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Use Cases
            </button>
            <button
              onClick={() => setActiveTab('implementation')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                activeTab === 'implementation'
                  ? 'bg-white text-blue-600 shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              How We Help
            </button>
            <button
              onClick={() => setActiveTab('fit')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                activeTab === 'fit'
                  ? 'bg-white text-blue-600 shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Is It a Good Fit?
            </button>
          </div>
        </div>
      </section>

      {/* Tab Content */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Use Cases Tab */}
          {activeTab === 'usecases' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl font-extrabold text-gray-900 mb-12 text-center">
                Common Use Cases
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {partner.useCases.map((useCase, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100"
                  >
                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                      {useCase.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                      {useCase.description}
                    </p>
                    <div>
                      <p className="text-sm font-semibold text-gray-700 mb-3 uppercase tracking-wider">
                        Key Benefits:
                      </p>
                      <ul className="space-y-2">
                        {useCase.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start text-sm text-gray-600">
                            <CheckCircle2 className="w-5 h-5 text-green-500 mr-2 flex-shrink-0 mt-0.5" />
                            <span>{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Implementation Tab */}
          {activeTab === 'implementation' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-4xl font-extrabold text-gray-900 mb-12 text-center">
                How UIC Helps You Implement {partner.name}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {partner.howWeHelp.map((help, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className={`bg-gradient-to-br ${partner.color} rounded-3xl p-8 text-white shadow-xl`}
                  >
                    <h3 className="text-2xl font-bold mb-4">
                      {help.title}
                    </h3>
                    <p className="text-white/90 leading-relaxed">
                      {help.description}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {/* Fit Assessment Tab */}
          {activeTab === 'fit' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-4xl font-extrabold text-gray-900 mb-4 text-center">
                Is {partner.name} a Good Fit for Your Business?
              </h2>
              <p className="text-xl text-gray-600 text-center mb-12">
                Answer these questions to determine if {partner.name} aligns with your needs
              </p>

              <div className="space-y-6">
                {partner.fitAssessment.map((assessment, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100"
                  >
                    <div className="flex items-start space-x-4">
                      <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${partner.color} flex items-center justify-center flex-shrink-0`}>
                        <span className="text-white font-bold text-lg">{index + 1}</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 mb-3">
                          {assessment.question}
                        </h3>
                        <div className="bg-blue-50 rounded-xl p-4 border-l-4 border-blue-600">
                          <p className="text-gray-700 font-medium">
                            <span className="text-blue-600 font-bold">Ideal Answer: </span>
                            {assessment.idealAnswer}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-12 bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 text-center"
              >
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  Ready to Get Started?
                </h3>
                <p className="text-gray-700 mb-6">
                  If {partner.name} seems like a good fit, let's discuss how we can help you implement it.
                </p>
                <Link
                  href="/#contact"
                  className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-full font-bold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
                >
                  <span>Contact Us</span>
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Benefits & Industries */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Benefits */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl p-8 shadow-lg"
            >
              <div className="flex items-center space-x-3 mb-6">
                <Zap className={`w-8 h-8 text-transparent bg-gradient-to-br ${partner.color} bg-clip-text`} />
                <h3 className="text-2xl font-bold text-gray-900">Key Benefits</h3>
              </div>
              <ul className="space-y-3">
                {partner.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle2 className={`w-6 h-6 text-transparent bg-gradient-to-br ${partner.color} bg-clip-text mr-3 flex-shrink-0 mt-0.5`} />
                    <span className="text-gray-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Industries */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl p-8 shadow-lg"
            >
              <div className="flex items-center space-x-3 mb-6">
                <Users className={`w-8 h-8 text-transparent bg-gradient-to-br ${partner.color} bg-clip-text`} />
                <h3 className="text-2xl font-bold text-gray-900">Ideal Industries</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {partner.industries.map((industry, idx) => (
                  <span
                    key={idx}
                    className={`px-4 py-2 bg-gradient-to-br ${partner.color} text-white rounded-full font-semibold text-sm`}
                  >
                    {industry}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-5xl font-extrabold mb-6">
              Ready to Implement {partner.name}?
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Let our certified experts guide you through the implementation process
              and help you maximize the value from {partner.name}.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center space-x-3 bg-white text-blue-600 px-10 py-5 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
            >
              <span>Get Started Today</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

