'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CalendarDays, Clock, CheckCircle2, User, Phone, Sparkles } from 'lucide-react';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const services = [
  { value: 'classic-haircut', label: 'Classic Haircut', price: 45 },
  { value: 'hair-coloring', label: 'Hair Coloring', price: 120 },
  { value: 'deep-cleansing-facial', label: 'Deep Cleansing Facial', price: 65 },
  { value: 'anti-aging-facial', label: 'Anti-Aging Facial', price: 95 },
  { value: 'bridal-makeup', label: 'Bridal Makeup', price: 200 },
  { value: 'evening-glam-makeup', label: 'Evening Glam Makeup', price: 75 },
  { value: 'full-body-massage', label: 'Full Body Massage', price: 110 },
  { value: 'hot-stone-therapy', label: 'Hot Stone Therapy', price: 130 },
  { value: 'classic-manicure', label: 'Classic Manicure', price: 35 },
  { value: 'gel-nail-art', label: 'Gel Nail Art', price: 55 },
];

const timeSlots = [
  '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM', '11:00 AM', '11:30 AM',
  '12:00 PM', '12:30 PM', '01:00 PM', '01:30 PM', '02:00 PM', '02:30 PM',
  '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM', '05:00 PM', '05:30 PM',
  '06:00 PM', '06:30 PM', '07:00 PM',
];

const bookedSlots: Record<string, string[]> = {
  '2026-04-15': ['10:00 AM', '02:00 PM', '04:00 PM'],
  '2026-04-16': ['09:00 AM', '11:00 AM', '03:00 PM'],
};

