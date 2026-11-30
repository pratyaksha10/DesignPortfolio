import React from "react";
import HeroSection from "@/components/HeroSection";
import AboutDesigner from "@/components/AboutDesigner";
import ProjectGallery from "@/components/ProjectGallery";
import CoutureShowcase from "@/components/CoutureShowcase";
import DesignProcess from "@/components/DesignProcess";
import StitchLibrary from "@/components/StitchLibrary";
import MaterialResearch from "@/components/MaterialResearch";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutDesigner />
      <ProjectGallery compact />
      <CoutureShowcase />
      <DesignProcess />
      <StitchLibrary />
      <MaterialResearch />
      <ContactSection />
    </>
  );
}
