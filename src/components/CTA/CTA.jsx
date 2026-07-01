import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Calendar, ArrowRight, X, CalendarDays, Clock, CheckCircle2 } from "lucide-react";

export default function CTA() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", date: "", time: "10:00 AM" });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setIsModalOpen(false);
      setFormData({ name: "", email: "", date: "", time: "10:00 AM" });
    }, 2500);
  };

  const timeSlots = ["10:00 AM", "11:30 AM", "2:00 PM", "4:30 PM"];

  return (
    <section className="py-12 sm:py-16 px-4 max-w-5xl mx-auto w-full select-none">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative overflow-hidden bg-gradient-to-br from-white via-[#FAFAFA] to-brand-primary/5 border border-gray-100 rounded-[2rem] p-8 sm:p-12 md:p-16 shadow-premium text-center"
      >
        {/* Floating background shapes */}
        <motion.div 
          animate={{ y: [0, -15, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-brand-primary/5 blur-xl pointer-events-none"
        />
        <motion.div 
          animate={{ y: [0, 15, 0], rotate: [0, -10, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute -bottom-16 -right-16 w-64 h-64 rounded-full bg-brand-secondary/5 blur-2xl pointer-events-none"
        />

        <div className="relative z-10 max-w-2xl mx-auto flex flex-col items-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-brand-text-header tracking-tight mb-4 font-display">
            Still have questions?
          </h2>
          <p className="text-brand-text-muted text-base sm:text-lg mb-8 leading-relaxed font-sans max-w-lg">
            Our marketing technology experts are here to help you design, scale, and automate your systems. Get in touch today.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto">
            {/* Contact Support */}
            <motion.a
              href="mailto:support@martechadda.com"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-base font-bold shadow-md shadow-brand-primary/20 hover:shadow-lg hover:shadow-brand-primary/30 transition-all duration-300 cursor-pointer"
            >
              <Mail className="w-4 h-4" />
              <span>Contact Support</span>
            </motion.a>

            {/* Book Consultation */}
            <motion.button
              type="button"
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsModalOpen(true)}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-white hover:bg-gray-50 text-brand-text-header hover:text-brand-primary text-base font-bold border border-gray-200 hover:border-brand-primary shadow-premium transition-all duration-300 group cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-brand-primary" />
              <span>Book Free Consultation</span>
              <ArrowRight className="w-4 h-4 text-brand-muted group-hover:text-brand-primary group-hover:translate-x-1 transition-all" />
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* 6. BOOKING MODAL OVERLAY */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-brand-dark/40 backdrop-blur-sm"
            />

            {/* Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden z-10"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 text-brand-muted hover:text-brand-primary transition-all cursor-pointer z-20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-6 sm:p-8">
                <AnimatePresence mode="wait">
                  {!isSubmitted ? (
                    <motion.form
                      key="booking-form"
                      onSubmit={handleSubmit}
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col gap-5 text-left"
                    >
                      <div>
                        <h3 className="text-xl sm:text-2xl font-bold text-brand-text-header mb-1 flex items-center gap-2">
                          <CalendarDays className="w-6 h-6 text-brand-primary" />
                          Book Free Consultation
                        </h3>
                        <p className="text-xs sm:text-sm text-brand-text-muted">
                          Connect with a verified MarTech expert for 30 minutes.
                        </p>
                      </div>

                      {/* Name input */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-brand-text-header">Your Name</label>
                        <input
                          required
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleInputChange}
                          placeholder="e.g. Abhishekh Sharma"
                          className="px-4 py-2.5 rounded-xl border border-gray-200 focus:border-brand-primary outline-none text-sm transition-all bg-[#F8F9FB] focus:bg-white"
                        />
                      </div>

                      {/* Email input */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-brand-text-header">Work Email</label>
                        <input
                          required
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="e.g. name@company.com"
                          className="px-4 py-2.5 rounded-xl border border-gray-200 focus:border-brand-primary outline-none text-sm transition-all bg-[#F8F9FB] focus:bg-white"
                        />
                      </div>

                      {/* Date selection */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-brand-text-header">Preferred Date</label>
                        <input
                          required
                          type="date"
                          name="date"
                          value={formData.date}
                          onChange={handleInputChange}
                          className="px-4 py-2.5 rounded-xl border border-gray-200 focus:border-brand-primary outline-none text-sm transition-all bg-[#F8F9FB] focus:bg-white"
                        />
                      </div>

                      {/* Time slot grid */}
                      <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-bold text-brand-text-header flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-brand-primary" /> Preferred Time (IST)
                        </label>
                        <div className="grid grid-cols-4 gap-2">
                          {timeSlots.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              onClick={() => setFormData(prev => ({ ...prev, time: slot }))}
                              className={`py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                                formData.time === slot
                                  ? "bg-brand-primary border-brand-primary text-white shadow-md shadow-brand-primary/20"
                                  : "bg-white border-gray-200 text-brand-text-muted hover:border-brand-primary hover:text-brand-primary"
                              }`}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="mt-2 w-full py-3.5 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white font-bold text-sm shadow-md shadow-brand-primary/20 hover:shadow-lg transition-all duration-300 cursor-pointer active:scale-98"
                      >
                        Confirm Appointment
                      </button>
                    </motion.form>
                  ) : (
                    <motion.div
                      key="success-screen"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center justify-center text-center py-10 px-4"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                      >
                        <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
                      </motion.div>
                      <h4 className="text-xl font-bold text-brand-text-header mb-2 font-display">
                        Booking Confirmed!
                      </h4>
                      <p className="text-sm text-brand-text-muted max-w-sm leading-relaxed mb-4">
                        Thank you, <span className="font-semibold text-brand-text-header">{formData.name}</span>. We've sent a calendar invitation and meeting link to <span className="font-semibold text-brand-text-header">{formData.email}</span> for <span className="font-semibold text-brand-text-header">{formData.date}</span> at <span className="font-semibold text-brand-text-header">{formData.time}</span>.
                      </p>
                      <span className="text-xs text-brand-primary font-semibold animate-pulse">
                        Closing calendar...
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
