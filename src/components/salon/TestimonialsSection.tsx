'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

type Page = 'home' | 'services' | 'booking' | 'about' | 'contact';

interface TestimonialsSectionProps {
  onNavigate: (page: Page) => void;
}

const testimonials = [
  {
    name: 'Sarah Mitchell',
    role: 'Regular Client',
    text: 'Luxe Beauty Salon is my absolute favorite! Sophia always knows exactly what I want and delivers stunning results every single time. I wouldn\'t trust anyone else with my hair.',
    rating: 5,
    image: '/salon-images/stylist1.png',
  },
  {
    name: 'Emily Watson',
    role: 'Bride',
    text: 'Emma made me feel like a princess on my wedding day. The makeup was flawless and lasted the entire evening. All my guests kept asking who did my makeup!',
    rating: 5,
    image: '/salon-images/stylist2.png',
  },
  {
    name: 'Rachel Kim',
    role: 'Spa Enthusiast',
    text: 'The hot stone therapy with Isabella is pure bliss. I go every month and it\'s the highlight of my self-care routine. The atmosphere is incredibly relaxing.',
    rating: 5,
    image: '/salon-images/stylist3.png',
  },
];

export default function TestimonialsSection({ onNavigate }: TestimonialsSectionProps) {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-rose-500 font-semibold text-sm tracking-wider uppercase">Testimonials</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            What Our Clients Say
          </h2>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Real stories from real clients who love their Luxe experience.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -6 }}
              className="bg-white rounded-3xl p-8 shadow-lg shadow-rose-100/50 hover:shadow-xl hover:shadow-rose-200/50 transition-all duration-500 border border-rose-50"
            >
              <Quote className="w-10 h-10 text-rose-100 mb-4" />
              <p className="text-gray-600 leading-relaxed mb-6 text-sm">
                &ldquo;{testimonial.text}&rdquo;
              </p>
              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover ring-2 ring-rose-100"
                />
                <div>
                  <p className="font-bold text-gray-900">{testimonial.name}</p>
                  <p className="text-gray-500 text-xs">{testimonial.role}</p>
                </div>
                <div className="ml-auto flex gap-0.5">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-gold-500 fill-gold-500" />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
