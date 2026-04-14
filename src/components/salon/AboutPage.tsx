'use client';

import { motion } from 'framer-motion';
import { Award, Heart, Leaf, Star, Quote } from 'lucide-react';

const teamMembers = [
  {
    name: 'Sophia Laurent',
    role: 'Master Hair Stylist',
    image: '/salon-images/stylist1.png',
    experience: '12+ years',
    specialties: ['Precision Cuts', 'Hair Coloring', 'Bridal Styling'],
    bio: 'Sophia brings over a decade of experience in transforming hair into works of art. Trained in Paris and Milan, she specializes in precision cuts and avant-garde color techniques that have earned her a loyal following.',
  },
  {
    name: 'Emma Chen',
    role: 'Makeup Artist & Esthetician',
    image: '/salon-images/stylist2.png',
    experience: '8+ years',
    specialties: ['Bridal Makeup', 'Facial Treatments', 'Skincare'],
    bio: 'Emma is a certified makeup artist and esthetician known for her ability to enhance natural beauty. Her bridal work has been featured in leading wedding magazines, and her facials are legendary among our regulars.',
  },
  {
    name: 'Isabella Rivera',
    role: 'Spa & Wellness Expert',
    image: '/salon-images/stylist3.png',
    experience: '10+ years',
    specialties: ['Hot Stone Therapy', 'Aromatherapy', 'Deep Tissue Massage'],
    bio: 'Isabella combines Eastern and Western wellness traditions to create deeply relaxing spa experiences. Her holistic approach to beauty and wellness ensures every treatment addresses both body and mind.',
  },
];

const values = [
  {
    icon: Heart,
    title: 'Passion for Beauty',
    description: 'Every treatment is delivered with genuine passion and dedication to making you feel beautiful.',
  },
  {
    icon: Award,
    title: 'Award-Winning Team',
    description: 'Our stylists and therapists are recognized industry leaders with years of professional experience.',
  },
  {
    icon: Leaf,
    title: 'Premium Products',
    description: 'We use only the finest, cruelty-free products that are gentle on your skin and the environment.',
  },
  {
    icon: Star,
    title: 'Personalized Experience',
    description: 'Every visit is tailored to your unique needs, preferences, and beauty goals for the best results.',
  },
];

const testimonials = [
  {
    name: 'Sarah M.',
    text: 'The best salon experience I\'ve ever had! Sophia understood exactly what I wanted and delivered beyond my expectations.',
    rating: 5,
  },
  {
    name: 'Jessica L.',
    text: 'Emma\'s bridal makeup was absolutely stunning. I felt like a princess on my wedding day. Highly recommend!',
    rating: 5,
  },
  {
    name: 'Amanda K.',
    text: 'The spa treatment with Isabella was the most relaxing experience. I left feeling completely renewed and refreshed.',
    rating: 5,
  },
];

export default function AboutPage() {
  return (
    <section className="min-h-screen pt-28 pb-24 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-rose-500 font-semibold text-sm tracking-wider uppercase">Our Story</span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mt-3 mb-4">
            About Luxe Beauty
          </h1>
          <p className="text-gray-500 max-w-2xl mx-auto text-lg">
            Where luxury meets expertise. Discover the passion and artistry behind every service we offer.
          </p>
        </motion.div>

        {/* Salon Story */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="bg-white rounded-3xl p-8 sm:p-12 shadow-lg border border-rose-50 mb-20"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-6">
                A Legacy of Beauty & Excellence
              </h2>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  Founded in 2010, Luxe Beauty Salon was born from a simple yet powerful vision: to create a 
                  sanctuary where beauty, wellness, and artistry converge. What began as a small boutique salon 
                  has grown into one of the city&apos;s most sought-after beauty destinations, trusted by thousands 
                  of clients who return time and again for our exceptional service.
                </p>
                <p>
                  Our philosophy is rooted in the belief that true beauty comes from within, and our role is 
                  to help you express it outwardly. Every treatment we offer is carefully curated to not only 
                  enhance your appearance but also to nurture your well-being. From the moment you step through 
                  our doors, you&apos;ll be enveloped in an atmosphere of warmth, elegance, and genuine care.
                </p>
                <p>
                  We invest continuously in the latest techniques, premium products, and ongoing education for 
                  our team to ensure you always receive the very best. At Luxe, you&apos;re not just a client 
                  &mdash; you&apos;re part of our family.
                </p>
              </div>
            </div>
            <div className="relative">
              <img
                src="/salon-images/hero-bg.png"
                alt="Luxe Beauty Salon Interior"
                className="rounded-2xl w-full h-80 object-cover shadow-lg"
              />
              <div className="absolute -bottom-4 -left-4 bg-rose-600 text-white rounded-2xl p-4 shadow-lg">
                <p className="text-3xl font-bold">15+</p>
                <p className="text-rose-100 text-sm">Years of Excellence</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 text-center mb-12">
            Why Choose Luxe?
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl p-6 text-center shadow-md hover:shadow-lg transition-all duration-300 border border-rose-50"
              >
                <div className="w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <value.icon className="w-7 h-7 text-rose-500" />
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">{value.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Team Members */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <div className="text-center mb-12">
            <span className="text-rose-500 font-semibold text-sm tracking-wider uppercase">Meet the Experts</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-3">
              Our Talented Team
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{ y: -8 }}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-500 border border-rose-50"
              >
                <div className="relative h-80 overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-bold text-white">{member.name}</h3>
                    <p className="text-rose-300 text-sm font-medium">{member.role}</p>
                  </div>
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                    <span className="text-rose-600 text-xs font-semibold">{member.experience}</span>
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-gray-500 text-sm leading-relaxed mb-3">{member.bio}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {member.specialties.map((specialty) => (
                      <span
                        key={specialty}
                        className="bg-rose-50 text-rose-600 text-xs font-medium px-2.5 py-1 rounded-full"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-center mb-12">
            <span className="text-rose-500 font-semibold text-sm tracking-wider uppercase">Client Love</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mt-3">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-all duration-300 border border-rose-50"
              >
                <Quote className="w-8 h-8 text-rose-200 mb-3" />
                <p className="text-gray-600 leading-relaxed mb-4 text-sm">&ldquo;{testimonial.text}&rdquo;</p>
                <div className="flex items-center justify-between">
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <div className="flex gap-0.5">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-4 h-4 text-gold-500 fill-gold-500" />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
