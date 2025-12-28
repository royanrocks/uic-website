'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, Search, Filter } from 'lucide-react';
import { useState } from 'react';
import { partners } from '@/data/partners';

export default function PartnersOverview() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = ['All', ...Array.from(new Set(partners.map(p => p.category)))];

  const filteredPartners = partners.filter(partner => {
    const matchesSearch = partner.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      partner.tagline.toLowerCase().includes(searchTerm.toLowerCase()) ||
      partner.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || partner.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold mb-6 tracking-tight">
              Our Technology Partners
            </h1>
            <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed font-light">
              Discover how our strategic partnerships with leading technology platforms
              can transform your business operations and drive innovation.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search and Filter */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search partners..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all"
              />
            </div>

            {/* Category Filter */}
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="pl-12 pr-10 py-3 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 outline-none transition-all appearance-none bg-white cursor-pointer"
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Partners Grid */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredPartners.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-xl text-gray-600">No partners found matching your criteria.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPartners.map((partner, index) => {
                const Icon = partner.icon;
                return (
                  <motion.div
                    key={partner.id}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="group relative bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 card-hover border border-gray-100 overflow-hidden flex flex-col"
                  >
                      {/* Gradient overlay */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${partner.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`} />
                      
                      <div className="relative z-10">
                        {/* Icon */}
                        <motion.div
                          whileHover={{ scale: 1.1, rotate: 5 }}
                          transition={{ duration: 0.3 }}
                          className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${partner.color} flex items-center justify-center mb-6 shadow-lg`}
                        >
                          <Icon className="w-8 h-8 text-white" />
                        </motion.div>

                        {/* Partner Info */}
                        <div className="mb-4 flex-1">
                          <h3 className="text-2xl font-bold text-gray-900 mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-600 group-hover:to-purple-600 group-hover:bg-clip-text transition-all duration-300">
                            {partner.name}
                          </h3>
                          <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold mb-3">
                            {partner.category}
                          </p>
                          <p className="text-gray-600 leading-relaxed text-sm mb-4 line-clamp-2 min-h-[2.5rem]">
                            {partner.description}
                          </p>
                        </div>

                        {/* Use Cases Preview */}
                        <div className="mb-4">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                            Use Cases
                          </p>
                          <ul className="space-y-1">
                            {partner.useCases.slice(0, 2).map((useCase, idx) => (
                              <li key={idx} className="text-sm text-gray-600 flex items-start line-clamp-1">
                                <span className="text-blue-600 mr-2 flex-shrink-0">•</span>
                                <span className="truncate">{useCase.title}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Industries */}
                        <div className="flex flex-wrap gap-2 mb-4">
                          {partner.industries.slice(0, 3).map((industry, idx) => (
                            <span
                              key={idx}
                              className="text-xs px-3 py-1 bg-gray-100 text-gray-700 rounded-full font-medium"
                            >
                              {industry}
                            </span>
                          ))}
                        </div>

                        {/* CTAs */}
                        <div className="flex flex-col gap-2 mt-auto pt-4 border-t border-gray-100">
                          <Link
                            href={`/partners/${partner.slug}`}
                            className="flex items-center justify-center space-x-2 text-blue-600 font-semibold hover:text-purple-600 transition-colors py-2"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span>Learn More</span>
                            <ArrowRight className="w-4 h-4" />
                          </Link>
                          <a
                            href={partner.website}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center space-x-2 text-gray-600 text-sm font-medium hover:text-blue-600 transition-colors py-2"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span>Visit {partner.name} Website</span>
                            <ArrowRight className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </motion.div>
                );
              })}
            </div>
          )}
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
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-blue-100 mb-8 leading-relaxed">
              Let's discuss how our partner solutions can help you achieve your goals.
              Our experts are ready to guide you through the implementation process.
            </p>
            <Link
              href="/#contact"
              className="inline-flex items-center space-x-3 bg-white text-blue-600 px-10 py-5 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
            >
              <span>Get Started</span>
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}