export default function BookingPage() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [time, setTime] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isBooked, setIsBooked] = useState(false);

  const selectedService = services.find((s) => s.value === formData.service);
  const dateKey = date?.toISOString().split('T')[0] || '';
  const unavailableSlots = bookedSlots[dateKey] || [];
  const availableSlots = timeSlots.filter((slot) => !unavailableSlots.includes(slot));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !time || !formData.name || !formData.phone || !formData.service) return;

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          phone: formData.phone,
          service: selectedService?.label,
          date: dateKey,
          time,
          message: formData.message,
        }),
      });

      if (response.ok) {
        setIsBooked(true);
      }
    } catch {
      console.error('Booking failed');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setDate(undefined);
    setTime('');
    setFormData({ name: '', phone: '', service: '', message: '' });
    setIsBooked(false);
  };

  return (
    <section className="min-h-screen pt-28 pb-24 bg-cream">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-rose-50 border border-rose-100 rounded-full px-4 py-2 mb-4">
            <CalendarDays className="w-4 h-4 text-rose-500" />
            <span className="text-rose-600 text-sm font-medium">Schedule Your Visit</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Book an Appointment
          </h1>
          <p className="text-gray-500 max-w-lg mx-auto text-lg">
            Choose your preferred service, date, and time. We look forward to pampering you!
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {isBooked ? (
            <motion.div
              key="confirmation"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl p-8 sm:p-12 shadow-xl text-center border border-rose-50"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', stiffness: 200, delay: 0.2 }}
                className="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6"
              >
                <CheckCircle2 className="w-10 h-10 text-green-500" />
              </motion.div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                Booking Confirmed!
              </h2>
              <p className="text-gray-500 mb-8 max-w-md mx-auto">
                Thank you, <span className="font-semibold text-gray-700">{formData.name}</span>! 
                Your appointment has been scheduled. We&apos;ll send a confirmation to your phone.
              </p>

              <div className="bg-rose-50 rounded-2xl p-6 max-w-sm mx-auto mb-8 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm">Service</span>
                  <span className="font-semibold text-gray-900">{selectedService?.label}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm">Date</span>
                  <span className="font-semibold text-gray-900">{date?.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm">Time</span>
                  <span className="font-semibold text-gray-900">{time}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-500 text-sm">Price</span>
                  <span className="font-bold text-rose-600">${selectedService?.price}</span>
                </div>
              </div>

              <Button onClick={handleReset} className="bg-rose-600 hover:bg-rose-700 rounded-full px-8">
                Book Another Appointment
              </Button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              onSubmit={handleSubmit}
              className="bg-white rounded-3xl p-6 sm:p-10 shadow-xl border border-rose-50"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Left Column */}
                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <User className="w-5 h-5 text-rose-500" />
                    Your Information
                  </h3>

                  {/* Name */}
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-gray-700 font-medium">
                      Full Name <span className="text-rose-500">*</span>
                    </Label>
                    <div className="relative">
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        id="name"
                        placeholder="Enter your full name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="pl-10 border-rose-100 focus:border-rose-300 rounded-xl"
                        required
                      />
                    </div>
                  </div>

                  {/* Phone */}
                  <div className="space-y-2">
                    <Label htmlFor="phone" className="text-gray-700 font-medium">
                      Phone Number <span className="text-rose-500">*</span>
                    </Label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+1 (555) 000-0000"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="pl-10 border-rose-100 focus:border-rose-300 rounded-xl"
                        required
                      />
                    </div>
                  </div>

                  {/* Service */}
                  <div className="space-y-2">
                    <Label htmlFor="service" className="text-gray-700 font-medium">
                      Select Service <span className="text-rose-500">*</span>
                    </Label>
                    <Select
                      value={formData.service}
                      onValueChange={(value) => setFormData({ ...formData, service: value })}
                    >
                      <SelectTrigger className="border-rose-100 focus:border-rose-300 rounded-xl">
                        <SelectValue placeholder="Choose a service" />
                      </SelectTrigger>
                      <SelectContent>
                        {services.map((service) => (
                          <SelectItem key={service.value} value={service.value}>
                            {service.label} - ${service.price}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-gray-700 font-medium">
                      Special Requests
                    </Label>
                    <textarea
                      id="message"
                      placeholder="Any special requests or notes..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      rows={3}
                      className="w-full px-3 py-2 border border-rose-100 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-transparent text-gray-700 placeholder-gray-400 resize-none"
                    />
                  </div>
                </div>

                {/* Right Column */}
                <div className="space-y-6">
                  <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                    <CalendarDays className="w-5 h-5 text-rose-500" />
                    Date & Time
                  </h3>

                  {/* Date Picker */}
                  <div className="space-y-2">
                    <Label className="text-gray-700 font-medium">
                      Select Date <span className="text-rose-500">*</span>
                    </Label>
                    <Popover>
                      <PopoverTrigger asChild>
                        <Button
                          variant="outline"
                          className={`w-full justify-start text-left font-normal rounded-xl border-rose-100 h-12 ${
                            !date && 'text-gray-400'
                          }`}
                        >
                          <CalendarDays className="mr-2 h-4 w-4" />
                          {date ? date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : 'Pick a date'}
                        </Button>
                      </PopoverTrigger>
                      <PopoverContent className="w-auto p-0" align="start">
                        <Calendar
                          mode="single"
                          selected={date}
                          onSelect={setDate}
                          disabled={(d) => d < new Date(new Date().setHours(0, 0, 0, 0))}
                          initialFocus
                        />
                      </PopoverContent>
                    </Popover>
                  </div>

                  {/* Time Slots */}
                  <div className="space-y-2">
                    <Label className="text-gray-700 font-medium flex items-center gap-2">
                      <Clock className="w-4 h-4 text-rose-500" />
                      Select Time <span className="text-rose-500">*</span>
                    </Label>
                    {date ? (
                      <div className="grid grid-cols-3 gap-2 max-h-56 overflow-y-auto pr-1">
                        {availableSlots.map((slot) => (
                          <motion.button
                            key={slot}
                            type="button"
                            whileHover={{ scale: 1.03 }}
                            whileTap={{ scale: 0.97 }}
                            onClick={() => setTime(slot)}
                            className={`px-2 py-2.5 rounded-xl text-xs font-medium transition-all duration-200 ${
                              time === slot
                                ? 'bg-rose-600 text-white shadow-md shadow-rose-200'
                                : 'bg-rose-50 text-gray-700 hover:bg-rose-100 border border-rose-100'
                            }`}
                          >
                            {slot}
                          </motion.button>
                        ))}
                      </div>
                    ) : (
                      <div className="bg-rose-50 rounded-xl p-6 text-center border border-rose-100">
                        <CalendarDays className="w-8 h-8 text-rose-300 mx-auto mb-2" />
                        <p className="text-gray-400 text-sm">Please select a date first</p>
                      </div>
                    )}
                  </div>

                  {/* Price Summary */}
                  {selectedService && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="bg-gradient-to-r from-rose-50 to-rose-100/50 rounded-2xl p-5 border border-rose-100"
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <Sparkles className="w-4 h-4 text-rose-500" />
                        <span className="text-sm font-medium text-rose-600">Price Summary</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-700">{selectedService.label}</span>
                        <span className="text-xl font-bold text-rose-600">${selectedService.price}</span>
                      </div>
                    </motion.div>
                  )}
                </div>
              </div>

              {/* Submit Button */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-8"
              >
                <Button
                  type="submit"
                  disabled={!date || !time || !formData.name || !formData.phone || !formData.service || isSubmitting}
                  className="w-full bg-gradient-to-r from-rose-500 to-rose-600 hover:from-rose-600 hover:to-rose-700 text-white rounded-full py-6 text-lg font-semibold shadow-lg shadow-rose-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Booking...
                    </span>
                  ) : (
                    'Confirm Booking'
                  )}
                </Button>
              </motion.div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
