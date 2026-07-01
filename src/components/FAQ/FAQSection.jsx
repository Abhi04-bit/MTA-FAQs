import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import FAQCard from "./FAQCard";
import { Info, RefreshCw } from "lucide-react";

export default function FAQSection({ faqs, searchQuery, onResetSearch, categoryName }) {
  // Store the active (open) accordion ID. If null, all are closed.
  const [openFaqId, setOpenFaqId] = useState(null);

  // Close accordion when category or search changes
  useEffect(() => {
    setOpenFaqId(null);
  }, [categoryName, searchQuery]);

  const handleToggle = (id) => {
    setOpenFaqId(prevId => (prevId === id ? null : id));
  };

  // Check if hash matches an FAQ ID to auto-expand it on initial mount
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.startsWith("#faq-")) {
      const id = hash.replace("#faq-", "");
      setOpenFaqId(id);
      // Smooth scroll to the element
      const element = document.getElementById(`faq-${id}`);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: "smooth", block: "center" });
        }, 300);
      }
    }
  }, []);

  // Framer Motion container variants for stagger reveals
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 12 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 260, damping: 25 } }
  };

  return (
    <div className="w-full flex flex-col">
      {/* 1. Result summary header */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 select-none">
        {searchQuery ? (
          <div className="flex items-center gap-2 bg-brand-primary/5 border border-brand-primary/10 px-3.5 py-1.5 rounded-xl text-brand-primary text-xs sm:text-sm font-semibold">
            <Info className="w-4 h-4 shrink-0" />
            <span>
              Showing {faqs.length} {faqs.length === 1 ? "result" : "results"} for "{searchQuery}"
            </span>
          </div>
        ) : (
          <div className="text-xs sm:text-sm text-brand-text-muted font-medium">
            Category: <span className="text-brand-text-header font-bold">{categoryName}</span> ({faqs.length} {faqs.length === 1 ? "question" : "questions"})
          </div>
        )}
      </div>

      {/* 2. FAQ Cards List */}
      <AnimatePresence mode="wait">
        {faqs.length > 0 ? (
          <motion.div
            key="faq-list"
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="flex flex-col"
          >
            {faqs.map((faq) => (
              <motion.div key={faq.id} variants={itemVariants}>
                <FAQCard
                  faq={faq}
                  isOpen={openFaqId === faq.id}
                  onToggle={() => handleToggle(faq.id)}
                  searchQuery={searchQuery}
                />
              </motion.div>
            ))}
          </motion.div>
        ) : (
          /* 3. Empty State Illustration */
          <motion.div
            key="empty-state"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center justify-center text-center py-12 px-6 bg-white border border-gray-200 rounded-3xl shadow-premium max-w-lg mx-auto w-full my-4"
          >
            {/* Elegant empty search SVG */}
            <div className="relative w-36 h-36 mb-6 flex items-center justify-center">
              {/* Outer halo background */}
              <div className="absolute inset-0 bg-brand-primary/5 rounded-full animate-pulse" />
              
              {/* Floating magnifying glass SVG */}
              <svg className="w-24 h-24 text-brand-primary/40 relative z-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                <circle cx="10" cy="10" r="2.5" className="text-brand-secondary/50 fill-brand-secondary/5" />
              </svg>
              
              {/* Question mark badges */}
              <motion.span 
                animate={{ y: [0, -6, 0] }}
                transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                className="absolute top-4 right-4 bg-brand-secondary text-white font-bold text-xs w-6 h-6 rounded-full flex items-center justify-center shadow-lg"
              >
                ?
              </motion.span>
              <motion.span 
                animate={{ y: [0, 5, 0] }}
                transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
                className="absolute bottom-6 left-2 bg-brand-primary text-white font-semibold text-[10px] w-5 h-5 rounded-full flex items-center justify-center shadow"
              >
                ?
              </motion.span>
            </div>

            <h3 className="text-xl font-bold text-brand-text-header mb-2 font-display">
              No matching questions found
            </h3>
            
            <p className="text-brand-text-muted text-sm leading-relaxed max-w-sm mb-6">
              We couldn't find any FAQs matching "{searchQuery}". Try refining your keywords, clearing filters, or browsing other categories.
            </p>

            <button
              onClick={onResetSearch}
              className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-brand-primary hover:bg-brand-primary-hover text-white text-sm font-semibold shadow-md shadow-brand-primary/20 hover:shadow-lg transition-all duration-300 group active:scale-95 cursor-pointer"
            >
              <RefreshCw className="w-4 h-4 transition-transform duration-500 group-hover:rotate-180" />
              <span>View All FAQs</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
