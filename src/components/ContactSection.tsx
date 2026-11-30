"use client";

import React from "react";
import { Mail, ExternalLink } from "lucide-react";
import { designerProfile } from "@/data/designer";
import FashionIllustration from "./FashionIllustration";
import AnimatedYarn from "./AnimatedYarn";

export default function ContactSection() {
  const { contact } = designerProfile;

  return (
    <section className="py-24 px-6 lg:px-10 bg-cream relative overflow-hidden">
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="font-mono text-[11px] tracking-[0.28em] uppercase text-rust">
              Contact — Let&apos;s Connect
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
                <Mail className="h-5 w-5 text-rust mt-0.5 shrink-0" />
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-chocolate/65 block">
                    Email (Editable)
                  </span>
                  <span className="text-sm font-medium text-chocolate group-hover:text-rust break-all">
                    {contact.email}
                  </span>
                </div>
              </a>

              <a
                href={contact.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 bg-ivory/75 border border-oatmeal hover:border-rust transition-colors flex items-start gap-4"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-rust mt-0.5 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-chocolate/65 block">
                    Instagram (Editable)
                  </span>
                  <span className="text-sm font-medium text-chocolate group-hover:text-rust">
                    {contact.instagram}
                  </span>
                </div>
              </a>

              <a
                href={contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 bg-ivory/75 border border-oatmeal hover:border-rust transition-colors flex items-start gap-4"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-rust mt-0.5 shrink-0"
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
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-chocolate/65 block">
                    LinkedIn (Editable)
                  </span>
                  <span className="text-sm font-medium text-chocolate group-hover:text-rust">
                    {contact.linkedin}
                  </span>
                </div>
              </a>

              <a
                href={contact.behanceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group p-5 bg-ivory/75 border border-oatmeal hover:border-rust transition-colors flex items-start gap-4"
              >
                <ExternalLink className="h-5 w-5 text-rust mt-0.5 shrink-0" />
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-chocolate/65 block">
                    Behance / Archive (Editable)
                  </span>
                  <span className="text-sm font-medium text-chocolate group-hover:text-rust">
                    {contact.behance}
                  </span>
                </div>
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-ivory border border-oatmeal p-4 shadow-md">
              <FashionIllustration
                variant="draped-cape"
                placeholderLabel="FINAL ILLUSTRATION: Connect Composition"
                annotation="Until the next stitch..."
                className="aspect-[3/4] w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
