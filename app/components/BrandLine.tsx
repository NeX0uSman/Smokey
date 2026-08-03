"use client";
import Image from "next/image";
import { motion } from "framer-motion";

const brands = [
  { src: "/oxva.png", alt: "oxva_brand" },
  { src: "/geekvape.jpg", alt: "geekvape_brand" },
  { src: "/lostnary.jpg", alt: "lostmary_brand" },
  { src: "/voopoologo.jpg", alt: "voopoo_brand" },
  { src: "/vaporessologo.jpg", alt: "vaporesso_brand" },
];

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const BrandLine = () => {
  return (
    <section className="py-16 bg-brandBg border-y border-white/[0.02] overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row md:items-center justify-between gap-12 text-zinc-600">
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-xs font-semibold tracking-[0.3em] text-white uppercase"
        >
          [ AUTORYZOWANY DYSTRYBUTOR ]
        </motion.span>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="flex flex-wrap flex-row justify-center items-center gap-x-16 gap-y-6 text-sm font-light tracking-[0.2em] uppercase"
        >
          <p>Współpracujemy wyłącznie z licencjonowanymi producentami.</p>
        </motion.div>
      </div>
    </section>
  );
};

export default BrandLine;
