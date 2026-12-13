"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Language } from "@/types/theap";
import { CATEGORY_META, t } from "@/lib/i18n";
import { LotusLogo } from "./KhmerMotifs";
import {
  ChevronDown,
  Globe,
  Menu,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  brandName?: string;
}

export function Navbar({
  lang,
  onChangeLang,
  brandName = "E-THEAP",
}: NavbarProps) {
  const copy = t(lang);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[#E8E2D8]/80 bg-[#FDFBF7]/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2.5 group">
          <LotusLogo className="h-9 w-9 transition-transform group-hover:scale-105" />
          <div className="leading-tight">
            <div className="text-base font-extrabold tracking-wider text-[#A67C2E]">
              {brandName}
            </div>
            <div className="text-[11px] font-medium text-[#6B6661]">
              {lang === "km" ? "អុី ធៀប • Full Control" : "Digital Invitations"}
            </div>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          <Link
            href="#top"
            className="text-sm font-semibold text-[#2D2A26] transition-colors hover:text-[#A67C2E]"
          >
            {copy.nav.home}
          </Link>

          <div
            className="relative"
            onMouseEnter={() => setCatOpen(true)}
            onMouseLeave={() => setCatOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCatOpen((v) => !v)}
              className="flex items-center gap-1 text-sm font-semibold text-[#2D2A26] transition-colors hover:text-[#A67C2E]"
            >
              {copy.nav.categories}
              <ChevronDown className="h-4 w-4 text-[#A67C2E]" />
            </button>
            {catOpen && (
              <div className="absolute left-0 top-full mt-2 w-80 rounded-2xl border border-[#E8E2D8] bg-white p-3 shadow-xl">
                <div className="mb-2 px-2 text-[11px] font-bold uppercase tracking-wider text-[#A67C2E]">
                  {lang === "km" ? "ជ្រើសរើសប្រភេទធៀប" : "BROWSE CATEGORIES"}
                </div>
                <div className="space-y-1">
                  {Object.entries(CATEGORY_META).map(([id, meta]) => (
                    <a
                      key={id}
                      href="#categories"
                      onClick={() => setCatOpen(false)}
                      className="block rounded-xl px-3 py-2 transition-colors hover:bg-[#FAF6EE]"
                    >
                      <div className="text-sm font-semibold text-[#2D2A26]">
                        {lang === "km" ? meta.nameKm : meta.nameEn}
                      </div>
                      <div className="text-xs text-[#6B6661]">
                        {lang === "km" ? meta.subKm : meta.subEn}
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <a
            href="#templates"
            className="text-sm font-semibold text-[#2D2A26] transition-colors hover:text-[#A67C2E]"
          >
            {copy.nav.templates}
          </a>
          <a
            href="#pricing"
            className="text-sm font-semibold text-[#2D2A26] transition-colors hover:text-[#A67C2E]"
          >
            {copy.nav.pricing}
          </a>
          <a
            href="#faq"
            className="text-sm font-semibold text-[#2D2A26] transition-colors hover:text-[#A67C2E]"
          >
            {copy.nav.faq}
          </a>
          <Link
            href="/invite/piseth-channary-wedding"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#A67C2E] hover:underline"
          >
            <Sparkles className="h-4 w-4" />
            {copy.nav.liveDemo}
          </Link>
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <button
            type="button"
            onClick={() => onChangeLang(lang === "en" ? "km" : "en")}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E2D8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#2D2A26] transition-colors hover:border-[#A67C2E]"
            title="Switch Language"
          >
            <Globe className="h-3.5 w-3.5 text-[#A67C2E]" />
            <span>{lang === "en" ? "ខ្មែរ (KM)" : "English (EN)"}</span>
          </button>

          <Link
            href="/admin"
            className="gold-gradient-btn inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-white shadow-sm transition-transform active:scale-95"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            {copy.nav.adminStudio}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => onChangeLang(lang === "en" ? "km" : "en")}
            className="rounded-full border border-[#E8E2D8] bg-white px-2.5 py-1 text-xs font-semibold text-[#2D2A26]"
          >
            {lang === "en" ? "ខ្មែរ" : "EN"}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="rounded-xl border border-[#E8E2D8] bg-white p-2 text-[#2D2A26]"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-[#E8E2D8] bg-[#FDFBF7] px-4 py-4 lg:hidden">
          <div className="flex flex-col space-y-2">
            <a
              href="#categories"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-[#2D2A26] hover:bg-[#F5EFE6]"
            >
              {copy.nav.categories}
            </a>
            <a
              href="#templates"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-[#2D2A26] hover:bg-[#F5EFE6]"
            >
              {copy.nav.templates}
            </a>
            <a
              href="#pricing"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-[#2D2A26] hover:bg-[#F5EFE6]"
            >
              {copy.nav.pricing}
            </a>
            <Link
              href="/invite/piseth-channary-wedding"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2 text-sm font-semibold text-[#A67C2E] hover:bg-[#F5EFE6]"
            >
              {copy.nav.liveDemo}
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileOpen(false)}
              className="gold-gradient-btn mt-2 inline-flex items-center justify-center gap-2 rounded-full px-4 py-2.5 text-sm font-bold text-white"
            >
              <SlidersHorizontal className="h-4 w-4" />
              {copy.nav.adminStudio}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
