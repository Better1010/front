"use client";

import { motion } from "framer-motion";
import { fadeUp, buttonBounce } from "@/lib/animations";
import { useLanguage } from "@/contexts/LanguageContext";
import { TEL_LINK, WHATSAPP_LINK } from "@/lib/constants";

export default function CTA() {
  const { t, lang } = useLanguage();

  return (
    <section id="contact" className="relative overflow-hidden bg-[#ee7162] pt-24 pb-8">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(96,167,116,0.2)_0%,_transparent_70%)]" />
      <div className="relative mx-auto max-w-4xl px-6 text-center lg:px-8">
        <motion.h2
          key={`${lang}-cta-title`}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl"
        >
          {t.cta?.title ?? ""}
        </motion.h2>
        <motion.p
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mx-auto mt-6 max-w-2xl text-lg text-[#E2E8F0]"
        >
          {t.cta?.subtitle ?? ""}
        </motion.p>
        <motion.div
          key={`${lang}-cta-buttons`}
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <p className="text-sm font-medium text-white/90">{t.cta?.bookRoom ?? ""}</p>
          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              href={TEL_LINK}
              variants={buttonBounce}
              initial="rest"
              whileHover="hover"
              whileTap="tap"
              className="rounded-full border-2 border-white px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-white/10"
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
              className="rounded-full bg-white px-8 py-4 text-lg font-semibold text-[#ee7162] shadow-lg transition-shadow hover:bg-[#F8FAFC] hover:shadow-xl"
            >
              WhatsApp
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
