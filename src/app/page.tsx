import React from "react";
import HeroSection from "@/components/HeroSection";
import AboutDesigner from "@/components/AboutDesigner";
import ContentsShowcase from "@/components/ContentsShowcase";
import ProjectGallery from "@/components/ProjectGallery";
import DesignProcess from "@/components/DesignProcess";
import LookbookArchive from "@/components/LookbookArchive";
import ContactSection from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutDesigner />
      <ContentsShowcase />
      <ProjectGallery />
      <DesignProcess />
      <LookbookArchive />
      <ContactSection />
    </>
  );
}
