import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import FloatingCTA from "./FloatingCTA.jsx";
import SmoothScrollProvider from "./SmoothScrollProvider.jsx";
import CursorGlow from "./CursorGlow.jsx";

export default function Layout({ children }) {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" in window ? "instant" : "auto" });
  }, [pathname]);

  return (
    <SmoothScrollProvider>
      <div className="flex min-h-screen flex-col">
        <CursorGlow />
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingCTA />
      </div>
    </SmoothScrollProvider>
  );
}
