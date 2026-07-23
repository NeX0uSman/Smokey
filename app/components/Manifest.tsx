import React from 'react'

const Manifest = () => {
  return (
      <section id="manifest" className="py-32 bg-brandBg relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(226,249,245,0.015),transparent_50%)] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-8 text-center relative z-10">
          <span className="text-[10px] font-bold tracking-[0.3em] text-clinicalMint uppercase">[ 02_PHILOSOPHY ]</span>
          
          <h2 className="text-4xl md:text-6xl font-light tracking-tight uppercase mt-6 mb-8 leading-[1.1]">
            Bezpieczeństwo.<br />
            <span className="font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-zinc-400 to-white/40">ZAUFANIE. POCHODZENIE.</span>
          </h2>

          <p className="text-base md:text-lg text-brandGray font-light max-w-2xl mx-auto leading-relaxed mb-16">
            Wykluczamy niezweryfikowane źródła. Jako <strong className="text-white font-medium">Smokey</strong> gwarantujemy, że każde pojedyncze urządzenie oraz płyn na naszych półkach pochodzą bezpośrednio od licencjonowanych i certyfikowanych producentów.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left border-t border-white/[0.03] pt-16">
            <div className="space-y-3">
              <span className="text-[10px] font-mono text-zinc-500">01 / CERTYFIKACJA</span>
              <h4 className="text-sm font-semibold uppercase">100% Autentyczność</h4>
              <p className="text-xs text-zinc-500 font-light leading-relaxed">Każdy produkt posiada kody weryfikacyjne i oryginalne plomby gwarancyjne producenta.</p>
            </div>
            <div className="space-y-3">
              <span className="text-[10px] font-mono text-zinc-500">02 / KONTROLA</span>
              <h4 className="text-sm font-semibold uppercase">Laboratoryjna jakość</h4>
              <p className="text-xs text-zinc-500 font-light leading-relaxed">Wprowadzamy do sprzedaży wyłącznie płyny posiadające akredytowane atesty składu chemicznego.</p>
            </div>
            <div className="space-y-3">
              <span className="text-[10px] font-mono text-zinc-500">03 / WSPARCIE</span>
              <h4 className="text-sm font-semibold uppercase">Pełna Gwarancja</h4>
              <p className="text-xs text-zinc-500 font-light leading-relaxed">Zapewniamy natychmiastowe wsparcie posprzedażowe oraz pełny serwis dla zakupionej u nas elektroniki.</p>
            </div>
          </div>
        </div>
      </section>
  )
}

export default Manifest