"use client";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ArrowRight, Plus } from "lucide-react";
import React, { useState } from "react";

const faqData = [
  {
    id: 1,
    question: "Czy sprzedaż jest prowadzona wyłącznie dla pełnoletnich?",
    answer:
      "Tak. Przestrzegamy polskiego prawa bez wyjątków. Każdy klient w salonach stacjonarnych Smokey musi okazać ważny dokument tożsamości ze zdjęciem potwierdzający pełnoletność.",
  },
  {
    id: 2,
    question: "W jaki sposób Smokey weryfikuje jakość płynów?",
    answer:
      "Współpracujemy wyłącznie z producentami, których produkty przechodzą restrykcyjne testy w niezależnych laboratoriach chemicznych i posiadają pełną certyfikację na rynek Unii Europejskiej.",
  },
  {
    id: 3,
    question: "Czy urządzenia posiadają fabryczną gwarancję?",
    answer:
      "Tak. Wszystkie zakupione u nas pod-systemy i mody objęte są pełnym wsparciem gwarancyjnym. Zachowaj paragon lub potwierdzenie płatności w celu ewentualnego serwisu.",
  },
];

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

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
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 space-y-6"
          >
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
          </motion.div>

          {/* Akordeon */}
          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
            className="lg:col-span-7 space-y-2"
          >
            {faqData.map((faq) => {
              const isOpen = activeFaq === faq.id;
              return (
                <motion.div
                  key={faq.id}
                  variants={item}
                  className="border-b border-white/[0.03] pb-4"
                >
                  <button
                    className="w-full flex justify-between items-center py-5 text-left font-semibold hover:text-clinicalMint transition-colors"
                    onClick={() => handleFaqToggle(faq.id)}
                  >
                    <span className="text-sm tracking-wide">
                      {faq.question}
                    </span>
                    <motion.div
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <Plus
                        className={`w-5 h-5 transition-colors duration-300 ${
                          isOpen ? "text-clinicalMint" : "text-zinc-500"
                        }`}
                      />
                    </motion.div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="text-xs md:text-sm text-brandGray font-light leading-relaxed pb-4 pt-1">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;
