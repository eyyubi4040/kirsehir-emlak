import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes, useLocation } from "react-router-dom";
import { AppProvider } from "./context/FavoritesContext";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { AppointmentModal } from "./components/AppointmentModal";
import { HomePage } from "./pages/HomePage";
import { PortfolioPage } from "./pages/PortfolioPage";
import { PropertyDetailPage } from "./pages/PropertyDetailPage";
import { ValuationPage } from "./pages/ValuationPage";
import { AboutPage } from "./pages/AboutPage";
import { ContactPage } from "./pages/ContactPage";
import { AdminPage } from "./pages/AdminPage";
import { initFormValidationAriaSync } from "./utils/formAriaSync";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

function AppShell() {
  const { pathname } = useLocation();
  const isAdmin = pathname.startsWith("/admin");

  return (
    <div className="flex min-h-screen flex-col">
      {!isAdmin && <Navbar />}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/portfoy" element={<PortfolioPage />} />
          <Route path="/ilan/:slug" element={<PropertyDetailPage />} />
          <Route path="/degerleme" element={<ValuationPage />} />
          <Route path="/hakkimizda" element={<AboutPage />} />
          <Route path="/iletisim" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!isAdmin && <Footer />}
      {!isAdmin && <AppointmentModal />}
    </div>
  );
}

export function App() {
  useEffect(() => {
    return initFormValidationAriaSync();
  }, []);

  return (
    <BrowserRouter>
      <AppProvider>
        <ScrollToTop />
        <AppShell />
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
