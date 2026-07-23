"use client";
import Image from "next/image";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";
import { NavLink } from "./NavLink";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 w-full z-50 backdrop-blur-xl border-b transition-all duration-500 ${
        scrolled
          ? "bg-brandBg/90 border-white/[0.06]"
          : "bg-brandBg/60 border-white/[0.02]"
      }`}
    >
      <div
        className={`max-w-7xl mx-auto px-8 flex items-center justify-between transition-all duration-500 ${
          scrolled ? "h-16" : "h-20"
        }`}
      >
        <motion.a
          href="#"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="text-lg font-extrabold tracking-[0.3em] text-white flex items-center gap-2"
        >
          <Image
            src="/smokeylogo.jpg"
            alt="logo"
            width={45}
            height={45}
            className="rounded-2xl"
          />
        </motion.a>

        {/* Nawigacja z wymuszonym bardzo małym stopniem pisma i szerokim trackingiem */}
        <nav className="hidden md:flex items-center gap-12 text-[11px] font-semibold tracking-[0.2em]">
          <NavLink href="#kolekcja">KOLEKCJA</NavLink>
          <NavLink href="#manifest">MANIFEST</NavLink>
          <NavLink href="#lokalizacje">SALONY</NavLink>
          <NavLink href="#faq">FAQ</NavLink>
        </nav>

        <div className="flex items-center gap-8">
          <button className="text-[10px] font-semibold tracking-[0.2em] text-brandGray hover:text-white transition-colors duration-300">
            PL
          </button>
          <a
            href="#lokalizacje"
            className="hidden sm:inline-flex text-[10px] font-semibold tracking-[0.25em] border border-white/10 hover:border-white hover:text-white px-6 py-3 rounded-full transition-all duration-300 uppercase"
          >
            Znajdź Salon
          </a>
        </div>
      </div>
    </motion.header>
  );
};

export default Header;
