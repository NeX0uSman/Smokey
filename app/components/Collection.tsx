"use client";
import { motion, type Variants } from "framer-motion";
import { Droplet, Shield, Sliders, Zap } from "lucide-react";
import Image from "next/image";
import React from "react";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

const categories = [
  {
    code: "C_01",
    icon: Shield,
    image: "/safe-collection/pod-systemy.svg",
    alt: "pod_systemy",
    objectPosition: "object-top",
    title: "Pod Systemy",
    desc: "Dobór sprzętu dopasowany do Twoich potrzeb.",
  },
  {
    code: "C_02",
    icon: Zap,
    image: "/safe-collection/jednorazowka.svg",
    alt: "jednorazowka",
    title: "Jednorazówki",
    desc: "Niezrównany komfort i mobilność bez kompromisów.",
  },
  {
    code: "C_03",
    icon: Droplet,
    image: "/safe-collection/liquidy.svg",
    alt: "liquidy",
    title: "Liquidy & Premixy",
    desc: "Szeroki wybór dostępny na miejscu w salonie.",
  },
  {
    code: "C_04",
    icon: Sliders,
    image: "/safe-collection/akcesoria.svg",
    alt: "akcesoria",
    title: "Akcesoria",
    desc: "Niezbędne komponenty dla nieprzerwanej, bezbłędnej eksploatacji.",
  },
];

const Collection = () => {
  return (
    <section id="kolekcja" className="py-32 bg-[#0A0A0C]">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-collg:flex-row justify-between items-start lg:items-end mb-24 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-[10px] font-bold tracking-[0.3em] text-clinicalMint uppercase">
              [ 01_CATEGORIES ]
            </span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight uppercase mt-4">
              CO OFERUJEMY
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-brandGray max-w-sm text-sm leading-relaxed font-normal"
          >
            Salony zaprojektowane z myślą o komforcie i profesjonalnej obsłudze.
          </motion.p>
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {categories.map(
            ({ code, icon: Icon, image, alt, title, desc, objectPosition }) => (
              <motion.div
                key={code}
                variants={item}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="gap-4 group bg-brandCard rounded-[24px] p-8 border border-white/[0.02] hover:border-white/10 transition-colors duration-500 flex flex-col justify-between h-[450px]"
              >
                <div className="flex justify-between items-start">
                  <span className="text-[11px] font-mono text-zinc-600 font-bold">
                    {code}
                  </span>
                  <Icon className="w-4 h-4 text-zinc-600" />
                </div>

                <div className="relative w-full aspect-[4/3] rounded-2xl overflow-hidden">
                  <motion.div
                    whileHover={{ scale: 1.06 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="relative w-full h-full"
                  >
                    <Image
                      src={image}
                      alt={alt}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className={`object-cover ${objectPosition ?? "object-center"}`}
                    />
                  </motion.div>
                </div>
                <div>
                  <h3 className="text-sm font-semibold tracking-[0.1em] uppercase">
                    {title}
                  </h3>
                  <p className="text-[12px] text-zinc-500 font-normal mt-1.5">
                    {desc}
                  </p>
                </div>
              </motion.div>
            ),
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default Collection;
