"use client";
import React, { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => setIsVisible(window.scrollY > 300);
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  if (!isVisible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Scroll to top"
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-lg hover:bg-orange-600 dark:hover:bg-orange-500 dark:hover:text-white flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
    >
      <FaArrowUp className="w-4 h-4" />
    </button>
  );
};

export default ScrollToTop;
