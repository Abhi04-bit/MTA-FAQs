import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, ThumbsUp, ThumbsDown, Link, Share2, Check } from "lucide-react";

// Helper to highlight matching text query
export function HighlightText({ text, highlight }) {
  if (!highlight || !highlight.trim()) {
    return <span>{text}</span>;
  }
  const regex = new RegExp(`(${highlight.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&')})`, 'gi');
  const parts = text.split(regex);
  return (
    <span>
      {parts.map((part, i) => 
        regex.test(part) ? (
          <mark key={i} className="bg-brand-primary/15 text-brand-primary font-semibold px-0.5 rounded transition-all duration-300">
            {part}
          </mark>
        ) : (
          part
        )
      )}
    </span>
  );
}

export default function FAQCard({ faq, isOpen, onToggle, searchQuery }) {
  // Local states for ratings feedback
  const [likes, setLikes] = useState(faq.likes);
  const [dislikes, setDislikes] = useState(faq.dislikes);
  const [userVote, setUserVote] = useState(null); // 'like', 'dislike', or null
  
  // Link copied notification state
  const [copied, setCopied] = useState(false);
  const [shared, setShared] = useState(false);

  const handleVote = (e, type) => {
    e.stopPropagation(); // Prevent accordion toggling
    if (userVote === type) {
      // Undo vote
      if (type === "like") setLikes(prev => prev - 1);
      else setDislikes(prev => prev - 1);
      setUserVote(null);
    } else {
      // Switch or add vote
      if (userVote === "like") setLikes(prev => prev - 1);
      if (userVote === "dislike") setDislikes(prev => prev - 1);

      if (type === "like") setLikes(prev => prev + 1);
      else setDislikes(prev => prev + 1);

      setUserVote(type);
    }
  };

  const getFaqUrl = () => {
    const url = new URL(window.location.href);
    url.hash = `faq-${faq.id}`;
    return url.toString();
  };

  const fallbackCopyText = (text) => {
    const textArea = document.createElement("textarea");
    textArea.value = text;
    textArea.style.position = "fixed"; // avoid scrolling to bottom
    document.body.appendChild(textArea);
    textArea.focus();
    textArea.select();
    try {
      document.execCommand('copy');
    } catch (err) {
      console.error('Fallback copy failed', err);
    }
    document.body.removeChild(textArea);
  };

  const handleCopyLink = (e) => {
    e.stopPropagation(); // Prevent accordion toggling
    const link = getFaqUrl();
    
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(link)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        })
        .catch(() => {
          fallbackCopyText(link);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        });
    } else {
      fallbackCopyText(link);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShare = (e) => {
    e.stopPropagation(); // Prevent accordion toggling
    const link = getFaqUrl();
    const shareData = {
      title: faq.question,
      text: `Read this FAQ on MarTechAdda: "${faq.question}"`,
      url: link
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      navigator.share(shareData)
        .then(() => {
          setShared(true);
          setTimeout(() => setShared(false), 2000);
        })
        .catch(() => {
          // Fallback if native share fails or is cancelled
          handleCopyLink(e);
        });
    } else {
      // Fallback: copy link and show toast
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(link)
          .then(() => {
            setShared(true);
            setTimeout(() => setShared(false), 2000);
          })
          .catch(() => {
            fallbackCopyText(link);
            setShared(true);
            setTimeout(() => setShared(false), 2000);
          });
      } else {
        fallbackCopyText(link);
        setShared(true);
        setTimeout(() => setShared(false), 2000);
      }
    }
  };

  return (
    <div 
      id={`faq-${faq.id}`}
      className={`bg-white border rounded-2xl transition-all duration-300 ${
        isOpen 
          ? "border-brand-primary/45 shadow-premium ring-1 ring-brand-primary/10" 
          : "border-gray-200 hover:border-gray-300 hover:shadow-premium hover:-translate-y-0.5"
      } overflow-hidden mb-4`}
    >
      {/* Header / Question row */}
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-5 sm:p-6 text-left outline-none cursor-pointer select-none"
      >
        <span className={`font-semibold text-base sm:text-lg leading-snug transition-colors duration-300 ${
          isOpen ? "text-brand-primary" : "text-brand-text-header"
        }`}>
          <HighlightText text={faq.question} highlight={searchQuery} />
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3, ease: "easeInOut" }}
          className={`ml-4 p-1.5 rounded-lg transition-colors duration-300 shrink-0 ${
            isOpen ? "bg-brand-primary/10 text-brand-primary" : "bg-gray-50 text-brand-muted"
          }`}
        >
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </button>

      {/* Answer section (Animated collapse) */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.04, 0.62, 0.23, 0.98] }}
          >
            {/* Divider */}
            <div className="mx-6 border-t border-gray-100" />
            
            {/* Body wrapper */}
            <div className="p-6">
              <div className="text-brand-text-muted text-sm sm:text-base leading-relaxed max-w-3xl mb-6">
                <HighlightText text={faq.answer} highlight={searchQuery} />
              </div>

              {/* Toolbar: Helpful + Copy + Share */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-gray-50">
                {/* 1. Thumbs feedback */}
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-brand-text-muted tracking-wide">
                    Helpful?
                  </span>
                  
                  <div className="flex items-center gap-1.5">
                    {/* Thumbs up */}
                    <button
                      type="button"
                      onClick={(e) => handleVote(e, "like")}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                        userVote === "like"
                          ? "bg-brand-primary/10 border-brand-primary text-brand-primary shadow-sm"
                          : "bg-white border-gray-200 text-brand-text-muted hover:border-brand-primary hover:text-brand-primary"
                      }`}
                    >
                      <ThumbsUp className="w-3.5 h-3.5" />
                      <span>{likes}</span>
                    </button>

                    {/* Thumbs down */}
                    <button
                      type="button"
                      onClick={(e) => handleVote(e, "dislike")}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all cursor-pointer ${
                        userVote === "dislike"
                          ? "bg-red-50 border-red-200 text-red-600 shadow-sm"
                          : "bg-white border-gray-200 text-brand-text-muted hover:border-red-500 hover:text-red-500"
                      }`}
                    >
                      <ThumbsDown className="w-3.5 h-3.5" />
                      <span>{dislikes}</span>
                    </button>
                  </div>
                </div>

                {/* 2. Sharing actions */}
                <div className="flex items-center gap-2">
                  {/* Copy Link Button */}
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-gray-200 hover:border-brand-primary text-brand-text-muted hover:text-brand-primary transition-all bg-white cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-green-600" />
                        <span className="text-green-600">Copied!</span>
                      </>
                    ) : (
                      <>
                        <Link className="w-3.5 h-3.5" />
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>

                  {/* Share Button */}
                  <button
                    type="button"
                    onClick={handleShare}
                    className="relative flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border border-gray-200 hover:border-brand-primary text-brand-text-muted hover:text-brand-primary transition-all bg-white cursor-pointer"
                  >
                    {shared ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-green-600" />
                        <span className="text-green-600">Link Shared!</span>
                      </>
                    ) : (
                      <>
                        <Share2 className="w-3.5 h-3.5" />
                        <span>Share</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
