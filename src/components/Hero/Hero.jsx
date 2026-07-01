import React from "react";
import { motion } from "framer-motion";
import SearchBar from "../Search/SearchBar";

export default function Hero({ searchValue, onSearchChange, onSearchClear }) {
  return (
    <section className="relative overflow-hidden py-16 sm:py-24 px-4 text-center bg-[#FAFAFA] border-b border-gray-100">
      {/* Decorative premium spotlight gradients */}
      <div className="absolute top-[-120px] left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-brand-primary/15 rounded-full blur-[100px] opacity-75 pointer-events-none" />
      <div className="absolute top-[-60px] left-[20%] w-[350px] h-[350px] bg-brand-primary/8 rounded-full blur-[80px] opacity-60 pointer-events-none" />
      <div className="absolute top-[-60px] right-[25%] w-[300px] h-[250px] bg-brand-secondary/8 rounded-full blur-[90px] opacity-50 pointer-events-none" />
      
      {/* Grid background effect */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="relative max-w-4xl mx-auto flex flex-col items-center z-10">
        {/* Animated Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-1.5 px-3 py-1 mb-6 rounded-full bg-brand-primary/10 border border-brand-primary/20 text-brand-primary text-xs font-semibold tracking-wide"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse" />
          KNOWLEDGE BASE & SUPPORT
        </motion.div>

        {/* Large centered heading */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl md:text-6xl font-semibold text-brand-text-header tracking-tight leading-none mb-6 font-display"
        >
          How can we <span className="text-brand-primary">help</span> <span className="text-brand-secondary">you</span> today?
        </motion.h1>

        {/* Small subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-lg text-brand-text-muted max-w-xl mx-auto mb-10 leading-relaxed font-sans"
        >
          Search expert guides, FAQs, integration documents, and general support resources to scale your marketing tech.
        </motion.p>

        {/* Search Bar Component */}
        <div className="w-full max-w-2xl">
          <SearchBar value={searchValue} onChange={onSearchChange} onClear={onSearchClear} />
        </div>
      </div>
    </section>
  );
}
