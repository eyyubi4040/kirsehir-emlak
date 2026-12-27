import React, { createContext, useContext, useEffect, useState } from "react";
import type { Property } from "../data/properties";

interface AppContextValue {
  favorites: string[];
  toggleFavorite: (id: string) => void;
  isFavorite: (id: string) => boolean;
  appointmentProperty: Property | null;
  openAppointmentModal: (property?: Property | null) => void;
  closeAppointmentModal: () => void;
  isModalOpen: boolean;
}

const AppContext = createContext<AppContextValue | null>(null);

const STORAGE_KEY = "kirsehir_emlak_favorites_v1";

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>(() => {
    if (typeof window === "undefined") return [];
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [appointmentProperty, setAppointmentProperty] = useState<Property | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // ignore storage quota issues
    }
  }, [favorites]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const isFavorite = (id: string) => favorites.includes(id);

  const openAppointmentModal = (property: Property | null = null) => {
    setAppointmentProperty(property);
    setIsModalOpen(true);
  };

  const closeAppointmentModal = () => {
    setIsModalOpen(false);
  };

  return (
    <AppContext.Provider
      value={{
        favorites,
        toggleFavorite,
        isFavorite,
        appointmentProperty,
        openAppointmentModal,
        closeAppointmentModal,
        isModalOpen,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useAppContext must be used inside AppProvider");
  return ctx;
}
