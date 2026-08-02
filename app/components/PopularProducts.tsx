"use client";

import React from "react";
import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

interface Product {
  id: string;
  name: string;
  category: string;
  price: string;
  image: string;
  tag?: string;
}

const POPULAR_PRODUCTS: Product[] = [
  {
    id: "1",
    name: "Liquid Miss",
    category: "Liquidy i Sole",
    price: "39 PLN",
    image: "/selekcja/liquidMiss.jpg",
    tag: "BESTSELLER",
  },
  {
    id: "2",
    name: "OXVA Xlim Pro 2",
    category: "System Pod",
    price: "149 PLN",
    image: "/selekcja/OXVA Xlim Pro 2.jpg",
    tag: "NOWOŚĆ",
  },
  {
    id: "3",
    name: "Lost Mary BM6000",
    category: "System Big Puff (6000)",
    price: "89 PLN",
    image: "/selekcja/LostMaryBM6000.jpg",
    tag: "TOP SELEKCJA",
  },
  {
    id: "4",
    name: "Liquid WILD SALT",
    category: "Liquidy i Sole",
    price: "29 PLN",
    image: "/selekcja/liquidSalt.jpg",
  },
  {
    id: "5",
    name: "Grzałka OXVA NeXLIM",
    category: "Zespoły Grzewcze",
    price: "19 PLN",
    image: "/selekcja/grzalkaOXVA.jpg",
  },
];

export default function PopularProducts() {
  return (
    <section id="popular" className="py-24 bg-[#0A0A0C] border-b border-white/[0.03] relative overflow-hidden">
      <motion.div
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/2 -left-40 w-96 h-96 bg-clinicalMint/[0.02] rounded-full blur-[120px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6"
        >
          <div>
            <span className="text-[10px] font-bold tracking-[0.3em] text-clinicalMint uppercase font-mono">
              [ 00_SELEKCJA ]
            </span>
            <h2 className="text-3xl md:text-5xl font-light tracking-tight uppercase mt-3">
              FLAGOWE{" "}
              <span className="font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-zinc-500">
                PRODUKTY
              </span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              id="swiper-prev"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-white hover:bg-white hover:text-black transition-colors duration-300 text-zinc-400 cursor-pointer"
              aria-label="Poprzedni produkt"
            >
              <ArrowLeft className="w-4 h-4" />
            </motion.button>
            <motion.button
              id="swiper-next"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.95 }}
              transition={{ duration: 0.2 }}
              className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:border-white hover:bg-white hover:text-black transition-colors duration-300 text-zinc-400 cursor-pointer"
              aria-label="Następny produkt"
            >
              <ArrowRight className="w-4 h-4" />
            </motion.button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={24}
            slidesPerView={1}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            navigation={{
              prevEl: "#swiper-prev",
              nextEl: "#swiper-next",
            }}
            breakpoints={{
              640: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
              1280: { slidesPerView: 4 },
            }}
            className="!pb-12 !pt-12"
          >
            {POPULAR_PRODUCTS.map((product) => (
              <SwiperSlide key={product.id}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-brandCard border border-white/[0.03] hover:border-white/20 rounded-[24px] p-5 flex flex-col justify-between h-[420px] transition-colors duration-500 group relative"
                >
                  <div className="flex justify-between items-center z-10">
                    <span className="text-[11px] font-mono tracking-widest text-zinc-500 uppercase font-bold">
                      {product.category}
                    </span>
                    {product.tag && (
                      <span className="text-[9px] font-bold tracking-wider px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-clinicalMint uppercase">
                        {product.tag}
                      </span>
                    )}
                  </div>

                  <div className="my-auto relative w-full h-60 rounded-2xl overflow-hidden bg-white">
                    <motion.div
                      whileHover={{ scale: 1.08 }}
                      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                      className="relative w-full h-full"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        sizes="(max-width: 640px) 90vw, (max-width: 1024px) 45vw, 22vw"
                        className="object-cover"
                      />
                    </motion.div>
                  </div>

                  <div className="pt-4 border-t border-white/[0.03] flex justify-between items-end z-10">
                    <div>
                      <h3 className="text-sm font-semibold tracking-wide text-white group-hover:text-clinicalMint transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs font-bold text-zinc-400 mt-1">
                        {product.price}
                      </p>
                    </div>

                    <a
                      href="#lokalizacje"
                      className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-zinc-400 hover:bg-white hover:text-black transition-all duration-300"
                      title="Dostępny w salonach stacjonarnych"
                    >
                      <MapPin className="w-4 h-4" />
                    </a>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>
      </div>
    </section>
  );
}
