'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { partners } from '@/data/partners';

export default function Partners() {
  return (
    <section id="partners" className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '64px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-block h-1 bg-gradient-to-r from-blue-600 to-purple-600 mb-6 rounded-full"
          />
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Our Technology Partners
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl mx-auto font-light leading-relaxed">
            Nurturing Innovation and Growth Through Trusted Alliances and
            Strategic Collaborations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {partners.map((partner, index) => {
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
                        {partner.tagline}
                      </p>
                    </div>

                    {/* Benefits Preview */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {partner.benefits.slice(0, 3).map((benefit, idx) => (
                        <span
                          key={idx}
                          className="text-xs px-3 py-1 bg-gray-100 text-gray-700 rounded-full font-medium"
                        >
                          {benefit}
                        </span>
                      ))}
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-col gap-2 mt-auto pt-4 border-t border-gray-100">
                      <Link
                        href={`/partners/${partner.slug}`}
                        className="flex items-center justify-center space-x-2 text-blue-600 font-semibold hover:text-purple-600 transition-colors"
                      >
                        <span>Learn More</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                      <a
                        href={partner.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-center space-x-2 text-gray-600 text-sm font-medium hover:text-blue-600 transition-colors"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <span>Visit Website</span>
                        <ArrowRight className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <Link
            href="/partners"
            className="group inline-flex items-center space-x-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-10 py-5 rounded-full font-bold text-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-xl hover:shadow-2xl hover:scale-105"
          >
            <span>View All Partners</span>
            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

