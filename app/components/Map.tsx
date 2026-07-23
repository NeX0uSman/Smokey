"use client";
import { ChevronRight, MapPin, Navigation } from "lucide-react";
import React, { useState } from "react";
import { Salon } from "../types/Salon.interface";
import { salony } from "../const/Salon";
const Map = () => {
  // Stan dla sekcji salonów (zastępuje Alpine.js x-data)
  const [activeSalon, setActiveSalon] = useState<Salon | null>(null);
  return (
    <section id="lokalizacje" className="py-32 bg-[#0A0A0C]">
      <div className="max-w-7xl mx-auto px-8 mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-[10px] font-bold tracking-[0.3em] text-clinicalMint uppercase">
            [ 03_STORES ]
          </span>
          <h2 className="text-3xl md:text-5xl font-light tracking-tight uppercase mt-4">
            Aglomeracja Poznańska
          </h2>
        </div>
        <p className="text-brandGray text-xs md:text-sm font-light max-w-xs leading-relaxed">
          Cztery strategiczne lokalizacje. Bezkompromisowo sterylne wnętrza
          salonów.
        </p>
      </div>

      {/* Surowa, dwukolumnowa sekcja salonów */}
      <div className="max-w-7xl mx-auto px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Lewa kolumna: Lista kafelków */}
        <div className="lg:col-span-5 space-y-4">
          {salony.map((salon) => (
            <button
              key={salon.id}
              onClick={() => setActiveSalon(salon)}
              className={`w-full text-left p-6 rounded-2xl border transition-all duration-300 flex justify-between items-center group ${
                activeSalon?.id === salon.id
                  ? "border-white bg-[#101014]"
                  : "border-white/[0.03] bg-brandCard"
              }`}
            >
              <div>
                <span className="text-[10px] tracking-widest text-zinc-500 block uppercase font-mono">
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
            </button>
          ))}
        </div>

        {/* Prawa kolumna: Szczegóły / Stylizowany "Ekran Nawigacji" */}
        <div className="lg:col-span-7 bg-brandCard border border-white/[0.03] rounded-3xl p-10 flex flex-col justify-between h-[450px] relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent pointer-events-none"></div>

          {activeSalon === null ? (
            <div className="my-auto text-center space-y-4">
              <MapPin className="w-8 h-8 text-zinc-600 mx-auto" />
              <p className="text-xs text-zinc-500 tracking-wider uppercase">
                Wybierz lokalizację z listy po lewej, aby wyświetlić szczegóły
                dojazdu
              </p>
            </div>
          ) : (
            <div className="h-full flex flex-col justify-between animate-fadeIn">
              <div className="space-y-6">
                <span className="text-[10px] tracking-widest text-clinicalMint uppercase font-mono">
                  Szczegóły salonu
                </span>
                <h3 className="text-3xl font-bold tracking-tight uppercase">
                  {activeSalon.name}
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-white/[0.03]">
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase block">
                      Adres fizyczny
                    </span>
                    <span className="text-sm text-white mt-1.5 block">
                      {activeSalon.address}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase block">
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
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Map;
