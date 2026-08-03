"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const },
  },
};

const Hero = () => {
  return (
    <section className="relative w-full h-auto flex items-center justify-center bg-[#070708] overflow-hidden">
      {/*Jasne biało-miętowe światło za produktem */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] rounded-full bg-clinicalMint/[0.03] blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-8 w-full h-auto md:h-screen flex flex-col justify-between py-24 relative z-10">
        {/* Top meta info */}
        <motion.div
          variants={item}
          initial="hidden"
          animate="show"
          className="hidden lg:block items-start text-zinc-500 text-[10px] tracking-[0.25em] uppercase font-medium mt-10"
        >
          <span>[ CONCEPT 01 — POZNAŃ & OKOLICE ] </span>
          <span className="text-right">POZNAŃ / 4 LOKALIZACJE</span>
        </motion.div>

        {/* Central Layout (50/50) */}
        <div className="grid max-sm:grid-cols-1 grid-cols-2 lg:grid-cols-12 gap-12 items-center my-auto">
          {/* Lewa kolumna */}
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            className="lg:col-span-6 space-y-8 text-left"
          >
            <motion.span
              variants={item}
              className="text-[10px] font-bold tracking-[0.3em] text-zinc-500 uppercase"
            >
              SMOKEY VAPESHOP — POZNAŃ & OKOLICE
            </motion.span>

            <motion.h1
              variants={item}
              className="text-5xl md:text-7xl font-light tracking-tight text-white leading-[1] uppercase"
            >
              PRECYZYJNY
              <br />
              <motion.span className="font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-500">
                WYBÓR.
              </motion.span>
            </motion.h1>

            <motion.p
              variants={item}
              className="text-brandGray text-sm md:text-base font-light max-w-md leading-relaxed"
            >
              Najbardziej sterylny koncept vape shopów w aglomeracji
              poznańskiej. Profesjonalne doradztwo i dyskretna obsługa — bez
              zbędnego szumu.
            </motion.p>
            <motion.div
              variants={container}
              className="pt-4 flex flex-col sm:flex-row gap-4"
            >
              <motion.a
                variants={item}
                href="#lokalizacje"
                className="px-8 py-4 bg-white text-black hover:bg-zinc-200 text-[10px] font-bold tracking-[0.2em] rounded-full uppercase transition-all duration-300 text-center"
              >
                Lokalizacje
              </motion.a>
              <motion.a
                variants={item}
                href="https://t.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-white/10 hover:border-white text-white text-[10px] font-bold tracking-[0.2em] rounded-full uppercase transition-all duration-300 text-center"
              >
                Telegram Community
              </motion.a>
            </motion.div>
          </motion.div>

          {/* Prawa kolumna */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: 0.3,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative w-72 md:w-80 group cursor-pointer"
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-clinicalMint/20 to-white/10 rounded-[34px] blur-xl opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200" />

              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.1,
                }}
                className="relative bg-[#0E0E11]/90 backdrop-blur-xl border border-white/10 rounded-[32px] p-6 flex flex-col justify-between overflow-hidden shadow-2xl"
              >
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase">
                    [ BRAND SHOWCASE ]
                  </span>
                  <span className="w-2 h-2 rounded-full bg-clinicalMint animate-pulse" />
                </div>

                <div className="my-8 relative flex justify-center items-center py-4">
                  <Image
                    src={"/gemini-svg (1).svg"}
                    alt="vape"
                    width={280}
                    height={280}
                    className="w-full h-auto object-contain transition-transform duration-700 group-hover:scale-110 bg-white rounded-2xl"
                  />
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs text-zinc-400">
                  <span>Oficjalny Asortyment</span>
                  <span className="font-mono text-white">2026</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Bottom CTA & Sklepy */}
        <div className="flex flex-col sm:flex-row justify-between items-center md:items-start sm:items-center gap-6 md:border-t border-white/[0.04] mt-8 pt-12">
          <motion.div
            variants={container}
            initial="hidden"
            animate="show"
            transition={{ delayChildren: 0.6 }}
            className="md:flex grid grid-cols-2 grid-rows-2 items-center gap-8 md:text-[10px] tracking-[0.25em] text-zinc-500 font-medium uppercase"
          >
            {["Plewiska", "Dopiewo", "Stęszew", "Dąbrówka"].map((city) => (
              <motion.span key={city} variants={item}>
                {city}
              </motion.span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
