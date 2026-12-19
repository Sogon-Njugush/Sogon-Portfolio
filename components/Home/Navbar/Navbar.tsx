"use client";
import { navLinks } from "@/constant/constant";
import ThemeToggle from "@/components/Theme/ThemeToggle";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { HiBars3BottomRight } from "react-icons/hi2";
import { FaCode } from "react-icons/fa";

type Props = {
  openNav: () => void;
};

const Navbar = ({ openNav }: Props) => {
  const [navBg, setNavBg] = useState(false);

  useEffect(() => {
    const handler = () => setNavBg(window.scrollY >= 40);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 h-20 transition-all duration-300 ${
        navBg
          ? "bg-white/85 dark:bg-[#050a14]/85 backdrop-blur-md border-b border-slate-200/80 dark:border-slate-800/80 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-full flex items-center justify-between">
        <Link href="#home" className="flex items-center gap-2.5 group">
          <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-orange-500 to-red-600 flex items-center justify-center text-white shadow-md shadow-orange-500/20">
            <FaCode className="w-4 h-4" />
          </span>
          <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white uppercase">
            Joseph<span className="text-orange-600">.</span>
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link key={link.id} href={link.url} className="nav__link">
              {link.title}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link
            href="#contact"
            className="hidden sm:inline-flex btn-primary px-5 py-2.5 text-sm"
          >
            Hire Me
          </Link>
          <button
            type="button"
            onClick={openNav}
            aria-label="Open menu"
            className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-white"
          >
            <HiBars3BottomRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
