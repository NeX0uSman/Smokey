import React from 'react'

const BrandLine = () => {
  return (
      <section className="py-16 bg-brandBg border-y border-white/[0.02] overflow-hidden">
        <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row md:items-center justify-between gap-12 text-zinc-600">
          <span className="text-xs font-semibold tracking-[0.3em] text-white uppercase">[ AUTORYZOWANE PRODUKTY ]</span>
          <div className="flex flex-wrap gap-x-16 gap-y-6 text-sm font-light tracking-[0.2em] uppercase">
            <span className="hover:text-white transition-colors duration-300 cursor-pointer">OXVA</span>
            <span className="hover:text-white transition-colors duration-300 cursor-pointer">VOOPOO</span>
            <span className="hover:text-white transition-colors duration-300 cursor-pointer">LOST MARY</span>
            <span className="hover:text-white transition-colors duration-300 cursor-pointer">VAPORESSO</span>
            <span className="hover:text-white transition-colors duration-300 cursor-pointer">GEEKVAPE</span>
          </div>
        </div>
      </section>
  )
}

export default BrandLine