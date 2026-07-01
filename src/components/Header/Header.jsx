import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: "Marketing Services", href: "#services" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Resources", href: "#resources" },
    { label: "For Experts", href: "#for-experts" },
    { label: "Login", href: "#login" }
  ];

  return (
    <motion.header
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full bg-white/30 backdrop-blur-md border-b border-gray-100/40 sticky top-0 z-40 select-none shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between">
        
        {/* Logo and Brand Name */}
        <a href="/" className="flex items-center gap-3.5 group cursor-pointer">
          <img
            src="/logo.png"
            alt="MarTechAdda Logo"
            className="w-8 h-8 sm:w-9 sm:h-9 object-contain group-hover:scale-105 transition-transform duration-300"
          />
          <span className="font-bold text-lg sm:text-xl text-[#08060d] tracking-tight font-display">
            MarTechAdda
          </span>
        </a>

        {/* Desktop Menu with Dividers */}
        <nav className="hidden md:flex items-center h-full">
          {navLinks.map((link, idx) => (
            <React.Fragment key={link.label}>
              {/* Vertical divider before every navigation item */}
              <div className="h-4 w-[1px] bg-gray-200" aria-hidden="true" />
              <a
                href={link.href}
                className="px-5 py-2 text-sm sm:text-base font-semibold text-gray-600 hover:text-brand-primary transition-colors duration-200"
                onClick={(e) => {
                  e.preventDefault();
                  alert(`Navigating to ${link.label}...`);
                }}
              >
                {link.label}
              </a>
            </React.Fragment>
          ))}
        </nav>

        {/* Mobile/Tablet Menu Button */}
        <div className="flex md:hidden">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2 rounded-xl hover:bg-gray-50 text-gray-700 hover:text-brand-primary transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white border-t border-gray-50 overflow-hidden"
          >
            <div className="px-4 py-4 flex flex-col gap-1.5">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="px-4 py-3 rounded-xl text-base font-semibold text-gray-600 hover:bg-brand-primary/5 hover:text-brand-primary transition-all"
                  onClick={(e) => {
                    e.preventDefault();
                    setIsMobileMenuOpen(false);
                    alert(`Navigating to ${link.label}...`);
                  }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
