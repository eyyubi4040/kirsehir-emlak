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
import { initFormValidationAriaSync } from "./utils/formAriaSync";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);
  return null;
}

export function App() {
  useEffect(() => {
    return initFormValidationAriaSync();
  }, []);

  return (
    <BrowserRouter>
      <AppProvider>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/portfoy" element={<PortfolioPage />} />
              <Route path="/ilan/:slug" element={<PropertyDetailPage />} />
              <Route path="/degerleme" element={<ValuationPage />} />
              <Route path="/hakkimizda" element={<AboutPage />} />
              <Route path="/iletisim" element={<ContactPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
          <AppointmentModal />
        </div>
      </AppProvider>
    </BrowserRouter>
  );
}

export default App;
