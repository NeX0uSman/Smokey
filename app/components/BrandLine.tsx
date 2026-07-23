import Image from "next/image";
import React from "react";

const BrandLine = () => {
  return (
    <section className="py-16 bg-brandBg border-y border-white/[0.02] overflow-hidden">
      <div className="max-w-7xl mx-auto px-8 flex flex-col md:flex-row md:items-center justify-between gap-12 text-zinc-600">
        <span className="text-xs font-semibold tracking-[0.3em] text-white uppercase">
          [ AUTORYZOWANE PRODUKTY ]
        </span>
        <div className="flex flex-wrap flex-row justify-center items-center gap-x-16 gap-y-6 text-sm font-light tracking-[0.2em] uppercase">
          <Image
            src={"/oxva.png"}
            alt="oxva_brand"
            width={200}
            height={60}
            className="h-12 w-auto object-contain rounded-2xl"
          />
          <Image
            src={"/geekvape.jpg"}
            alt="geekvape_brand"
            width={200}
            height={60}
            className="h-12 w-auto object-contain rounded-2xl"
          />
          <Image
            src={"/lostnary.jpg"}
            alt="lostmary_brand"
            width={200}
            height={60}
            className="h-12 w-auto object-contain rounded-2xl"
          />
          <Image
            src={"/voopoologo.jpg"}
            alt="voopoo_brand"
            width={200}
            height={60}
            className="h-12 w-auto object-contain rounded-2xl"
          />
          <Image
            src={"/vaporessologo.jpg"}
            alt="vaporesso_brand"
            width={200}
            height={60}
            className="h-12 w-auto object-contain rounded-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default BrandLine;
