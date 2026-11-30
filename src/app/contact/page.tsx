import React from "react";
import ContactSection from "@/components/ContactSection";

export const metadata = {
  title: "Contact | SHRESTH — Knitwear Design Portfolio",
};

export default function ContactPage() {
  return (
    <>
      <div className="bg-ivory/75 pt-14 pb-10 px-6 lg:px-10 border-b border-oatmeal/70">
        <div className="mx-auto max-w-7xl">
          <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-rust">
            Inquiries &amp; Collaborations
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-chocolate mt-2">
            Connect With Shresth
          </h1>
        </div>
      </div>
      <ContactSection />
    </>
  );
}
