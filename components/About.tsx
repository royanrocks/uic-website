'use client';

import { motion } from 'framer-motion';
import { Target, Users, Award, TrendingUp } from 'lucide-react';

const values = [
  {
    icon: Target,
    title: 'Our Mission',
    description:
      'To empower businesses with cutting-edge IT solutions, strategic consulting, and unwavering support. We\'re committed to elevating our clients\' operations by delivering unparalleled expertise and fostering long-term growth.',
  },
  {
    icon: Users,
    title: 'What We Do',
    description:
      'Providing tailored IT solutions and strategic consulting. From navigating complex technological landscapes to implementing innovative solutions, we\'re dedicated to keeping your business ahead in the digital race.',
  },
];

const whyUs = [
  {
    icon: Award,
    title: 'Innovation & Experience',
    description: 'We blend innovation with experience, offering a fusion of cutting-edge solutions and seasoned expertise.',
  },
  {
    icon: TrendingUp,
    title: 'Strategic Partnership',
    description: 'We stand as your strategic partner, not just another service provider, committed to your success.',
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Who Are We */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '64px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="inline-block h-1 bg-gradient-to-r from-blue-600 to-purple-600 mb-6 rounded-full"
          />
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight">
            Who Are We
          </h2>
          <p className="text-xl md:text-2xl text-gray-600 max-w-4xl leading-relaxed font-light">
            Team of <span className="font-semibold text-gray-800">visionary experts</span> is passionate about technology and its
            transformative power. We blend experience, innovation, and dedication
            to drive businesses towards success in the dynamic world of IT.
          </p>
        </motion.div>

        {/* Mission & What We Do */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-20">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative bg-gradient-to-br from-gray-50 to-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100 overflow-hidden card-hover"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="relative w-20 h-20 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-6 shadow-lg"
                >
                  <Icon className="w-10 h-10 text-white" />
                </motion.div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Why UIC */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8 md:p-12"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-gray-900 mb-8 text-center tracking-tight">
            Why <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">UIC?</span>
          </h2>
          <p className="text-lg md:text-xl text-gray-700 text-center max-w-5xl mx-auto mb-12 leading-relaxed font-light">
            We stand as your strategic partner, not just another service provider.
            Why us? Because we blend innovation with experience, offering a
            fusion of cutting-edge solutions and seasoned expertise. Our relentless
            commitment to your success drives every interaction. We delve deep into
            understanding your business, tailoring our services to align perfectly
            with your goals. Trust us to navigate the complexities of the IT
            landscape, delivering not just solutions, but sustainable pathways to
            growth. When you choose us, you're choosing a dedicated ally, propelling
            your business towards unparalleled success.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {whyUs.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-purple-600/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    transition={{ duration: 0.3 }}
                    className="relative w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-4 shadow-md"
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </motion.div>
                  <h4 className="text-xl font-bold text-gray-900 mb-2">
                    {item.title}
                  </h4>
                  <p className="text-gray-600">{item.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

