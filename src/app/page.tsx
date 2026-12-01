import React from "react";
import HeroSection from "@/components/HeroSection";
import DesignerPortraitIntro from "@/components/DesignerPortraitIntro";
import AboutDesigner from "@/components/AboutDesigner";
import ContentsShowcase from "@/components/ContentsShowcase";
import ProjectGallery from "@/components/ProjectGallery";
import LookbookArchive from "@/components/LookbookArchive";
import ContactSection from "@/components/ContactSection";
import YarnCatDivider from "@/components/YarnCatDivider";
import QuickSectionNav from "@/components/QuickSectionNav";

export default function HomePage() {
  return (
    <>
      <QuickSectionNav />
      <HeroSection />
      <DesignerPortraitIntro />
      <AboutDesigner />
      <ContentsShowcase />
      <YarnCatDivider variant="cat" />
      <ProjectGallery />
      <YarnCatDivider variant="marquee" />
      <LookbookArchive />
      <ContactSection />
    </>
  );
}
