import { BaseInfo } from "@/Data/data";
import Link from "next/link";
import React from "react";
import { FaArrowRight, FaDownload } from "react-icons/fa";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative pt-36 pb-20 md:pt-44 md:pb-28 bg-white dark:bg-[#050a14] overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[720px] h-[360px] rounded-full bg-orange-500/10 dark:bg-orange-500/15 blur-3xl" />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 text-center">
        <span
          data-aos="fade-down"
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400 border border-orange-200/80 dark:border-orange-500/20 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          Available for new projects
        </span>

        <h1
          data-aos="fade-up"
          data-aos-delay="100"
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.08] text-slate-900 dark:text-white"
        >
          I am {BaseInfo.name}
          <span className="block text-gradient mt-2">{BaseInfo.position}</span>
        </h1>

        <p
          data-aos="fade-up"
          data-aos-delay="200"
          className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-slate-600 dark:text-slate-400 leading-relaxed"
        >
          {BaseInfo.description}
        </p>

        <div
          data-aos="fade-up"
          data-aos-delay="300"
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="/cv/joseph_njuguna%20_resume.pdf"
            download="joseph_njuguna _resume.pdf"
            className="btn-primary px-8 py-3.5 text-sm sm:text-base w-full sm:w-auto"
          >
            <FaDownload className="w-4 h-4" />
            <span>Download Resume</span>
          </a>
          <Link
            href="#projects"
            className="btn-secondary px-8 py-3.5 text-sm sm:text-base w-full sm:w-auto"
          >
            <span>Explore Projects</span>
            <FaArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;
