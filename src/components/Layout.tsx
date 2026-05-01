// src/components/Layout.tsx
import { useState } from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";
import MainMenu from "./MainMenu";
import Footer from "./Footer";
import BackToTopButton from "./BackToTopButton";

export default function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Header onToggleMobileMenu={() => setIsMobileMenuOpen(true)} />

      <MainMenu
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      {/* ✅ Chừa chỗ cho panel bottom mobile */}
      <main className="flex-1 pb-16 md:pb-0">
        <Outlet />
      </main>

      <Footer />

      
    </div>
  );
}
