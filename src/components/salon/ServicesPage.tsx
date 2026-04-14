'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { Clock, ArrowRight, Search, X } from 'lucide-react';

type Page = 'home' | 'services' | 'booking' | 'about' | 'contact';

interface ServicesPageProps {
  onNavigate: (page: Page) => void;
}

const categories = ['All', 'Hair', 'Skin', 'Makeup', 'Spa', 'Nails'];

const services = [
  {
    id: 1,
    title: 'Classic Haircut',
    category: 'Hair',
    description: 'Precision haircut tailored to your face shape and lifestyle by our expert stylists.',
    price: 45,
    duration: '45 min',
    image: '/salon-images/haircut.png',
    popular: true,
  },
  {
    id: 2,
    title: 'Hair Coloring',
    category: 'Hair',
    description: 'Full color or highlights using premium, ammonia-free products for vibrant results.',
    price: 120,
    duration: '120 min',
    image: '/salon-images/haircut.png',
    popular: false,
  },
  {
    id: 3,
    title: 'Deep Cleansing Facial',
    category: 'Skin',
    description: 'Deep pore cleansing facial that removes impurities and leaves skin radiant and fresh.',
    price: 65,
    duration: '60 min',
    image: '/salon-images/facial.png',
    popular: true,
  },
  {
    id: 4,
    title: 'Anti-Aging Facial',
    category: 'Skin',
    description: 'Advanced anti-aging treatment with collagen boost to reduce fine lines and wrinkles.',
    price: 95,
    duration: '75 min',
    image: '/salon-images/facial.png',
    popular: false,
  },
  {
    id: 5,
    title: 'Bridal Makeup',
    category: 'Makeup',
    description: 'Complete bridal makeup package including trial session for your perfect wedding day look.',
    price: 200,
    duration: '120 min',
    image: '/salon-images/makeup.png',
    popular: true,
  },
  {
    id: 6,
    title: 'Evening Glam Makeup',
    category: 'Makeup',
    description: 'Sophisticated evening look with long-lasting products for a glamorous night out.',
    price: 75,
    duration: '60 min',
    image: '/salon-images/makeup.png',
    popular: false,
  },
  {
    id: 7,
    title: 'Full Body Massage',
    category: 'Spa',
    description: 'Relaxing full body massage using essential oils to relieve stress and tension.',
    price: 110,
    duration: '90 min',
    image: '/salon-images/spa.png',
    popular: true,
  },
  {
    id: 8,
    title: 'Hot Stone Therapy',
    category: 'Spa',
    description: 'Therapeutic hot stone massage that promotes deep relaxation and muscle relief.',
    price: 130,
    duration: '90 min',
    image: '/salon-images/spa.png',
    popular: false,
  },
  {
    id: 9,
    title: 'Classic Manicure',
    category: 'Nails',
    description: 'Nail shaping, cuticle care, hand massage and polish application for beautiful nails.',
    price: 35,
    duration: '45 min',
    image: '/salon-images/manicure.png',
    popular: true,
  },
  {
    id: 10,
    title: 'Gel Nail Art',
    category: 'Nails',
    description: 'Creative gel nail art with intricate designs, long-lasting shine and premium finish.',
    price: 55,
    duration: '60 min',
    image: '/salon-images/manicure.png',
    popular: false,
  },
];

export default function ServicesPage({ onNavigate }: ServicesPageProps) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredServices = services.filter((service) => {
    const matchesCategory = activeCategory === 'All' || service.category === activeCategory;
    const matchesSearch = service.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      service.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="min-h-screen pt-28 pb-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="text-rose-500 font-semibold text-sm tracking-wider uppercase">Our Menu</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            Our Services
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Explore our complete range of premium beauty treatments designed 
            to pamper you from head to toe.
          </p>
        </motion.div>

        {/* Search & Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-10 space-y-6"
        >
          {/* Search Bar */}
          <div className="max-w-md mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search services..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-12 py-3 rounded-full border border-rose-100 bg-white focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent text-gray-700 placeholder-gray-400 shadow-sm"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? 'bg-rose-600 text-white shadow-md shadow-rose-200'
                    : 'bg-white text-gray-600 hover:bg-rose-50 hover:text-rose-600 border border-rose-100'
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </motion.div>

        {/* Results Count */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-gray-500 text-sm mb-6"
        >
          Showing {filteredServices.length} service{filteredServices.length !== 1 ? 's' : ''}
        </motion.p>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, index) => (
              <motion.div
                key={service.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                whileHover={{ y: -6 }}
                className="group bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:shadow-rose-100/50 transition-all duration-500 border border-rose-50"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  {service.popular && (
                    <div className="absolute top-3 right-3 bg-rose-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                      Popular
                    </div>
                  )}
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 bg-white/90 backdrop-blur-sm px-3 py-1.5 rounded-full">
                    <Clock className="w-3.5 h-3.5 text-rose-500" />
                    <span className="text-gray-700 text-xs font-medium">{service.duration}</span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-lg font-bold text-gray-900">{service.title}</h3>
                    <span className="text-rose-600 font-bold text-lg">${service.price}</span>
                  </div>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{service.description}</p>
                  <motion.button
                    whileHover={{ x: 5 }}
                    onClick={() => {
                      onNavigate('booking');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="flex items-center gap-2 text-rose-600 font-semibold text-sm group/btn"
                  >
                    Book This Service
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                  </motion.button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* No Results */}
        {filteredServices.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-gray-400 text-lg">No services found matching your criteria.</p>
            <button
              onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}
              className="mt-4 text-rose-600 font-semibold hover:underline"
            >
              Clear Filters
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}
