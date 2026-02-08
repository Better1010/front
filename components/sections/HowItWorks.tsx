"use client";

import { motion } from "framer-motion";
import { sectionReveal, staggerContainer, staggerItem } from "@/lib/animations";
import { useLanguage } from "@/contexts/LanguageContext";

export default function HowItWorks() {
  const { t, lang } = useLanguage();

  return (
    <section id="how-it-works" className="relative bg-white py-24">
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
            {t.howItWorks?.title ?? ""}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            {t.howItWorks?.subtitle ?? ""}
          </p>
        </motion.div>

        <motion.div
          key={`${lang}-steps`}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mx-auto mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {(t.howItWorks?.steps ?? []).map((step, i) => (
            <motion.div
              key={step.title}
              variants={staggerItem}
              className="relative flex flex-col items-center rounded-2xl border border-slate-100 bg-[#F8FAFC] p-6 text-center"
            >
              <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#ee7162] text-xl font-bold text-white shadow-lg">
                {i + 1}
              </div>
              <h3 className="mt-4 text-xl font-semibold text-slate-900">
                {step?.title ?? ""}
              </h3>
              <p className="mt-2 text-slate-600">{step?.desc ?? ""}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
