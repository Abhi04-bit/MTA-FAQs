import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import SideBAr from "./components/Sidebar/SideBAr";
import FAQSection from "./components/FAQ/FAQSection";
import CTA from "./components/CTA/CTA";
import Footer from "./components/Footer/Footer";
import { faqCategories, faqData } from "./data/faqData";

export default function App() {
  const [activeCategory, setActiveCategory] = useState("general");
  const [searchQuery, setSearchQuery] = useState("");

  // Calculate dynamic question counts per category
  const categoryCounts = useMemo(() => {
    const counts = {};
    faqCategories.forEach((cat) => {
      counts[cat.id] = 0;
    });
    faqData.forEach((faq) => {
      if (counts[faq.category] !== undefined) {
        counts[faq.category]++;
      }
    });
    return counts;
  }, []);

  // Filter FAQs based on active category OR global search query
  const filteredFaqs = useMemo(() => {
    if (!searchQuery.trim()) {
      return faqData.filter((faq) => faq.category === activeCategory);
    }
    
    const query = searchQuery.toLowerCase().trim();
    return faqData.filter((faq) => {
      const categoryMeta = faqCategories.find((cat) => cat.id === faq.category);
      const categoryName = categoryMeta ? categoryMeta.name.toLowerCase() : "";
      
      return (
        faq.question.toLowerCase().includes(query) ||
        faq.answer.toLowerCase().includes(query) ||
        categoryName.includes(query) ||
        (faq.keywords && faq.keywords.some((kw) => kw.toLowerCase().includes(query)))
      );
    });
  }, [activeCategory, searchQuery]);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    setSearchQuery(""); // Clear search when selecting a category
  };

  const handleResetSearch = () => {
    setSearchQuery("");
    setActiveCategory("general");
  };

  // Find the active category name for display
  const activeCategoryName = useMemo(() => {
    const cat = faqCategories.find((c) => c.id === activeCategory);
    return cat ? cat.name : "General";
  }, [activeCategory]);

  return (
    <div className="min-h-screen bg-bg-light flex flex-col font-sans">
      {/* 1. TOP HEADER / NAVIGATION */}
      <Header />

      {/* 2. HERO SECTION (contains SearchBar) */}
      <Hero
        searchValue={searchQuery}
        onSearchChange={setSearchQuery}
        onSearchClear={() => setSearchQuery("")}
      />

      {/* 3. MAIN CONTENT CONTAINER (Two Column Layout) */}
      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 flex-grow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          
          {/* LEFT COLUMN: Sticky Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="lg:col-span-3 lg:sticky lg:top-24 h-fit"
          >
            <SideBAr
              categories={faqCategories}
              activeCategory={activeCategory}
              onCategoryChange={handleCategoryChange}
              counts={categoryCounts}
            />
          </motion.div>

          {/* RIGHT COLUMN: FAQ Accordions */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="lg:col-span-9"
          >
            <FAQSection
              faqs={filteredFaqs}
              searchQuery={searchQuery}
              categoryName={activeCategoryName}
              onResetSearch={handleResetSearch}
            />
          </motion.div>
          
        </div>
      </main>

      {/* 4. CTA SECTION */}
      <CTA />

      {/* 5. FOOTER */}
      <Footer />
    </div>
  );
}
