"use client";

import { motion } from "framer-motion";
import { buttonBounce } from "@/lib/animations";
import { useLanguage } from "@/contexts/LanguageContext";
import { TEL_LINK, WHATSAPP_LINK } from "@/lib/constants";

export default function Hero() {
  const { t } = useLanguage();
  const headlineWords = t.hero?.headlineWords ?? [];

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#F8FAFC] via-white to-[#E2E8F0]">

      <div className="relative mx-auto flex min-h-screen max-w-7xl flex-col items-center justify-center px-6 py-32 text-center lg:px-8">
        {/* Headline - word-by-word stagger */}
        <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl md:text-6xl lg:text-7xl">
          {headlineWords.map((word, i) => (
            <motion.span
              key={`${word}-${i}`}
              initial={{ opacity: 0, y: 50, filter: "blur(8px)" }}
              animate={{
                opacity: 1,
                y: 0,
                filter: "blur(0px)",
              }}
              transition={{
                duration: 0.6,
                delay: 0.1 + i * 0.08,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="inline-block"
              style={{ marginRight: i < headlineWords.length - 1 ? "0.25em" : 0 }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.6,
            delay: 0.6,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="mt-6 max-w-2xl text-lg text-slate-600 sm:text-xl md:text-2xl"
        >
          {"subtitleFull" in t.hero && (t.hero as { subtitleFull?: string }).subtitleFull ? (
            (t.hero as { subtitleFull: string }).subtitleFull
          ) : (
            <>
              {t.hero?.subtitle ?? ""}{" "}
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, duration: 0.4 }}
                className="font-semibold text-[#ee7162]"
              >
                {t.hero?.students ?? ""}
              </motion.span>{" "}
              {t.hero?.and ?? ""}{" "}
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1, duration: 0.4 }}
                className="font-semibold text-[#ee7162]"
              >
                {t.hero?.jobHolders ?? ""}
              </motion.span>
              . {t.hero?.tagline ?? ""}
            </>
          )}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.5,
            delay: 1.1,
            ease: [0.25, 0.46, 0.45, 0.94],
          }}
          className="mt-10 flex flex-col items-center gap-6 sm:flex-row sm:justify-center sm:flex-wrap"
        >
          <div className="flex flex-col items-center gap-3">
            <p className="text-sm font-medium text-slate-600">{t.hero?.ctaPrimary ?? ""}</p>
            <div className="flex flex-wrap justify-center gap-3">
              <motion.a
                href={TEL_LINK}
                variants={buttonBounce}
                initial="rest"
                whileHover="hover"
                whileTap="tap"
                className="rounded-full border-2 border-[#ee7162] bg-transparent px-6 py-3 text-base font-semibold text-[#ee7162] transition-colors hover:bg-[#ee7162]/10"
              >
                Call
              </motion.a>
              <motion.a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                variants={buttonBounce}
                initial="rest"
                whileHover="hover"
                whileTap="tap"
                className="rounded-full bg-[#ee7162] px-6 py-3 text-base font-semibold text-white shadow-lg transition-shadow hover:bg-[#d85a4a] hover:shadow-xl"
              >
                WhatsApp
              </motion.a>
            </div>
          </div>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: {
                staggerChildren: 0.12,
                delayChildren: 1.3,
              },
            },
          }}
          className="mt-16 flex flex-wrap justify-center gap-8 text-sm text-slate-500"
        >
          {(t.hero?.trustBadges ?? []).map((label) => (
            <motion.span
              key={label}
              variants={{
                hidden: { opacity: 0, y: 20, scale: 0.9 },
                visible: {
                  opacity: 1,
                  y: 0,
                  scale: 1,
                  transition: {
                    duration: 0.5,
                    ease: [0.25, 0.46, 0.45, 0.94],
                  },
                },
              }}
              whileHover={{ scale: 1.08, color: "#0F766E" }}
              className="flex cursor-default items-center gap-2 transition-colors"
            >
              <motion.span
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 20,
                  delay: 1.3 + (t.hero?.trustBadges ?? []).indexOf(label) * 0.12,
                }}
                className="inline-block"
              >
                <svg className="h-5 w-5 text-[#60a774]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </motion.span>
              {label}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
