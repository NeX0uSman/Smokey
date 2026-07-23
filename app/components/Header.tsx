import Image from 'next/image'
import React from 'react'

const Header = () => {
  return (
          <header className="fixed top-0 left-0 w-full z-50 bg-brandBg/60 backdrop-blur-xl border-b border-white/[0.02]">
            <div className="max-w-7xl mx-auto px-8 h-20 flex items-center justify-between">
              <a href="#" className="text-lg font-extrabold tracking-[0.3em] text-white flex items-center gap-2">
                <Image src="/smokeylogo.jpg" alt='logo' width={45} height={45} className='rounded-2xl'/>
              </a>
              
              {/* Nawigacja z wymuszonym bardzo małym stopniem pisma i szerokim trackingiem */}
              <nav className="hidden md:flex items-center gap-12 text-[11px] font-semibold tracking-[0.2em] text-brandGray">
                <a href="#kolekcja" className="hover:text-white transition-colors duration-300">KOLEKCJA</a>
                <a href="#manifest" className="hover:text-white transition-colors duration-300">MANIFEST</a>
                <a href="#lokalizacje" className="hover:text-white transition-colors duration-300">SALONY</a>
                <a href="#faq" className="hover:text-white transition-colors duration-300">FAQ</a>
              </nav>
    
              <div className="flex items-center gap-8">
                <button className="text-[10px] font-semibold tracking-[0.2em] text-brandGray hover:text-white transition-colors duration-300">
                  PL
                </button>
                <a href="#lokalizacje" className="hidden sm:inline-flex text-[10px] font-semibold tracking-[0.25em] border border-white/10 hover:border-white hover:text-white px-6 py-3 rounded-full transition-all duration-300 uppercase">
                  Znajdź Salon
                </a>
              </div>
            </div>
          </header>
  )
}

export default Header