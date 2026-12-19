"use client";
import { navLinks } from "@/constant/constant";
import Link from "next/link";
import React from "react";
import { CgClose } from "react-icons/cg";

type Props = {
  showNav: boolean;
  closeNav: () => void;
};

const MobileNav = ({ showNav, closeNav }: Props) => {
  return (
    <div className={`${showNav ? "pointer-events-auto" : "pointer-events-none"}`}>
      <div
        onClick={closeNav}
        className={`fixed inset-0 z-[1000] bg-slate-950/60 backdrop-blur-sm transition-opacity duration-300 ${
          showNav ? "opacity-100" : "opacity-0"
        }`}
      />
      <div
        className={`fixed top-0 right-0 h-full w-[80%] max-w-xs z-[10000] bg-white dark:bg-[#0b1221] border-l border-slate-200 dark:border-slate-800 p-8 flex flex-col justify-between transition-transform duration-300 ${
          showNav ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div>
          <div className="flex items-center justify-between mb-10">
            <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white uppercase">
              Joseph<span className="text-orange-600">.</span>
            </span>
            <button
              type="button"
              onClick={closeNav}
              aria-label="Close menu"
              className="w-9 h-9 rounded-full border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-200"
            >
              <CgClose className="w-5 h-5" />
            </button>
          </div>
          <nav className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.url}
                onClick={closeNav}
                className="text-lg font-semibold text-slate-800 dark:text-slate-200 hover:text-orange-600 dark:hover:text-orange-400 border-b border-slate-100 dark:border-slate-800/80 pb-3 transition-colors"
              >
                {link.title}
              </Link>
            ))}
          </nav>
        </div>
        <Link
          href="#contact"
          onClick={closeNav}
          className="btn-primary w-full py-3 rounded-xl text-sm"
        >
          Hire Me
        </Link>
      </div>
    </div>
  );
};

export default MobileNav;
