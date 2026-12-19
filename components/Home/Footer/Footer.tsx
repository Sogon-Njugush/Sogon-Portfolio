import Link from "next/link";
import React from "react";
import { FaCode, FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-slate-100 dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-14 transition-colors">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 pb-10 border-b border-slate-200 dark:border-slate-800">
          <div>
            <Link href="#home" className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white">
                <FaCode className="w-3.5 h-3.5" />
              </span>
              <span className="text-base font-extrabold uppercase tracking-tight text-slate-900 dark:text-white">
                Joseph<span className="text-orange-600">.</span>
              </span>
            </Link>
            <p className="mt-3 text-sm text-slate-600 dark:text-slate-400 max-w-xs leading-relaxed">
              Full stack web developer crafting fast, scalable, and user-centered digital products.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li><Link href="#about" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">About</Link></li>
              <li><Link href="#services" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">Services</Link></li>
              <li><Link href="#projects" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">Projects</Link></li>
              <li><Link href="#reviews" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">Reviews</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li><Link href="#skills" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">Tech Stack</Link></li>
              <li><Link href="#contact" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors">Contact</Link></li>
            </ul>
          </div>
        </div>
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            &copy; 2026 Joseph Njuguna. All rights reserved.
          </p>
          <div className="flex items-center gap-4 text-slate-500 dark:text-slate-400">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors"><FaTwitter className="w-4 h-4" /></a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors"><FaLinkedin className="w-4 h-4" /></a>
            <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-orange-600 dark:hover:text-orange-400 transition-colors"><FaGithub className="w-4 h-4" /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
