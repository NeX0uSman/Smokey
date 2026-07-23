"use client";

import React, { useState } from "react";
import {
  Shield,
  Zap,
  Droplet,
  Sliders,
  ChevronRight,
  MapPin,
  Navigation,
  Plus,
  ArrowRight,
  Send,
} from "lucide-react";
import Image from "next/image";
import Header from "./components/Header";
import Hero from "./components/Hero";
import BrandLine from "./components/BrandLine";
import Collection from "./components/Collection";
import Manifest from "./components/Manifest";
import Map from "./components/Map";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function SmokeyApp() {
  return (
    /* Dodaliśmy text-sm (14px) oraz tracking-wide na głównym kontenerze, 
       żeby idealnie spasować wielkość czcionki z pierwotnym projektem HTML */
    <div className="bg-brandBg text-white text-sm tracking-wide selection:bg-clinicalMint selection:text-black antialiased min-h-screen">
      <Header />
      <Hero />
      <BrandLine />
      <Collection />
      <Manifest />
      <Map />
      <FAQ />
      <Footer />
    </div>
  );
}
