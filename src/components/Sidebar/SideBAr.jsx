import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as Icons from "lucide-react";
import { ChevronDown, Menu } from "lucide-react";

// Helper component to dynamically render Lucide icons
export function CategoryIcon({ name, className }) {
  const IconComponent = Icons[name] || Icons.HelpCircle;
  return <IconComponent className={className} />;
}

export default function SideBAr({ categories, activeCategory, onCategoryChange, counts }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelectCategory = (catId) => {
    onCategoryChange(catId);
    setIsOpen(false);
  };

  // Find active category metadata
  const activeCatMeta = categories.find(c => c.id === activeCategory) || categories[0];

  return (
    <div className="w-full">
      {/* 1. MOBILE LAYOUT: Horizontal Scrollable Category Chips */}
      <div className="block md:hidden overflow-x-auto scrollbar-none py-3 px-4 -mx-4 flex gap-2 select-none border-b border-gray-100 bg-[#FAFAFA] sticky top-0 z-20">
        {categories.map((cat) => {
          const isActive = cat.id === activeCategory;
          const count = counts[cat.id] || 0;
          
          return (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 ${
                isActive
                  ? "bg-brand-primary text-white shadow-md shadow-brand-primary/20 scale-[1.02]"
                  : "bg-white text-brand-text-muted hover:text-brand-text-header border border-gray-200"
              }`}
            >
              <CategoryIcon name={cat.icon} className="w-4 h-4" />
              <span>{cat.name}</span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                isActive ? "bg-white/20 text-white" : "bg-gray-100 text-brand-text-muted"
              }`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* 2. TABLET LAYOUT: Collapsible Dropdown Selector */}
      <div className="hidden md:block lg:hidden mb-6 z-20 relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between bg-white border border-gray-200 px-5 py-3.5 rounded-xl shadow-premium hover:border-brand-primary transition-all duration-300"
        >
          <div className="flex items-center gap-3">
            <div className="p-2 bg-brand-primary/10 rounded-lg text-brand-primary">
              <CategoryIcon name={activeCatMeta.icon} className="w-5 h-5" />
            </div>
            <span className="font-semibold text-brand-text-header">{activeCatMeta.name}</span>
            <span className="text-xs bg-brand-primary/10 text-brand-primary px-2.5 py-0.5 rounded-full font-medium">
              {counts[activeCategory] || 0} Questions
            </span>
          </div>
          <motion.div
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <ChevronDown className="w-5 h-5 text-brand-muted" />
          </motion.div>
        </button>

        {/* Dropdown Options List */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute left-0 right-0 mt-2 bg-white border border-gray-200 rounded-xl shadow-xl z-30 max-h-[350px] overflow-y-auto p-2 categories-scrollbar"
            >
              {categories.map((cat) => {
                const isActive = cat.id === activeCategory;
                const count = counts[cat.id] || 0;
                
                return (
                  <button
                    key={cat.id}
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-lg text-left text-sm transition-all ${
                      isActive
                        ? "bg-brand-primary/5 text-brand-primary font-semibold"
                        : "text-brand-text-muted hover:bg-gray-50 hover:text-brand-text-header"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <CategoryIcon name={cat.icon} className={`w-4 h-4 ${isActive ? "text-brand-primary" : "text-brand-muted"}`} />
                      <span>{cat.name}</span>
                    </div>
                    <span className={`text-[11px] px-2 py-0.5 rounded-full ${
                      isActive ? "bg-brand-primary/10 text-brand-primary" : "bg-gray-100 text-brand-text-muted"
                    }`}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* 3. DESKTOP LAYOUT: Sticky Sidebar list of cards */}
      <div className="hidden lg:flex flex-col gap-2.5 sticky top-8 max-h-[calc(100vh-6rem)] overflow-y-auto pr-2 categories-scrollbar">
        <h3 className="text-xs font-semibold text-brand-text-muted uppercase tracking-wider mb-2 px-3">
          FAQ Categories
        </h3>
        
        {categories.map((cat) => {
          const isActive = cat.id === activeCategory;
          const count = counts[cat.id] || 0;

          return (
            <button
              key={cat.id}
              onClick={() => onCategoryChange(cat.id)}
              className="relative w-full group flex items-center justify-between p-3.5 rounded-2xl text-left transition-all duration-300 outline-none select-none cursor-pointer"
            >
              {/* Background Sliding Indicator for Active Category */}
              {isActive && (
                <motion.div
                  layoutId="activeCategoryBg"
                  className="absolute inset-0 bg-white border border-gray-100 rounded-2xl shadow-premium z-0"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}

              {/* Hover effect highlight */}
              {!isActive && (
                <div className="absolute inset-0 bg-gray-50/50 opacity-0 group-hover:opacity-100 border border-transparent group-hover:border-gray-200/50 rounded-2xl transition-all duration-300 z-0" />
              )}

              {/* Left Content: Icon and Text */}
              <div className="flex items-center gap-3.5 z-10">
                {/* Icon wrapper with hover/active transition */}
                <div className={`p-2 rounded-xl transition-all duration-300 ${
                  isActive 
                    ? "bg-brand-primary/10 text-brand-primary scale-[1.05]" 
                    : "bg-gray-50 group-hover:bg-brand-primary/5 text-brand-text-muted group-hover:text-brand-primary"
                }`}>
                  <CategoryIcon name={cat.icon} className="w-5 h-5 transition-transform duration-300 group-hover:scale-110" />
                </div>
                
                <span className={`font-semibold text-sm tracking-tight transition-colors duration-300 ${
                  isActive 
                    ? "text-brand-primary" 
                    : "text-brand-text-muted group-hover:text-brand-text-header"
                }`}>
                  {cat.name}
                </span>
              </div>

              {/* Right Content: Count Badge */}
              <div className="z-10 flex items-center gap-2">
                <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium transition-all duration-300 ${
                  isActive 
                    ? "bg-brand-primary/10 text-brand-primary" 
                    : "bg-gray-100 group-hover:bg-brand-primary/10 group-hover:text-brand-primary text-brand-text-muted"
                }`}>
                  {count}
                </span>
                
                {/* Tiny indicator line on active */}
                {isActive && (
                  <motion.div 
                    layoutId="activeIndicatorLine"
                    className="w-1.5 h-6 bg-brand-primary rounded-full absolute -left-1"
                    transition={{ type: "spring", stiffness: 300, damping: 25 }}
                  />
                )}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
