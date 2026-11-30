"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { designerProfile } from "@/data/designer";
import AnimatedYarn from "./AnimatedYarn";

const { contact } = designerProfile;

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 px-6 lg:px-10 bg-cream relative overflow-hidden scroll-mt-20">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-rust">
              Contact &amp; Connect
            </p>
            <h2 className="font-serif text-4xl sm:text-6xl leading-[1.03] text-chocolate">
              {contact.headline}
            </h2>
            <p className="font-hand text-2xl sm:text-3xl text-rust">
              {contact.supporting}
            </p>

            <AnimatedYarn variant="stitch-wave" color="#A45D43" className="py-2" />

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2">
              <a
                href={`mailto:${contact.email}`}
                className="group p-5 bg-ivory/75 border border-oatmeal hover:border-rust transition-colors flex items-start gap-4"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-rust mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-chocolate/65 block">Email</span>
                  <span className="text-sm font-medium text-chocolate group-hover:text-rust break-all">{contact.email}</span>
                </div>
              </a>

              <a
                href={`tel:${contact.phone}`}
                className="group p-5 bg-ivory/75 border border-oatmeal hover:border-rust transition-colors flex items-start gap-4"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-rust mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.07a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-chocolate/65 block">Phone</span>
                  <span className="text-sm font-medium text-chocolate group-hover:text-rust">{contact.phone}</span>
                </div>
              </a>

              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 bg-ivory/75 border border-oatmeal hover:border-rust transition-colors flex items-start gap-4"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-rust mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect width="4" height="12" x="2" y="9" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-chocolate/65 block">LinkedIn</span>
                  <span className="text-sm font-medium text-chocolate group-hover:text-rust break-all">{contact.linkedin}</span>
                </div>
              </a>

              <a
                href={contact.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 bg-ivory/75 border border-oatmeal hover:border-rust transition-colors flex items-start gap-4"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 text-rust mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="18" cy="6" r="3" />
                  <path d="M14 6h8M3 11h8a3 3 0 0 1 0 6H3zM3 7h6a2 2 0 0 1 0 4" />
                </svg>
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-chocolate/65 block">Behance</span>
                  <span className="text-sm font-medium text-chocolate group-hover:text-rust break-all">{contact.behance}</span>
                </div>
              </a>
            </div>

            <div className="pt-4">
              <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-chocolate/60">
                📍 {contact.location}
              </p>
            </div>
          </div>

          {/* Right: Contact Plate (ending image removed, fitted to A4 landscape) */}
          <div className="lg:col-span-5">
            <div className="bg-ivory border border-oatmeal p-3 shadow-md">
              <div className="relative aspect-[7/5] w-full overflow-hidden bg-cream">
                <Image
                  src="/portfolio/page-59.jpg"
                  alt="Shresth — Knitwear Design Student NIFT New Delhi"
                  fill
                  className="object-cover"
                  sizes="(max-width:768px) 100vw, 35vw"
                />
              </div>
              <p className="font-hand text-lg text-rust mt-2 px-1">
                Shresth · NIFT, New Delhi
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
