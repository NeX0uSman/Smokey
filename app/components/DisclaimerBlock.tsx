"use client";
import React, {
  useEffect,
  useLayoutEffect,
  useState,
  useSyncExternalStore,
} from "react";
import PageSkeleton from "./PageSkeleton";

const AgeGate = ({ children }: { children: React.ReactNode }) => {
  const [verified, setVerified] = useState(false);
  const [declined, setDeclined] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const isVerified = localStorage.getItem("IS_VERIFIED");
    if (isVerified) {
      setVerified(true);
      setDeclined(false);
    }
    setLoaded(true);
  }, []);

  const accept = () => {
    setVerified(true);
    localStorage.setItem("IS_VERIFIED", "true");
  };

  const decline = () => {
    setVerified(false);
    localStorage.removeItem("IS_VERIFIED");
    setDeclined(true);
  };

  if (!loaded) {
    return (
      <div className="min-h-screen bg-brandBg flex flex-col items-center justify-center gap-4">
        {/* Minimalist dual-ring spinner */}
        <div className="relative w-10 h-10 flex items-center justify-center">
          {/* Subtle static outer track */}
          <div className="absolute inset-0 rounded-full border border-white/10" />

          {/* Rotating mint accent arc */}
          <div className="w-10 h-10 rounded-full border-2 border-transparent border-t-clinicalMint border-r-clinicalMint/30 animate-spin" />
        </div>

        {/* Optional micro label matching your mono tech aesthetic */}
        <span className="text-[9px] font-mono tracking-[0.3em] text-zinc-600 uppercase animate-pulse">
          [ SYSTEM_INITIALIZING ]
        </span>
      </div>
    );
  }

  if (declined) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-brandBg text-center px-6">
        <div className="max-w-sm">
          <p className="font-display text-2xl mb-3">Przykro nam</p>
          <p className="text-brandGray text-sm leading-relaxed">
            Ta strona zawiera treści przeznaczone wyłącznie dla osób
            pełnoletnich. Nie możesz kontynuować przeglądania serwisu.
          </p>
        </div>
      </div>
    );
  }

  return (
    <>
      <div
        aria-hidden={!verified}
        className={!verified ? "pointer-events-none select-none blur-md" : ""}
      >
        {children}
      </div>

      {!verified && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-brandBg/90 backdrop-blur-xl px-6 animate-in fade-in duration-300">
          <div className="w-full max-w-md rounded-3xl border border-white/[0.06] bg-brandCard p-10 shadow-product-dark">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full border border-clinicalMint/30 shadow-clinical-glow">
              <span className="font-display text-lg text-clinicalMint">
                18+
              </span>
            </div>

            <h2 className="text-center font-display text-2xl text-white mb-3">
              Potwierdź swój wiek
            </h2>

            <p className="text-center text-xs leading-relaxed text-brandGray tracking-wide mb-8">
              Ta strona zawiera produkty nikotynowe i przeznaczona jest
              wyłącznie dla osób, które ukończyły 18 lat, zgodnie z Ustawą z
              dnia 9 listopada 1995 r. o ochronie zdrowia przed następstwami
              używania tytoniu i wyrobów tytoniowych. Wchodząc na stronę,
              potwierdzasz swoją pełnoletność.
            </p>

            <div className="flex flex-col gap-3">
              <button
                onClick={accept}
                className="w-full rounded-full bg-clinicalMint py-3 text-xs font-semibold uppercase tracking-[0.2em] text-black transition hover:shadow-clinical-glow"
              >
                Mam 18 lat — wejdź
              </button>
              <button
                onClick={decline}
                className="w-full rounded-full border border-white/10 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-brandGray transition hover:text-white hover:border-white/20"
              >
                Nie mam 18 lat
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default AgeGate;
