"use client";
import Image from "next/image";
import {
  motion,
  useScroll,
  useMotionValueEvent,
  AnimatePresence,
} from "framer-motion";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { NavLink } from "./NavLink";

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  // Zamykanie menu mobilnego po zmianie rozmiaru na desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isOpen]);

  const navLinks = [
    { href: "#popular", label: "SELEKCJA" },
    { href: "#kolekcja", label: "KOLEKCJA" },
    { href: "#manifest", label: "MANIFEST" },
    { href: "#lokalizacje", label: "SALONY" },
    { href: "#faq", label: "FAQ" },
  ];

  return (
    <>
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
          className={`max-w-7xl mx-auto px-6 md:px-8 flex items-center justify-between transition-all duration-500 ${
            scrolled ? "h-16" : "h-20"
          }`}
        >
          {/* LOGO */}
          <motion.a
            href="#"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="text-lg font-extrabold tracking-[0.3em] text-white flex items-center gap-2 z-50"
          >
            <Image
              src="/smokeylogo.jpg"
              alt="logo"
              width={45}
              height={45}
              className="rounded-2xl"
            />
          </motion.a>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden md:flex items-center gap-12 text-[11px] font-semibold tracking-[0.2em]">
            {navLinks.map((link) => (
              <NavLink key={link.href} href={link.href}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden md:flex items-center gap-8">
            <button className="text-[10px] font-semibold tracking-[0.2em] text-brandGray hover:text-white transition-colors duration-300">
              PL
            </button>
            <a
              href="#lokalizacje"
              className="inline-flex text-[10px] font-semibold tracking-[0.25em] border border-white/10 hover:border-white hover:text-white px-6 py-3 rounded-full transition-all duration-300 uppercase"
            >
              Znajdź Salon
            </a>
          </div>

          {/* MOBILE BURGER BUTTON */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2 focus:outline-none z-50 transition-transform active:scale-95"
            aria-label="Menu"
          >
            {isOpen ? (
              <X className="w-6 h-6 text-clinicalMint" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>
      </motion.header>

      {/* MOBILE OVERLAY MENU*/}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="fixed inset-0 bg-[#070709]/98 backdrop-blur-2xl z-40 flex flex-col justify-between p-8 md:hidden"
          >

            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-72 h-72 bg-clinicalMint/[0.03] rounded-full blur-[100px] pointer-events-none" />


            <div className="flex flex-col gap-6 mt-28">
              <span className="text-[9px] font-mono tracking-[0.3em] text-zinc-600 uppercase">
                [ MENU NAWIGACJI ]
              </span>
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 + 0.1 }}
                  className="text-2xl font-light tracking-[0.15em] text-zinc-300 hover:text-white transition-all duration-300 uppercase"
                >
                  {link.label}
                </motion.a>
              ))}
            </div>

            <div className="space-y-6 pt-8 border-t border-white/[0.05] relative z-10">
              <a
                href="#lokalizacje"
                onClick={() => setIsOpen(false)}
                className="w-full block text-center text-xs font-bold tracking-[0.25em] bg-white text-black py-4 rounded-full uppercase transition-all duration-300"
              >
                Znajdź Salon
              </a>

              <div className="flex justify-between items-center text-[10px] tracking-[0.2em] text-zinc-500 font-mono uppercase">
                <span>SMOKEY EST. 2026</span>
                <span>PL</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
