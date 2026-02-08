"use client";

import { motion } from "framer-motion";
import { sectionReveal, slideInLeft, slideInRight } from "@/lib/animations";
import { useLanguage } from "@/contexts/LanguageContext";

export default function WhoItsFor() {
  const { t, lang } = useLanguage();
  const audiences = [
    { emoji: "🎓", ...(t.whoItsFor?.students ?? { title: "", benefits: [] }) },
    { emoji: "💼", ...(t.whoItsFor?.jobHolders ?? { title: "", benefits: [] }) },
  ];

  return (
    <section className="relative bg-[#F8FAFC] py-24">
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
            {t.whoItsFor?.title ?? ""}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            {t.whoItsFor?.subtitle ?? ""}
          </p>
        </motion.div>

        <div className="mx-auto mt-16 grid gap-8 md:grid-cols-2">
          {audiences.map((audience, i) => (
            <motion.div
              key={`${lang}-${audience.title}`}
              variants={i === 0 ? slideInLeft : slideInRight}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              whileHover={{ scale: 1.02, boxShadow: "0 25px 50px -12px rgb(0 0 0 / 0.1)" }}
              className="overflow-hidden rounded-2xl border border-slate-100 bg-white p-8 shadow-sm"
            >
              <div className="text-5xl">{audience.emoji}</div>
              <h3 className="mt-4 text-2xl font-bold text-slate-900">{audience.title}</h3>
              <ul className="mt-6 space-y-3">
                {(audience.benefits ?? []).map((benefit) => (
                  <li key={benefit} className="flex items-center gap-3 text-slate-600">
                    <svg
                      className="h-5 w-5 flex-shrink-0 text-[#60a774]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {benefit}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
