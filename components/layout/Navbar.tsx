"use client";

import { useState, useEffect, useRef } from "react";
import NextImage from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { TEL_LINK, WHATSAPP_LINK } from "@/lib/constants";

export default function Navbar() {
  const { lang, switchLanguage, t } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [bookDropdownOpen, setBookDropdownOpen] = useState(false);
  const bookDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (bookDropdownRef.current && !bookDropdownRef.current.contains(e.target as Node)) {
        setBookDropdownOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const handleMobileNavClick = (href: string) => {
    setMobileOpen(false);
    if (href.startsWith("#") && href.length > 1) {
      const id = href.slice(1);
      setTimeout(() => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: "smooth", block: "start" });
        window.history.pushState(null, "", href);
      }, 300);
    }
  };

  const navLinks = [
    { href: "#about", label: t.nav.about },
    { href: "#rooms", label: t.nav.rooms },
    { href: "#amenities", label: t.nav.amenities },
    { href: "#how-it-works", label: t.nav.howItWorks },
    { href: "#pricing", label: t.nav.pricing },
    { href: "#testimonials", label: t.nav.testimonials },
    { href: "#contact", label: t.nav.contact },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-white/95 shadow-md backdrop-blur-sm" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#" className="relative flex items-center">
          <NextImage
            src="/images/LOGO.png"
            alt="Better Stay"
            width={320}
            height={96}
            className="h-7 w-auto object-contain sm:h-8 md:h-9"
            priority
          />
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex md:items-center md:gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-[#ee7162]"
            >
              {link.label}
            </a>
          ))}
          <motion.button
            onClick={() => switchLanguage(lang === "en" ? "bn" : "en")}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600 transition-colors hover:border-[#0F766E] hover:text-[#ee7162]"
            aria-label="Switch language"
          >
            {lang === "en" ? t.langSwitch.bn : t.langSwitch.en}
          </motion.button>
          <div className="relative" ref={bookDropdownRef}>
            <motion.button
              onClick={() => setBookDropdownOpen(!bookDropdownOpen)}
              variants={{ rest: { scale: 1 }, hover: { scale: 1.02 }, tap: { scale: 0.98 } }}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              transition={{ type: "spring", stiffness: 400, damping: 17 }}
              className="flex items-center gap-1.5 rounded-full bg-[#ee7162] px-6 py-2.5 text-sm font-medium text-white shadow-md transition-shadow hover:bg-[#d85a4a] hover:shadow-lg"
              aria-expanded={bookDropdownOpen}
              aria-haspopup="true"
            >
              {t.nav.bookRoom}
              <svg className={`h-4 w-4 transition-transform ${bookDropdownOpen ? "rotate-180" : ""}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </motion.button>
            <AnimatePresence>
              {bookDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-full z-50 mt-2 min-w-[160px] rounded-xl border border-slate-200 bg-white py-1.5 shadow-lg"
                >
                  <a
                    href={TEL_LINK}
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 transition-colors hover:bg-slate-50"
                    onClick={() => setBookDropdownOpen(false)}
                  >
                    <span className="text-slate-400">📞</span> Call
                  </a>
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 px-4 py-2.5 text-sm text-slate-700 transition-colors hover:bg-slate-50"
                    onClick={() => setBookDropdownOpen(false)}
                  >
                    <span className="text-slate-400">💬</span> WhatsApp
                  </a>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 md:hidden">
          <motion.button
            onClick={() => switchLanguage(lang === "en" ? "bn" : "en")}
            className="rounded-lg border border-slate-200 px-3 py-1.5 text-sm font-medium text-slate-600"
            aria-label="Switch language"
          >
            {lang === "en" ? t.langSwitch.bn : t.langSwitch.en}
          </motion.button>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <span
              className={`block h-0.5 w-6 bg-[#0F766E] transition-all ${
                mobileOpen ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-[#0F766E] transition-all ${
                mobileOpen ? "opacity-0" : ""
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-[#0F766E] transition-all ${
                mobileOpen ? "-translate-y-2 -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden md:hidden bg-white shadow-lg"
          >
            <div className="flex flex-col gap-1 px-6 pb-6 pt-2">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleMobileNavClick(link.href);
                  }}
                  className="py-3 text-slate-900 font-medium hover:text-[#ee7162]"
                >
                  {link.label}
                </motion.a>
              ))}
              <p className="mt-3 mb-1 px-0 text-xs font-medium text-slate-600">{t.nav.bookRoom}</p>
              <motion.a
                href={TEL_LINK}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                onClick={() => setMobileOpen(false)}
                className="rounded-full border border-[#ee7162] py-3 text-center text-sm font-medium text-[#ee7162]"
              >
                Call
              </motion.a>
              <motion.a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: (navLinks.length + 1) * 0.05 }}
                onClick={() => setMobileOpen(false)}
                className="mt-2 rounded-full bg-[#ee7162] py-3 text-center text-sm font-medium text-white"
              >
                WhatsApp
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
