"use client";
import { motion } from "framer-motion";
import { Send } from "lucide-react";
import Image from "next/image";
import React from "react";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="bg-brandBg border-t border-white/[0.03] pt-24 pb-12"
    >
      <div className="max-w-7xl mx-auto px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 pb-16 border-b border-white/[0.03]">
          <div className="md:col-span-2 space-y-6">
            <motion.a
              href="#"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="flex text-lg font-extrabold tracking-[0.3em] text-white items-center gap-2 z-50 w-12"
            >
              <Image
                src="/smokeylogo.jpg"
                alt="logo"
                width={45}
                height={45}
                className="rounded-2xl"
              />
              SMOKEY
            </motion.a>
            <p className="text-[14px] text-brandGray font-light leading-relaxed max-w-sm">
              Najbardziej sterylny i minimalistyczny koncept vape shopów w
              aglomeracji poznańskiej.
            </p>
            <div className="flex items-center gap-4 text-zinc-500">
              <a
                href="https://t.me/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                <Send className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="space-y-4">
            <h5 className="text-[14px] font-semibold tracking-widest text-clinicalMint uppercase">
              SALONY
            </h5>
            <ul className="space-y-2 text-[14px] text-brandGray font-light">
              <li className="hover:text-white transition-colors">
                <a href="#lokalizacje">Plewiska</a>
              </li>
              <li className="hover:text-white transition-colors">
                <a href="#lokalizacje">Dopiewo</a>
              </li>
              <li className="hover:text-white transition-colors">
                <a href="#lokalizacje">Stęszew</a>
              </li>
              <li className="hover:text-white transition-colors">
                <a href="#lokalizacje">Dąbrówka</a>
              </li>
            </ul>
          </div>

          <div className="space-y-4">
            <h5 className="text-[14px] font-semibold tracking-widest text-clinicalMint uppercase">
              KONTAKT
            </h5>

            <ul className="space-y-2 text-[14px] text-brandGray font-light">
              <li>
                <a
                  href="mailto:office@smokeyvape.pl"
                  className="hover:text-white transition-colors"
                >
                  office@smokeyvape.pl
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  @SmokeySupport (Telegram)
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Warning TPD */}
        <div className="my-12 bg-black border border-white/[0.03] p-8 rounded-2xl text-center">
          <p className="text-xs font-semibold tracking-wide uppercase text-zinc-400">
            Ostrzeżenie: Wyroby zawierające nikotynę uzależniają. Produkty są
            przeznaczone tylko dla osób pełnoletnich.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[14px] text-zinc-600 font-light">
          <p>&copy; 2026 SMOKEY. Wszelkie prawa zastrzeżone.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">
              Polityka Prywatności
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Regulamin
            </a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
