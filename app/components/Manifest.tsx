"use client";
import { motion, type Variants } from "framer-motion";
import React from "react";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.15, delayChildren: 0.1 },
  },
};

const columnsContainer: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const pillars = [
  {
    code: "01 / CERTYFIKACJA",
    title: "100% Autentyczność",
    desc: "Każdy produkt posiada kody weryfikacyjne i oryginalne plomby gwarancyjne producenta.",
  },
  {
    code: "02 / KONTROLA",
    title: "Laboratoryjna jakość",
    desc: "Wprowadzamy do sprzedaży wyłącznie płyny posiadające akredytowane atesty składu chemicznego.",
  },
  {
    code: "03 / WSPARCIE",
    title: "Pełna Gwarancja",
    desc: "Zapewniamy natychmiastowe wsparcie posprzedażowe oraz pełny serwis dla zakupionej u nas elektroniki.",
  },
];

const Manifest = () => {
  return (
    <section id="manifest" className="py-32 bg-brandBg relative overflow-hidden">
      <motion.div
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(226,249,245,0.015),transparent_50%)] pointer-events-none"
      />

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.4 }}
        className="max-w-4xl mx-auto px-8 text-center relative z-10"
      >
        <motion.span
          variants={fadeUp}
          className="text-[10px] font-bold tracking-[0.3em] text-clinicalMint uppercase"
        >
          [ 02_PHILOSOPHY ]
        </motion.span>

        <motion.h2
          variants={fadeUp}
          className="text-4xl md:text-6xl font-light tracking-tight uppercase mt-6 mb-8 leading-[1.1]"
        >
          Bezpieczeństwo.
          <br />
          <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-400 to-white/40">
            ZAUFANIE. POCHODZENIE.
          </span>
        </motion.h2>

        <motion.p
          variants={fadeUp}
          className="text-base md:text-lg text-brandGray font-light max-w-2xl mx-auto leading-relaxed mb-16"
        >
          Wykluczamy niezweryfikowane źródła. Jako{" "}
          <strong className="text-white font-medium">Smokey</strong>{" "}
          gwarantujemy, że każde pojedyncze urządzenie oraz płyn na naszych
          półkach pochodzą bezpośrednio od licencjonowanych i certyfikowanych
          producentów.
        </motion.p>

        <motion.div
          variants={columnsContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left border-t border-white/[0.03] pt-16"
        >
          {pillars.map((pillar) => (
            <motion.div key={pillar.code} variants={fadeUp} className="space-y-3">
              <span className="text-[11px] font-mono text-zinc-500">
                {pillar.code}
              </span>
              <h4 className="text-[17px] font-semibold uppercase">{pillar.title}</h4>
              <p className="text-[13px] text-zinc-500 font-normal leading-relaxed">
                {pillar.desc}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Manifest;