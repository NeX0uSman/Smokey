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
          [ AUTORYZOWANE PRODUKTY ]
        </motion.span>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="flex flex-wrap flex-row justify-center items-center gap-x-16 gap-y-6 text-sm font-light tracking-[0.2em] uppercase"
        >
          {brands.map((brand) => (
            <motion.div
              key={brand.alt}
              variants={item}
              whileHover={{ scale: 1.08 }}
              transition={{ duration: 0.35 }}
              className="grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
            >
              <Image
                src={brand.src}
                alt={brand.alt}
                width={200}
                height={60}
                className="h-12 w-auto object-contain rounded-2xl"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default BrandLine;