import React from "react";
import { FaLinkedin, FaInstagram, FaXTwitter } from "react-icons/fa6";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full bg-[#111111] border-t border-white/[0.06] pt-16 pb-8 px-4 sm:px-6 lg:px-8 text-gray-400 select-none">
      <div className="max-w-7xl mx-auto">
        {/* Main Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12">
          
          {/* Column 1: Logo & Brand Tagline & Email Box */}
          <div className="lg:col-span-5 flex flex-col items-start gap-6">
            <div className="flex items-center gap-3.5">
              <img
                src="/logo.png"
                alt="MarTechAdda Logo"
                className="w-20 h-20 object-contain"
              />
              <div className="flex flex-col text-left">
                <span className="font-bold text-lg text-white leading-tight">
                  Neutral Marketing Discovery
                </span>
                <span className="font-bold text-lg text-white leading-tight">
                  & Safe Engagement.
                </span>
              </div>
            </div>
            
            {/* Email Container Box */}
            <div className="border border-white/10 rounded-[10px] px-5 py-3 bg-white/[0.02] hover:border-white/20 transition-all duration-300">
              <span className="text-sm font-medium text-gray-300 tracking-wide select-text">
                business@martechadda.com
              </span>
            </div>
          </div>

          {/* Column 2: Home Links */}
          <div className="lg:col-span-2 flex flex-col items-start">
            <h4 className="text-white font-medium text-[20px] mb-5">
              Home
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href="#about"
                className="hover:text-brand-primary transition-all duration-200 text-[#FFFFFFE6] text-[18px] font-normal text-left"
                onClick={(e) => { e.preventDefault(); alert("Navigating to About..."); }}
              >
                About
              </a>
              <a
                href="#services"
                className="hover:text-brand-primary transition-all duration-200 text-[#FFFFFFE6] text-[18px] font-normal text-left"
                onClick={(e) => { e.preventDefault(); alert("Navigating to Services..."); }}
              >
                Services
              </a>
              <a
                href="#comparison"
                className="hover:text-brand-primary transition-all duration-200 text-[#FFFFFFE6] text-[18px] font-normal text-left"
                onClick={(e) => { e.preventDefault(); alert("Navigating to Comparison..."); }}
              >
                Comparison
              </a>
              <a
                href="#testimonials"
                className="hover:text-brand-primary transition-all duration-200 text-[#FFFFFFE6] text-[18px] font-normal text-left"
                onClick={(e) => { e.preventDefault(); alert("Navigating to Testimonials..."); }}
              >
                Testimonials
              </a>
              <a
                href="#faq"
                className="hover:text-brand-primary transition-all duration-200 text-[#FFFFFFE6] text-[18px] font-normal text-left"
                onClick={(e) => { e.preventDefault(); alert("Navigating to FAQs..."); }}
              >
                FAQ's
              </a>
            </div>
          </div>

          {/* Column 3: Pages Links */}
          <div className="lg:col-span-2 flex flex-col items-start">
            <h4 className="text-white font-medium text-[20px] mb-5">
              Pages
            </h4>
            <div className="flex flex-col gap-3">
              <a
                href="/"
                className="hover:text-brand-primary transition-all duration-200 text-[#FFFFFFE6] text-[18px] font-normal text-left"
              >
                Home
              </a>
              <a
                href="#how-it-works"
                className="hover:text-brand-primary transition-all duration-200 text-[#FFFFFFE6] text-[18px] font-normal text-left"
                onClick={(e) => { e.preventDefault(); alert("Navigating to How It Works..."); }}
              >
                How It Works
              </a>
            </div>
          </div>

          {/* Column 4: Social */}
          <div className="lg:col-span-3 flex flex-col items-start">
            <h4 className="text-white font-medium text-[20px] mb-5">
              Social
            </h4>
            <div className="flex flex-col gap-5 mt-1 items-start">
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FFFFFFE6] hover:text-brand-primary transition-colors duration-200 flex items-center justify-center"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="w-[22px] h-[22px]" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FFFFFFE6] hover:text-brand-primary transition-colors duration-200 flex items-center justify-center"
                aria-label="Instagram"
              >
                <FaInstagram className="w-[22px] h-[22px]" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FFFFFFE6] hover:text-brand-primary transition-colors duration-200 flex items-center justify-center"
                aria-label="Twitter/X"
              >
                <FaXTwitter className="w-[22px] h-[22px]" />
              </a>
            </div>
          </div>

        </div>

        {/* Divider Line */}
        <div className="border-t border-white/[0.08] w-full" />

        {/* Bottom Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/60 font-normal">
          <span>&copy; {currentYear} MarTechAdda. All rights reserved.</span>
          <a
            href="#privacy"
            className="hover:text-white transition-colors duration-200 text-white/60"
            onClick={(e) => { e.preventDefault(); alert("Redirecting to Privacy Policy..."); }}
          >
            Privacy Policy
          </a>
        </div>

      </div>
    </footer>
  );
}
