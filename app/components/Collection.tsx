import { Droplet, Shield, Sliders, Zap } from 'lucide-react'
import React from 'react'

const Collection = () => {
  return (
      <section id="kolekcja" className="py-32 bg-[#0A0A0C]">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-end mb-24 gap-8">
            <div>
              <span className="text-[10px] font-bold tracking-[0.3em] text-clinicalMint uppercase">[ 01_CATEGORIES ]</span>
              <h2 className="text-3xl md:text-5xl font-light tracking-tight uppercase mt-4">EKOSYSTEM PRODUKTÓW</h2>
            </div>
            <p className="text-brandGray max-w-sm text-sm leading-relaxed font-light">
              Koncepcyjne portfolio wyselekcjonowane pod kątem najwyższych walorów smakowych i estetycznych.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Kategoria 1 */}
            <div className="bg-brandCard rounded-[24px] p-8 border border-white/[0.02] hover:border-white/10 transition-all duration-500 flex flex-col justify-between h-[450px]">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono text-zinc-600">C_01</span>
                <Shield className="w-4 h-4 text-zinc-600" />
              </div>
              <div className="my-auto flex justify-center">
                <div className="w-12 h-36 bg-gradient-to-b from-[#151518] to-transparent border border-white/5 rounded-xl"></div>
              </div>
              <div>
                <h3 className="text-sm font-semibold tracking-[0.1em] uppercase">Pod Systemy</h3>
                <p className="text-[11px] text-zinc-500 font-light mt-1.5">Trwałość, redukcja formy i czystość profilu smakowego.</p>
              </div>
            </div>

            {/* Kategoria 2 */}
            <div className="bg-brandCard rounded-[24px] p-8 border border-white/[0.02] hover:border-white/10 transition-all duration-500 flex flex-col justify-between h-[450px]">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono text-zinc-600">C_02</span>
                <Zap className="w-4 h-4 text-zinc-600" />
              </div>
              <div className="my-auto flex justify-center">
                <div className="w-10 h-36 bg-gradient-to-b from-[#151518] to-transparent border border-white/5 rounded-md"></div>
              </div>
              <div>
                <h3 className="text-sm font-semibold tracking-[0.1em] uppercase">Jednorazówki</h3>
                <p className="text-[11px] text-zinc-500 font-light mt-1.5">Niezrównany komfort i mobilność bez kompromisów.</p>
              </div>
            </div>

            {/* Kategoria 3 */}
            <div className="bg-brandCard rounded-[24px] p-8 border border-white/[0.02] hover:border-white/10 transition-all duration-500 flex flex-col justify-between h-[450px]">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono text-zinc-600">C_03</span>
                <Droplet className="w-4 h-4 text-zinc-600" />
              </div>
              <div className="my-auto flex justify-center">
                <div className="w-14 h-28 bg-gradient-to-b from-[#151518] to-transparent border border-white/5 rounded-3xl"></div>
              </div>
              <div>
                <h3 className="text-sm font-semibold tracking-[0.1em] uppercase">Liquidy & Premixy</h3>
                <p className="text-[11px] text-zinc-500 font-light mt-1.5">Głębokie kompozycje aromatów stworzone przez najlepszych miksologów.</p>
              </div>
            </div>

            {/* Kategoria 4 */}
            <div className="bg-brandCard rounded-[24px] p-8 border border-white/[0.02] hover:border-white/10 transition-all duration-500 flex flex-col justify-between h-[450px]">
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono text-zinc-600">C_04</span>
                <Sliders className="w-4 h-4 text-zinc-600" />
              </div>
              <div className="my-auto flex justify-center">
                <div className="w-16 h-16 rounded-full border border-white/5 bg-gradient-to-b from-[#151518] to-transparent"></div>
              </div>
              <div>
                <h3 className="text-sm font-semibold tracking-[0.1em] uppercase">Akcesoria</h3>
                <p className="text-[11px] text-zinc-500 font-light mt-1.5">Niezbędne komponenty dla nieprzerwanej, bezbłędnej eksploatacji.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
  )
}

export default Collection