import Header from "./components/Header";
import Hero from "./components/Hero";
import BrandLine from "./components/BrandLine";
import Collection from "./components/Collection";
import Manifest from "./components/Manifest";
import Map from "./components/Map";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";
import AgeGate from "./components/DisclaimerBlock";
import PopularProducts from "./components/PopularProducts";

export default function SmokeyApp() {
  return (
    <AgeGate>
      <div className="bg-brandBg text-white text-sm tracking-wide selection:bg-clinicalMint selection:text-black antialiased min-h-screen">
        <Header />
        <Hero />
        <PopularProducts/>
        <BrandLine />
        <Collection />
        <Manifest />
        <Map />
        <FAQ />
        <Footer />
      </div>
    </AgeGate>
  );
}
