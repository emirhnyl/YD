"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import LoadingScreen from "@/components/effects/LoadingScreen";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProductsSection from "@/components/sections/ProductsSection";
import TechnologySection from "@/components/sections/TechnologySection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import NewsSection from "@/components/sections/NewsSection";
import ContactSection from "@/components/sections/ContactSection";

const CustomCursor = dynamic(() => import("@/components/effects/CustomCursor"), { ssr: false });
const LightningCanvas = dynamic(() => import("@/components/effects/LightningCanvas"), { ssr: false });
const ScrollDrone = dynamic(() => import("@/components/drone/ScrollDrone"), { ssr: false });

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mobile = window.innerWidth < 768 || "ontouchstart" in window;
    setIsMobile(mobile);
    if (mobile) {
      // On mobile, skip loading screen for performance
      setLoaded(true);
    }
  }, []);

  return (
    <>
      {/* Loading screen (desktop only) */}
      {!loaded && !isMobile && <LoadingScreen onComplete={() => setLoaded(true)} />}

      {/* Custom cursor (desktop only) */}
      {loaded && !isMobile && <CustomCursor />}

      {/* Ambient particle canvas */}
      {loaded && <LightningCanvas />}

      {/* Scroll drone (desktop only) */}
      {loaded && !isMobile && <ScrollDrone />}

      {/* Main site */}
      <div
        id="main-content"
        className={`transition-opacity duration-500 ${loaded ? "opacity-100" : "opacity-0"}`}
      >
        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />
          <ProductsSection />
          <TechnologySection />
          <ProjectsSection />
          <NewsSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </>
  );
}
