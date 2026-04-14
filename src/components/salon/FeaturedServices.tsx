'use client';

import { motion } from 'framer-motion';
import { Clock, ArrowRight } from 'lucide-react';

type Page = 'home' | 'services' | 'booking' | 'about' | 'contact';

interface FeaturedServicesProps {
  onNavigate: (page: Page) => void;
}

const featuredServices = [
  {
    title: 'Haircut & Styling',
    description: 'Expert cuts and styling by our top professionals, tailored to your unique face shape and personality.',
    image: '/salon-images/haircut.png',
    price: 'From $45',
    duration: '45 min',
  },
  {
    title: 'Facial Treatments',
    description: 'Rejuvenating facials with premium products for radiant, glowing skin that feels fresh and renewed.',
    image: '/salon-images/facial.png',
    price: 'From $65',
    duration: '60 min',
  },
  {
    title: 'Makeup & Bridal',
    description: 'Stunning makeup artistry for every occasion, from subtle everyday looks to glamorous bridal packages.',
    image: '/salon-images/makeup.png',
    price: 'From $75',
    duration: '90 min',
  },
];

export default function FeaturedServices({ onNavigate }: FeaturedServicesProps) {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-rose-500 font-semibold text-sm tracking-wider uppercase">What We Offer</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Our Popular Services
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Discover our most loved treatments, each designed to leave you feeling 
            refreshed, beautiful, and confident.
          </p>
        </motion.div>

        {/* Service Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {featuredServices.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -8 }}
              className="group relative bg-white rounded-3xl overflow-hidden shadow-lg shadow-rose-100/50 hover:shadow-xl hover:shadow-rose-200/50 transition-shadow duration-500"
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <span className="text-rose-600 font-bold text-sm">{service.price}</span>
                </div>
                <div className="absolute bottom-4 left-4 flex items-center gap-1.5 bg-black/30 backdrop-blur-sm px-3 py-1.5 rounded-full">
                  <Clock className="w-3.5 h-3.5 text-white/80" />
                  <span className="text-white/90 text-xs font-medium">{service.duration}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">{service.description}</p>
                <motion.button
                  whileHover={{ x: 5 }}
                  onClick={() => {
                    onNavigate('booking');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="mt-4 flex items-center gap-2 text-rose-600 font-semibold text-sm group/btn"
                >
                  Book Now
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              onNavigate('services');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="px-8 py-3 bg-rose-50 text-rose-600 rounded-full font-semibold hover:bg-rose-100 transition-colors duration-300 border border-rose-100"
          >
            View All Services
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
