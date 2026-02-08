"use client";

import { motion } from "framer-motion";
import { sectionReveal, staggerContainer, staggerItem } from "@/lib/animations";
import { useLanguage } from "@/contexts/LanguageContext";

const gradients = [
  "from-[#ee7162] to-[#60a774]",
  "from-[#60a774] to-[#ee7162]",
  "from-slate-400 to-slate-600",
  "from-[#ee7162]/80 to-[#60a774]/80",
  "from-slate-500 to-slate-700",
  "from-[#60a774]/90 to-green-600",
];

export default function Gallery() {
  const { t, lang } = useLanguage();

  return (
    <section id="gallery" className="relative bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          key={lang}
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
            {t.gallery?.title ?? ""}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            {t.gallery?.subtitle ?? ""}
          </p>
        </motion.div>

        <motion.div
          key={`${lang}-gallery`}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mx-auto mt-16 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {(t.gallery?.items ?? []).map((label, i) => (
            <motion.div
              key={label}
              variants={staggerItem}
              whileHover={{ scale: 1.03, boxShadow: "0 25px 50px -12px rgb(0 0 0 / 0.2)" }}
              className="group relative overflow-hidden rounded-2xl bg-slate-200"
            >
              <div
                className={`aspect-[4/3] bg-gradient-to-br ${gradients[i]} flex items-center justify-center`}
              >
                <span className="text-lg font-medium text-white/90">
                  {label}
                </span>
              </div>
              <div className="absolute inset-0 bg-[#ee7162]/0 transition-colors group-hover:bg-[#ee7162]/10" />
            </motion.div>
          ))}
        </motion.div>

        <p className="mt-6 text-center text-sm text-slate-500">
          {t.gallery?.photoHint ?? ""}{" "}
          <code className="rounded bg-slate-100 px-2 py-0.5">{t.gallery?.photoHintCode ?? ""}</code>{" "}
          {t.gallery?.photoHintEnd ?? ""}
        </p>
      </div>
    </section>
  );
}
