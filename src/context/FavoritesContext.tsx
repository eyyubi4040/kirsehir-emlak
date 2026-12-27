import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { PROPERTIES, type Property } from "../data/properties";

interface AppContextValue {
  properties: Property[];
  propertiesLoading: boolean;
  refreshProperties: () => Promise<void>;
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
  const [properties, setProperties] = useState<Property[]>(PROPERTIES);
  const [propertiesLoading, setPropertiesLoading] = useState(true);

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

  const refreshProperties = useCallback(async () => {
    try {
      const res = await fetch("/api/properties", { cache: "no-store" });
      if (!res.ok) return;
      const data = await res.json();
      if (data?.ok && Array.isArray(data.properties)) {
        setProperties(data.properties);
      }
    } catch {
      // Keep built-in fallback if offline
    } finally {
      setPropertiesLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshProperties();
  }, [refreshProperties]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // ignore storage quota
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
        properties,
        propertiesLoading,
        refreshProperties,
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
