import Image from "next/image";
import React from "react";

const Hero = () => {
  return (
    <section className="relative w-full h-auto flex items-center justify-center bg-[#070708] overflow-hidden">
      {/* Rozproszone, bardzo jasne biało-miętowe światło za produktem */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[750px] rounded-full bg-clinicalMint/[0.03] blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-8 w-full h-auto md:h-screen flex flex-col justify-between py-24 relative z-10">
        {/* Top meta info */}
        <div className="hidden lg:block flex justify-between items-start text-zinc-500 text-[10px] tracking-[0.25em] uppercase font-light mt-10">
          <span>[ Concept 01 — Poznań ]</span>
          <span className="text-right">Aesthetics / High-End Vaping</span>
        </div>

        {/* Central Layout (Surowy podział 50/50) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center my-auto">
          {/* Lewa kolumna: Tekst z ostrym, luksusowym kontrastem */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <span className="text-[10px] font-bold tracking-[0.3em] text-zinc-500 uppercase">
              SMOKEY VAPESHOP — POZNAŃ & OKOLICE
            </span>

            <h1 className="text-5xl md:text-7xl font-light tracking-tight text-white leading-[1] uppercase">
              PRECYZYJNY
              <br />
              <span className="font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-500">
                WYBÓR.
              </span>
            </h1>

            <p className="text-brandGray text-sm md:text-base font-light max-w-md leading-relaxed">
              Najbardziej sterylny koncept vape shopów w aglomeracji
              poznańskiej. Oryginalny sprzęt, certyfikowane liquidy i
              profesjonalne doradztwo — bez zbędnego szumu.
            </p>
            <div className="pt-4 flex flex-col sm:flex-row gap-4">
              <a
                href="#lokalizacje"
                className="px-8 py-4 bg-white text-black hover:bg-zinc-200 text-[10px] font-bold tracking-[0.2em] rounded-full uppercase transition-all duration-300 text-center"
              >
                Lokalizacje
              </a>
              <a
                href="https://t.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-4 border border-white/10 hover:border-white text-white text-[10px] font-bold tracking-[0.2em] rounded-full uppercase transition-all duration-300 text-center"
              >
                Telegram Community
              </a>
            </div>
          </div>

          {/* Prawa kolumna: Perfekcyjne studio fotograficzne (Monolityczny produkt) */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-72 md:w-80 bg-brandCard border border-white/[0.03] rounded-[32px] p-1 flex flex-col justify-between overflow-hidden group shadow-[0_30px_100px_rgba(0,0,0,0.85)]">
              {/* Ostre, linearne światło studyjne padające z góry */}
              <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/[0.04] to-transparent"></div>

              {/* Karta produktu - Header */}
              <div className="p-6 flex justify-between items-center z-10">
                <span className="text-[9px] tracking-[0.25em] text-zinc-500 font-mono">
                  SERIES_01
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-clinicalMint shadow-[0_0_8px_#E2F9F5]"></span>
              </div>

              {/* Bryła urządzenia */}
              <div className="my-auto flex justify-center relative">
                {/* Matowy cień pod spodem */}
                <div className="absolute -bottom-4 w-32 h-2 bg-black blur-md opacity-80"></div>

                {/* Głęboki, matowo-czarny monolit */}
                <Image
                  src={"/elfbar.jpg"}
                  alt="vape"
                  width={400}
                  height={100}
                  className="rounded-2xl"
                  loading="eager"
                />
              </div>

              {/* Karta produktu - Footer */}
              <div className="p-6 border-t border-white/[0.02] flex justify-between items-center z-10">
                <span className="text-[10px] text-zinc-400 font-light tracking-wide">
                  ElfBar 04
                </span>
                <span className="text-xs font-semibold text-white tracking-wider">
                  239 PLN
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA & Sklepy */}
        <div className="flex flex-col sm:flex-row justify-between items-center md:items-start sm:items-center gap-6 border-t border-white/[0.04] pt-8">
          <div className="md:flex grid grid-cols-2 grid-rows-2 items-center gap-8 md:text-[10px] text-[15px] tracking-[0.25em] text-zinc-500 font-light uppercase">
            <span>Plewiska</span>
            <span>Dopiewo</span>
            <span>Stęszew</span>
            <span>Dąbrówka</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
