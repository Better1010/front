"use client";

import { motion } from "framer-motion";
import { sectionReveal, staggerContainer, staggerItem } from "@/lib/animations";
import { useLanguage } from "@/contexts/LanguageContext";

export default function RoomTypes() {
  const { t, lang } = useLanguage();

  return (
    <section id="rooms" className="relative bg-[#F8FAFC] py-24">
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
            {t.rooms?.title ?? ""}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-slate-600">
            {t.rooms?.subtitle ?? ""}
          </p>
        </motion.div>

        <motion.div
          key={`${lang}-rooms`}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="mx-auto mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5"
        >
          {(t.rooms?.rooms ?? []).map((room, index) => (
            <motion.div
              key={room.beds}
              variants={staggerItem}
              whileHover={{ scale: 1.03, boxShadow: "0 25px 50px -12px rgb(0 0 0 / 0.15)" }}
              className="group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition-all"
            >
              <div className="absolute right-4 top-4">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    index === 0
                      ? "bg-[#ee7162]/10 text-[#ee7162]"
                      : "bg-slate-100 text-slate-600"
                  }`}
                >
                  {index === 0 ? (t.rooms?.types?.private ?? "Private") : (t.rooms?.types?.shared ?? "Shared")}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <svg
                  className="h-8 w-8 text-[#0F766E]"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 5v14a2 2 0 002 2h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2zm0 2h18v12H3V7zm2 2v2h2V9H5zm4 0v2h2V9H9zm4 0v2h2V9h-2zm4 0v2h2V9h-2z" />
                </svg>
                <span className="text-2xl font-bold text-slate-900">
                  {room.beds} {room.beds > 1 ? (t.rooms?.beds ?? "") : (t.rooms?.bed ?? "")}
                </span>
              </div>
              <p className="mt-2 flex items-center gap-2 text-sm text-slate-600">
                <svg className="h-4 w-4 text-[#60a774]" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
                {t.rooms?.tableIncluded ?? "Table included"}
              </p>
              <p className="mt-3 text-sm text-slate-500">{room?.desc ?? ""}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
