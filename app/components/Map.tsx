"use client";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ChevronRight, MapPin, Navigation } from "lucide-react";
import React, { useState } from "react";
import { Salon } from "../types/Salon.interface";
import { salony } from "../const/Salon";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, x: -20 },
  show: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

const Map = () => {
  const [activeSalon, setActiveSalon] = useState<Salon | null>(null);

  return (
    <section id="lokalizacje" className="py-32 bg-[#0A0A0C]">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-7xl mx-auto px-8 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
      >
        <div>
          <span className="text-[10px] font-bold tracking-[0.3em] text-clinicalMint uppercase">
            [ 03_STORES ]
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight uppercase mt-4">
            Aglomeracja Poznańska
          </h2>
        </div>
        <p className="text-brandGray text-xs md:text-sm font-normal max-w-xs leading-relaxed">
          Cztery strategiczne lokalizacje. Bezkompromisowo sterylne wnętrza
          salonów.
        </p>
      </motion.div>

      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Lewa kolumna: Lista kafelków */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="lg:col-span-5 space-y-4"
        >
          {salony.map((salon) => (
            <motion.button
              key={salon.id}
              variants={item}
              onClick={() => setActiveSalon(salon)}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              className={`w-full text-left p-6 rounded-2xl border transition-colors duration-300 flex justify-between items-center group ${
                activeSalon?.id === salon.id
                  ? "border-white bg-[#101014]"
                  : "border-white/[0.03] bg-brandCard"
              }`}
            >
              <div>
                <span className="text-[12px] tracking-widest text-zinc-500 block uppercase font-mono">
                  Lokalizacja
                </span>
                <h4 className="text-base font-semibold mt-1">{salon.name}</h4>
              </div>
              <ChevronRight
                className={`w-5 h-5 transition-all ${
                  activeSalon?.id === salon.id
                    ? "text-clinicalMint translate-x-1"
                    : "text-zinc-600"
                }`}
              />
            </motion.button>
          ))}
        </motion.div>

        {/* Prawa kolumna */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 bg-brandCard border border-white/[0.03] rounded-3xl p-10 flex flex-col justify-between h-[450px] relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent pointer-events-none" />

          <AnimatePresence mode="wait">
            {activeSalon === null ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="my-auto text-center space-y-4"
              >
                <MapPin className="w-8 h-8 text-zinc-600 mx-auto" />
                <p className="text-xs text-zinc-500 tracking-wider uppercase">
                  Wybierz lokalizację z listy po lewej, aby wyświetlić szczegóły
                  dojazdu
                </p>
              </motion.div>
            ) : (
              <motion.div
                key={activeSalon.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                className="h-full flex flex-col justify-between"
              >
                <div className="space-y-6">
                  <span className="text-[10px] tracking-widest text-clinicalMint uppercase font-mono">
                    Szczegóły salonu
                  </span>
                  <h3 className="text-3xl font-bold tracking-tight uppercase">
                    {activeSalon.name}
                  </h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-white/[0.03]">
                    <div>
                      <span className="text-[11px] text-zinc-500 uppercase block">
                        Adres fizyczny
                      </span>
                      <span className="text-sm text-white mt-1.5 block">
                        {activeSalon.address}
                      </span>
                    </div>
                    <div>
                      <span className="text-[11px] text-zinc-500 uppercase block">
                        Godziny otwarcia
                      </span>
                      <span className="text-sm text-white mt-1.5 block">
                        {activeSalon.hours}
                      </span>
                    </div>
                  </div>
                </div>

                <a
                  href={activeSalon.maps}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full md:w-auto md:inline-flex justify-center items-center gap-2 py-4 px-8 bg-white text-black text-[10px] font-bold tracking-widest rounded-xl uppercase transition-all duration-300 hover:bg-zinc-200"
                >
                  Nawiguj do salonu <Navigation className="w-3.5 h-3.5" />
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Map;
