"use client";

import { motion } from "framer-motion";
import { sectionReveal, buttonBounce } from "@/lib/animations";
import { useLanguage } from "@/contexts/LanguageContext";
import { TEL_LINK } from "@/lib/constants";

export default function Pricing() {
  const { t, lang } = useLanguage();

  return (
    <section id="pricing" className="relative bg-[#F8FAFC] py-24">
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
            {t.pricing?.title ?? ""}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            {t.pricing?.subtitle ?? ""}
          </p>
        </motion.div>

        <motion.div
          key={`${lang}-pricing`}
          variants={sectionReveal}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mx-auto mt-16 max-w-2xl"
        >
          <div className="overflow-hidden rounded-3xl border border-slate-100 bg-white p-8 shadow-xl sm:p-12">
            <div className="text-center">
              <p className="text-sm font-medium uppercase tracking-wider text-[#ee7162]">
                {t.pricing?.startingFrom ?? ""}
              </p>
              <p className="mt-2 text-4xl font-bold text-slate-900 sm:text-5xl">
                {t.pricing?.flexibleRates ?? ""}
              </p>
              <p className="mt-4 text-slate-600">
                {t.pricing?.description ?? ""}
              </p>
              <ul className="mt-8 space-y-3 text-left sm:mx-auto sm:max-w-md">
                {(t.pricing?.items ?? []).map((item) => (
                  <li key={item} className="flex items-center gap-2 text-slate-600">
                    <svg
                      className="h-5 w-5 text-[#14B8A6]"
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
              <motion.a
                href={TEL_LINK}
                variants={buttonBounce}
                initial="rest"
                whileHover="hover"
                whileTap="tap"
                className="mt-10 inline-block rounded-full bg-[#ee7162] px-8 py-4 text-lg font-semibold text-white shadow-lg transition-shadow hover:bg-[#d85a4a] hover:shadow-xl"
              >
                {t.pricing?.cta ?? ""}
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
