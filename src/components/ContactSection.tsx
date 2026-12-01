"use client";

import React from "react";
import { designerProfile } from "@/data/designer";
import AnimatedYarn from "./AnimatedYarn";

const { contact } = designerProfile;

export default function ContactSection() {
  return (
    <section
      id="contact"
      className="py-14 sm:py-16 px-6 lg:px-10 atelier-bg-sage relative overflow-hidden scroll-mt-20"
    >
      <div className="mx-auto max-w-6xl">
        {/* Compact Header */}
        <div className="text-center max-w-2xl mx-auto space-y-2.5">
          <p className="font-mono text-[10px] tracking-[0.28em] uppercase text-rust">
            Contact &amp; Connect
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl leading-[1.06] text-chocolate">
            {contact.headline}
          </h2>
          <p className="font-hand text-xl sm:text-2xl text-rust">
            {contact.supporting}
          </p>
        </div>

        <AnimatedYarn variant="stitch-wave" color="#A45D43" className="my-5" />

        {/* All Contact Details Aligned in One Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          <a
            href={`mailto:${contact.email}`}
            className="group px-4 py-3.5 bg-ivory/80 border border-oatmeal hover:border-rust transition-colors flex items-center gap-3"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-rust shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect width="20" height="16" x="2" y="4" rx="2" />
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
            </svg>
            <div className="min-w-0">
              <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-chocolate/60 block">
                Email
              </span>
              <span className="text-xs font-medium text-chocolate group-hover:text-rust truncate block">
                {contact.email}
              </span>
            </div>
          </a>

          <a
            href={`tel:${contact.phone}`}
            className="group px-4 py-3.5 bg-ivory/80 border border-oatmeal hover:border-rust transition-colors flex items-center gap-3"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-rust shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.42 2 2 0 0 1 3.59 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.07a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
            <div className="min-w-0">
              <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-chocolate/60 block">
                Phone
              </span>
              <span className="text-xs font-medium text-chocolate group-hover:text-rust block">
                {contact.phone}
              </span>
            </div>
          </a>

          <a
            href={contact.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group px-4 py-3.5 bg-ivory/80 border border-oatmeal hover:border-rust transition-colors flex items-center gap-3"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-rust shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
            <div className="min-w-0">
              <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-chocolate/60 block">
                LinkedIn
              </span>
              <span className="text-xs font-medium text-chocolate group-hover:text-rust truncate block">
                {contact.linkedin}
              </span>
            </div>
          </a>

          <a
            href={contact.behanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group px-4 py-3.5 bg-ivory/80 border border-oatmeal hover:border-rust transition-colors flex items-center gap-3"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 text-rust shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="18" cy="6" r="3" />
              <path d="M14 6h8M3 11h8a3 3 0 0 1 0 6H3zM3 7h6a2 2 0 0 1 0 4" />
            </svg>
            <div className="min-w-0">
              <span className="font-mono text-[9px] tracking-[0.2em] uppercase text-chocolate/60 block">
                Behance
              </span>
              <span className="text-xs font-medium text-chocolate group-hover:text-rust truncate block">
                {contact.behance}
              </span>
            </div>
          </a>
        </div>

        {/* Single-Line Footer Location */}
        <p className="mt-6 text-center font-mono text-[10px] tracking-[0.22em] uppercase text-chocolate/65">
          {contact.location} · Knitwear Design Student · Design • Innovation • Functionality
        </p>
      </div>
    </section>
  );
}
