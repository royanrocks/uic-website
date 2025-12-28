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
  Target,
  Settings,
  Rocket,
  Database,
  Code,
  Globe,
  Cloud,
  Workflow
} from 'lucide-react';
import { Service, getServiceIcon } from '@/data/services';

interface ServiceDetailProps {
  service: Service;
}

export default function ServiceDetail({ service }: ServiceDetailProps) {
  const [activeTab, setActiveTab] = useState<'usecases' | 'implementation' | 'technologies' | 'idealclient'>('usecases');
  const Icon = getServiceIcon(service.iconName);

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className={`bg-gradient-to-br ${service.color} text-white py-20 relative overflow-hidden`}>
        <div className="absolute inset-0 opacity-20">
          <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl" />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Link
            href="/services"
            className="inline-flex items-center space-x-2 text-white/80 hover:text-white mb-8 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Services</span>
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
                  {service.name}
                </h1>
                <p className="text-xl md:text-2xl text-white/90 font-light mb-4">
                  {service.tagline}
                </p>
              </div>
            </div>

            <p className="text-lg md:text-xl text-white/80 leading-relaxed max-w-3xl">
              {service.description}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {service.useCases.length}
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wider">
                Use Cases
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {service.howWeHelp.length}
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wider">
                Services
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {service.industries.length}+
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wider">
                Industries
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">
                {service.technologies.length}+
              </div>
              <div className="text-sm text-gray-600 uppercase tracking-wider">
                Technologies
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
              onClick={() => setActiveTab('technologies')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                activeTab === 'technologies'
                  ? 'bg-white text-blue-600 shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Technologies
            </button>
            <button
              onClick={() => setActiveTab('idealclient')}
              className={`px-6 py-3 rounded-xl font-semibold transition-all whitespace-nowrap ${
                activeTab === 'idealclient'
                  ? 'bg-white text-blue-600 shadow-lg'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Ideal Client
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {service.useCases.map((useCase, index) => (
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
                How UIC Helps You Implement {service.name}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {service.howWeHelp.map((help, index) => {
                  const HelpIcon = getServiceIcon(help.iconName);
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.6, delay: index * 0.1 }}
                      className={`bg-gradient-to-br ${service.color} rounded-3xl p-8 text-white shadow-xl`}
                    >
                      <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-md flex items-center justify-center mb-6">
                        <HelpIcon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold mb-4">
                        {help.title}
                      </h3>
                      <p className="text-white/90 leading-relaxed">
                        {help.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* Technologies Tab */}
          {activeTab === 'technologies' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-4xl font-extrabold text-gray-900 mb-12 text-center">
                Technologies & Tools
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">Technologies We Use</h3>
                  <div className="flex flex-wrap gap-3">
                    {service.technologies.map((tech, idx) => (
                      <span
                        key={idx}
                        className={`px-4 py-2 bg-gradient-to-br ${service.color} text-white rounded-full font-semibold text-sm`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">What You'll Receive</h3>
                  <ul className="space-y-3">
                    {service.deliverables.map((deliverable, idx) => (
                      <li key={idx} className="flex items-start">
                        <CheckCircle2 className={`w-6 h-6 text-transparent bg-gradient-to-br ${service.color} bg-clip-text mr-3 flex-shrink-0 mt-0.5`} />
                        <span className="text-gray-700">{deliverable}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          )}

          {/* Ideal Client Tab */}
          {activeTab === 'idealclient' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="max-w-4xl mx-auto"
            >
              <h2 className="text-4xl font-extrabold text-gray-900 mb-6 text-center">
                {service.idealClient.title}
              </h2>
              <p className="text-xl text-gray-600 text-center mb-12 max-w-3xl mx-auto">
                {service.idealClient.description}
              </p>

              <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 md:p-12 shadow-lg mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Key Characteristics</h3>
                <ul className="space-y-4">
                  {service.idealClient.characteristics.map((characteristic, idx) => (
                    <motion.li
                      key={idx}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="flex items-start"
                    >
                      <CheckCircle2 className={`w-6 h-6 text-transparent bg-gradient-to-br ${service.color} bg-clip-text mr-4 flex-shrink-0 mt-0.5`} />
                      <span className="text-gray-700 text-lg">{characteristic}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className={`bg-gradient-to-br ${service.color} rounded-3xl p-8 text-white shadow-xl`}>
                  <div className="flex items-center space-x-3 mb-4">
                    <TrendingUp className="w-8 h-8" />
                    <h3 className="text-2xl font-bold">Expected ROI</h3>
                  </div>
                  <p className="text-white/90 leading-relaxed">
                    {service.roi}
                  </p>
                </div>
                <div className={`bg-gradient-to-br ${service.color} rounded-3xl p-8 text-white shadow-xl`}>
                  <div className="flex items-center space-x-3 mb-4">
                    <Rocket className="w-8 h-8" />
                    <h3 className="text-2xl font-bold">Timeline</h3>
                  </div>
                  <p className="text-white/90 leading-relaxed">
                    {service.timeline}
                  </p>
                </div>
              </div>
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
                <Zap className={`w-8 h-8 text-transparent bg-gradient-to-br ${service.color} bg-clip-text`} />
                <h3 className="text-2xl font-bold text-gray-900">Key Benefits</h3>
              </div>
              <ul className="space-y-3">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start">
                    <CheckCircle2 className={`w-6 h-6 text-transparent bg-gradient-to-br ${service.color} bg-clip-text mr-3 flex-shrink-0 mt-0.5`} />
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
                <Users className={`w-8 h-8 text-transparent bg-gradient-to-br ${service.color} bg-clip-text`} />
                <h3 className="text-2xl font-bold text-gray-900">Ideal Industries</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {service.industries.map((industry, idx) => (
                  <span
                    key={idx}
                    className={`px-4 py-2 bg-gradient-to-br ${service.color} text-white rounded-full font-semibold`}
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
              Ready to Get Started with {service.name}?
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Let our experts guide you through the implementation process
              and help you maximize the value from {service.name}.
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

