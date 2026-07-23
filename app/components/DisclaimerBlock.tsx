"use client";
import React, { useSyncExternalStore } from "react";
import PageSkeleton from "./PageSkeleton";

const STORAGE_KEY = "smokey_age_verified";
const LOCAL_EVENT = "smokey_age_verified_change";

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(LOCAL_EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(LOCAL_EVENT, callback);
  };
}

function getSnapshot() {
  return localStorage.getItem(STORAGE_KEY) === "true";
}

function getServerSnapshot() {
  return false;
}

function useVerified() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

const AgeGate = ({ children }: { children: React.ReactNode }) => {
  const verified = useVerified();
  const [declined, setDeclined] = React.useState(false);

  const confirm = () => {
    localStorage.setItem(STORAGE_KEY, "true");
    window.dispatchEvent(new Event(LOCAL_EVENT)); // <- заставляет useSyncExternalStore перечитать снапшот в этой же вкладке
  };

  const decline = () => {
    setDeclined(true);
  };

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
                onClick={confirm}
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
