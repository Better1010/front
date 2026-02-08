"use client";

import NextImage from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  const links = [
    { href: "#about", label: t.footer.aboutUs },
    { href: "#rooms", label: t.nav.rooms },
    { href: "#pricing", label: t.nav.pricing },
    { href: "#contact", label: t.nav.contact },
    { href: "#", label: t.footer.faqs },
  ];

  return (
    <footer className="bg-[#ee7162] text-white">
      <div className="mx-auto max-w-7xl px-6 py-8 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4"
          >
            <a href="#" className="inline-flex w-fit rounded-xl bg-white p-2 shadow-lg">
              <NextImage
                src="/images/LOGO.png"
                alt="Better Stay"
                width={410}
                height={120}
                className="h-8 w-auto object-contain sm:h-9"
              />
            </a>
            <p className="max-w-xs text-sm leading-snug text-white/90 sm:max-w-[220px]">
              {t.footer?.brandDesc ?? ""}
            </p>
          </motion.div>

          {/* Links – single row */}
          <motion.nav
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm sm:gap-x-3"
            aria-label="Footer"
          >
            {links.map((link, i) => (
              <span key={link.href} className="inline-flex items-center gap-x-2 sm:gap-x-3">
                {i > 0 && <span className="text-white/50">·</span>}
                <a
                  href={link.href}
                  className="text-white/90 transition-colors hover:text-white"
                >
                  {link.label}
                </a>
              </span>
            ))}
          </motion.nav>
        </div>

        {/* Copyright – tight spacing */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-4 border-t border-white/20 pt-3 text-center text-xs text-white/80"
        >
          © {new Date().getFullYear()} Better Stay. {t.footer?.copyright ?? ""}
        </motion.p>
      </div>
    </footer>
  );
}
