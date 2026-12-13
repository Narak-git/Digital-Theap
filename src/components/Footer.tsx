import React from "react";
import Link from "next/link";
import { Language, SiteSettings } from "@/types/theap";
import { LotusLogo } from "./KhmerMotifs";
import { Mail, MapPin, Phone } from "lucide-react";

interface FooterProps {
  lang: Language;
  settings: SiteSettings;
}

export function Footer({ lang, settings }: FooterProps) {
  return (
    <footer className="border-t-2 border-[#A67C2E]/40 bg-[#F5EFE6]/70">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <LotusLogo className="h-9 w-9" />
              <div>
                <div className="text-base font-extrabold tracking-wider text-[#A67C2E]">
                  {settings.brandName}
                </div>
                <div className="text-xs font-medium text-[#6B6661]">
                  {settings.brandKm}
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#6B6661]">
              {lang === "km" ? settings.taglineKm : settings.taglineEn}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#2D2A26]">
              {lang === "km" ? "ប្រភេទធៀបអញ្ជើញ" : "Invitation Types"}
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#6B6661]">
              <li>
                <Link href="/invite/piseth-channary-wedding" className="hover:text-[#A67C2E]">
                  {lang === "km" ? "អាពាហ៍ពិពាហ៍ប្រពៃណី" : "Traditional Wedding"}
                </Link>
              </li>
              <li>
                <Link href="/invite/dara-sophia-modern" className="hover:text-[#A67C2E]">
                  {lang === "km" ? "អាពាហ៍ពិពាហ៍សម័យ" : "Modern Wedding"}
                </Link>
              </li>
              <li>
                <Link href="/invite/sokha-family-merit" className="hover:text-[#A67C2E]">
                  {lang === "km" ? "បុណ្យចម្រើនព្រះជន្ម និងបច្ច័យបួន" : "Merit & Longevity"}
                </Link>
              </li>
              <li>
                <Link href="/invite/vannak-new-home" className="hover:text-[#A67C2E]">
                  {lang === "km" ? "ឡើងគេហដ្ឋានថ្មី" : "House-Warming"}
                </Link>
              </li>
              <li>
                <Link href="/invite/aura-coffee-opening" className="hover:text-[#A67C2E]">
                  {lang === "km" ? "ពិធីសម្ពោធហាង" : "Grand Opening"}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#2D2A26]">
              {lang === "km" ? "តំណភ្ជាប់រហ័ស" : "Quick Links"}
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#6B6661]">
              <li>
                <a href="#templates" className="hover:text-[#A67C2E]">
                  {lang === "km" ? "គំរូធៀបទាំងអស់" : "All Templates"}
                </a>
              </li>
              <li>
                <a href="#pricing" className="hover:text-[#A67C2E]">
                  {lang === "km" ? "តម្លៃកញ្ចប់" : "Pricing Plans"}
                </a>
              </li>
              <li>
                <Link href="/admin" className="font-semibold text-[#A67C2E] hover:underline">
                  {lang === "km" ? "ផ្ទាំងគ្រប់គ្រងពេញលេញ (Admin)" : "Full-Control Studio"}
                </Link>
              </li>
              <li>
                <a href="#faq" className="hover:text-[#A67C2E]">
                  {lang === "km" ? "សំណួរញឹកញាប់" : "FAQ"}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-[#2D2A26]">
              {lang === "km" ? "ទំនាក់ទំនង" : "Contact Us"}
            </h4>
            <ul className="mt-3 space-y-2.5 text-sm text-[#6B6661]">
              <li className="flex items-start gap-2">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#A67C2E]" />
                <span>{settings.supportEmail}</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#A67C2E]" />
                <span>{settings.supportPhone}</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#A67C2E]" />
                <span>{lang === "km" ? settings.addressKm : settings.addressEn}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#E8E2D8] pt-6 text-xs text-[#6B6661] sm:flex-row">
          <div>
            © {new Date().getFullYear()} {settings.brandName}.{" "}
            {lang === "km"
              ? "រក្សាសិទ្ធិគ្រប់គ្រងពេញលេញដោយម្ចាស់កម្មវិធី។"
              : "Self-Hosted Full-Control Edition."}
          </div>
          <div className="flex items-center gap-4">
            <Link href="/admin" className="hover:text-[#A67C2E]">
              {lang === "km" ? "ការកំណត់ប្រព័ន្ធ" : "System Settings"}
            </Link>
            <a href="#top" className="hover:text-[#A67C2E]">
              {lang === "km" ? "ត្រឡប់ទៅខាងលើ ↑" : "Back to top ↑"}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
