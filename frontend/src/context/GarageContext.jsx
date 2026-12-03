"use client";

import { createContext, useContext, useState, useEffect, useCallback } from "react";

const STORAGE_KEY = "torq_saved_garage";

const GarageContext = createContext({
  savedVehicles: [],
  isGarageOpen: false,
  setIsGarageOpen: () => {},
  toggleSaveVehicle: () => {},
  removeSavedVehicle: () => {},
  clearGarage: () => {},
  isSaved: () => false,
});

export function GarageProvider({ children }) {
  const [savedVehicles, setSavedVehicles] = useState([]);
  const [isGarageOpen, setIsGarageOpen] = useState(false);

  useEffect(() => {
    const raf = requestAnimationFrame(() => {
      try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed)) {
            setSavedVehicles(parsed);
          }
        }
      } catch {
        // Ignore storage access failures
      }
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  const persist = useCallback((next) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage write failures
    }
  }, []);

  const toggleSaveVehicle = useCallback(
    (vehicle) => {
      if (!vehicle || !vehicle.id) return;
      setSavedVehicles((prev) => {
        const exists = prev.some((v) => v.id === vehicle.id);
        const next = exists
          ? prev.filter((v) => v.id !== vehicle.id)
          : [vehicle, ...prev];
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const removeSavedVehicle = useCallback(
    (id) => {
      setSavedVehicles((prev) => {
        const next = prev.filter((v) => v.id !== id);
        persist(next);
        return next;
      });
    },
    [persist]
  );

  const clearGarage = useCallback(() => {
    setSavedVehicles([]);
    persist([]);
  }, [persist]);

  const isSaved = useCallback(
    (id) => savedVehicles.some((v) => v.id === id),
    [savedVehicles]
  );

  return (
    <GarageContext.Provider
      value={{
        savedVehicles,
        isGarageOpen,
        setIsGarageOpen,
        toggleSaveVehicle,
        removeSavedVehicle,
        clearGarage,
        isSaved,
      }}
    >
      {children}
    </GarageContext.Provider>
  );
}

export function useGarage() {
  return useContext(GarageContext);
}
