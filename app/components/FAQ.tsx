'use client'
import { ArrowRight, Plus } from "lucide-react";
import React, { useState } from "react";
const FAQ = () => {
    const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const handleFaqToggle = (index: number) => {
    setActiveFaq(activeFaq === index ? null : index);
  };
  return (
    <section id="faq" className="py-32 bg-brandBg">
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Info o wsparciu */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[10px] font-bold tracking-[0.3em] text-clinicalMint uppercase">
              [ 04_SUPPORT ]
            </span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight uppercase mt-4">
              Pytania i Odpowiedzi
            </h2>
            <p className="text-brandGray font-light text-sm leading-relaxed">
              Chcemy, aby proces zakupu oraz użytkowania naszych urządzeń był w
              pełni przejrzysty.
            </p>
            <div className="p-6 rounded-2xl bg-brandCard border border-white/[0.03] inline-block w-full">
              <p className="text-xs text-zinc-500 leading-relaxed mb-4">
                Masz nietypowe pytanie? Skontaktuj się bezpośrednio z naszą
                społecznością.
              </p>
              <a
                href="https://t.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-bold tracking-[0.2em] uppercase text-white hover:text-clinicalMint inline-flex items-center gap-2 transition-colors"
              >
                Zapytaj na Telegramie <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Akordeon */}
          <div className="lg:col-span-7 space-y-2">
            {/* Item 1 */}
            <div className="border-b border-white/[0.03] pb-4">
              <button
                className="w-full flex justify-between items-center py-5 text-left font-semibold hover:text-clinicalMint transition-colors"
                onClick={() => handleFaqToggle(1)}
              >
                <span className="text-sm tracking-wide">
                  Czy sprzedaż jest prowadzona wyłącznie dla pełnoletnich?
                </span>
                <Plus
                  className={`w-5 h-5 text-zinc-500 transition-transform duration-300 ${activeFaq === 1 ? "rotate-45 text-clinicalMint" : ""}`}
                />
              </button>
              <div
                className="overflow-hidden transition-all duration-300"
                style={{ maxHeight: activeFaq === 1 ? "200px" : "0px" }}
              >
                <p className="text-xs md:text-sm text-brandGray font-light leading-relaxed pb-4 pt-1">
                  Tak. Przestrzegamy polskiego prawa bez wyjątków. Każdy klient
                  w salonach stacjonarnych Smokey musi okazać ważny dokument
                  tożsamości ze zdjęciem potwierdzający pełnoletność.
                </p>
              </div>
            </div>

            {/* Item 2 */}
            <div className="border-b border-white/[0.03] pb-4">
              <button
                className="w-full flex justify-between items-center py-5 text-left font-semibold hover:text-clinicalMint transition-colors"
                onClick={() => handleFaqToggle(2)}
              >
                <span className="text-sm tracking-wide">
                  W jaki sposób Smokey weryfikuje jakość płynów?
                </span>
                <Plus
                  className={`w-5 h-5 text-zinc-500 transition-transform duration-300 ${activeFaq === 2 ? "rotate-45 text-clinicalMint" : ""}`}
                />
              </button>
              <div
                className="overflow-hidden transition-all duration-300"
                style={{ maxHeight: activeFaq === 2 ? "200px" : "0px" }}
              >
                <p className="text-xs md:text-sm text-brandGray font-light leading-relaxed pb-4 pt-1">
                  Współpracujemy wyłącznie z producentami, których produkty
                  przechodzą restrykcyjne testy w niezależnych laboratoriach
                  chemicznych i posiadają pełną certyfikację na rynek Unii
                  Europejskiej.
                </p>
              </div>
            </div>

            {/* Item 3 */}
            <div className="border-b border-white/[0.03] pb-4">
              <button
                className="w-full flex justify-between items-center py-5 text-left font-semibold hover:text-clinicalMint transition-colors"
                onClick={() => handleFaqToggle(3)}
              >
                <span className="text-sm tracking-wide">
                  Czy urządzenia posiadają fabryczną gwarancję?
                </span>
                <Plus
                  className={`w-5 h-5 text-zinc-500 transition-transform duration-300 ${activeFaq === 3 ? "rotate-45 text-clinicalMint" : ""}`}
                />
              </button>
              <div
                className="overflow-hidden transition-all duration-300"
                style={{ maxHeight: activeFaq === 3 ? "200px" : "0px" }}
              >
                <p className="text-xs md:text-sm text-brandGray font-light leading-relaxed pb-4 pt-1">
                  Tak. Wszystkie zakupione u nas pod-systemy i mody objęte są
                  pełnym wsparciem gwarancyjnym. Zachowaj paragon lub
                  potwierdzenie płatności w celu ewentualnego serwisu.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
