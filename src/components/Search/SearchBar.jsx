import React, { useRef, useEffect } from "react";
import { Search, Delete } from "lucide-react";
import { motion } from "framer-motion";

export default function SearchBar({ value, onChange, onClear }) {
  const inputRef = useRef(null);

  // Ctrl + K keyboard shortcut helper
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleClear = (e) => {
    e.preventDefault();
    e.stopPropagation();
    onClear();
    if (inputRef.current) {
      inputRef.current.focus();
    }
  };

  return (
    <motion.div 
      initial={{ scale: 0.95, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className="relative w-full max-w-2xl mx-auto group z-10"
    >
      {/* Background glow effect on focus-within */}
      <div className="absolute -inset-1 bg-gradient-to-r from-brand-primary to-brand-secondary rounded-full blur-md opacity-20 group-focus-within:opacity-40 transition duration-500 pointer-events-none" />
      
      {/* Search Input Box */}
      <div className="relative flex items-center bg-white border border-gray-200 group-focus-within:border-brand-primary rounded-full px-5 py-3.5 shadow-premium transition-all duration-300">
        <Search className="w-5 h-5 text-brand-muted group-focus-within:text-brand-primary transition-colors duration-300 mr-3 shrink-0" />
        
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search guides, FAQs, and keywords..."
          className="w-full bg-transparent text-brand-text-header font-sans text-base outline-none placeholder-gray-400"
          id="faq-search-input"
        />

        {/* Clear Button or Hotkey Badge */}
        {value ? (
          <button
            type="button"
            onMouseDown={handleClear}
            onClick={handleClear}
            className="flex items-center justify-center p-1.5 rounded-full hover:bg-gray-100 text-brand-muted hover:text-brand-primary transition-all mr-1 cursor-pointer shrink-0"
            title="Clear search"
          >
            <Delete className="w-4 h-4" />
          </button>
        ) : (
          <div className="hidden sm:flex items-center gap-1 bg-gray-50 border border-gray-200 px-2 py-0.5 rounded text-xs text-brand-muted font-mono shrink-0 select-none">
            <span className="text-[10px]">Ctrl</span>
            <span>+</span>
            <span className="text-[10px]">K</span>
          </div>
        )}
      </div>
    </motion.div>
  );
}
