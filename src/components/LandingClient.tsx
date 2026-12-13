"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  EventCategoryId,
  InvitationEvent,
  Language,
  PricingPlan,
  SiteSettings,
  TemplatePreset,
} from "@/types/theap";
import { CATEGORY_META, t } from "@/lib/i18n";
import { Navbar } from "./Navbar";
import { Footer } from "./Footer";
import { KbachCorner, KbachDivider, LotusLogo, ThemePalette } from "./KhmerMotifs";
import {
  ArrowRight,
  Calendar,
  Check,
  ChevronLeft,
  ChevronRight,
  Crown,
  ExternalLink,
  Heart,
  Image as ImageIcon,
  MapPin,
  Music,
  Pause,
  Play,
  QrCode,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Users,
  Wallet,
} from "lucide-react";

interface LandingClientProps {
  events: InvitationEvent[];
  templates: TemplatePreset[];
  plans: PricingPlan[];
  settings: SiteSettings;
  stats: {
    totalEvents: number;
    totalGuests: number;
    totalWishes: number;
  };
}

const FAQS = [
  {
    qEn: "What makes this Digital Theap platform 'Full Control'?",
    qKm: "តើប្រព័ន្ធ Digital Theap 'Full Control' នេះខុសពីវេបសាយធម្មតាយ៉ាងណា?",
    aEn: "Unlike subscription platforms with locked templates, you own 100% of the code and database. You can create unlimited events, customize every Khmer/English text, upload KHQR codes, import guests in bulk, scan QR passes at the entrance, and export all reports directly.",
    aKm: "ខុសពីគេហទំព័រដែលចាក់សោគំរូ និងគិតថ្លៃតាមកម្មវិធី ប្រព័ន្ធនេះផ្ដល់សិទ្ធិគ្រប់គ្រងពេញលេញ ១០០% ដល់អ្នក។ អ្នកអាចបង្កើតធៀបគ្មានដែនកំណត់ កែប្រែពាក្យពេចន៍ ដាក់ KHQR ផ្ទាល់ខ្លួន បញ្ចូលឈ្មោះភ្ញៀវច្រើននាក់ម្ដង និងស្កេន QR ចូលរួមដោយសេរី។",
  },
  {
    qEn: "Can guests see their own personalized name on the cover?",
    qKm: "តើភ្ញៀវអាចឃើញឈ្មោះផ្ទាល់ខ្លួនរបស់ពួកគាត់នៅលើគម្របធៀបបានទេ?",
    aEn: "Yes! Every guest you add in the Full-Control Studio automatically gets a unique personalized link (e.g., ?g=THEAP-...) and QR pass so their name appears right on the ceremonial cover before clicking Open.",
    aKm: "បាន! រាល់ភ្ញៀវដែលអ្នកបញ្ចូលក្នុងផ្ទាំងគ្រប់គ្រង នឹងទទួលបានតំណភ្ជាប់ផ្ទាល់ខ្លួន និងកូដ QR ដោយស្វ័យប្រវត្តិ ដើម្បីបង្ហាញឈ្មោះរបស់ពួកគាត់នៅលើគម្របធៀបយ៉ាងប្រណីត។",
  },
  {
    qEn: "Does it support KHQR / Bakong digital gifts (ចំណងដៃ)?",
    qKm: "តើមានប្រព័ន្ធទទួលចំណងដៃតាម KHQR / ធនាគារ និងកត់ត្រាបញ្ជីដែរឬទេ?",
    aEn: "Yes. You can configure your ABA, ACLEDA, or Bakong KHQR details per event, and track all received gifts in both USD ($) and KHR (៛) with CSV export.",
    aKm: "មាន! អ្នកអាចដាក់រូបភាព KHQR ឬលេខគណនី ABA/ACLEDA/Bakong ក្នុងធៀបនីមួយៗ ព្រមទាំងកត់ត្រាចំណងដៃទាំងប្រាក់ដុល្លារ ($) និងប្រាក់រៀល (៛) ជាមួយការទាញយករបាយការណ៍ CSV។",
  },
  {
    qEn: "Can I use it for Khmer Merit ceremonies (បុណ្យបច្ច័យបួន), Birthdays, or Grand Openings?",
    qKm: "តើអាចប្រើសម្រាប់ពិធីបុណ្យបច្ច័យបួន ខួបកំណើត ឬសម្ពោធហាងបានទេ?",
    aEn: "Yes. All 7 Cambodian event categories—Wedding, Engagement, Longevity & Merit (បុណ្យចម្រើនព្រះជន្ម និងបច្ច័យបួន), House-Warming, Wrist Tying, Birthday, and Grand Opening—are built in.",
    aKm: "បានទាំងអស់! ប្រព័ន្ធគាំទ្រគ្រប់ប្រភេទកម្មវិធីទាំង ៧ នៅកម្ពុជា រួមមាន អាពាហ៍ពិពាហ៍ ភ្ជាប់ពាក្យ បុណ្យចម្រើនព្រះជន្ម និងបច្ច័យបួន ឡើងគេហដ្ឋាន ចងដៃ ខួបកំណើត និងពិធីសម្ពោធហាង។",
  },
];

export function LandingClient({
  events,
  templates,
  plans,
  settings,
  stats,
}: LandingClientProps) {
  const [lang, setLang] = useState<Language>("en");
  const [slideIdx, setSlideIdx] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [activeCatFilter, setActiveCatFilter] = useState<EventCategoryId | "all">("all");
  const [activePlanCat, setActivePlanCat] = useState<EventCategoryId>("wedding");
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const copy = t(lang);
  const heroSlides = templates.slice(0, 4);
  const currentSlide = heroSlides[slideIdx] || templates[0];
  const slidePalette = ThemePalette(currentSlide.theme);
  const slideEvent =
    events.find((e) => e.slug === currentSlide.previewSlug) || events[0];

  useEffect(() => {
    if (!autoplay) return;
    const timer = setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % heroSlides.length);
    }, 5500);
    return () => clearInterval(timer);
  }, [autoplay, heroSlides.length]);

  const filteredTemplates =
    activeCatFilter === "all"
      ? templates
      : templates.filter((tpl) => tpl.category === activeCatFilter);

  const visiblePlans = plans.filter((p) => p.category === activePlanCat);

  return (
    <div id="top" className="min-h-screen bg-[#FDFBF7] text-[#2D2A26]">
      <Navbar lang={lang} onChangeLang={setLang} brandName={settings.brandName} />

      <section className="relative overflow-hidden bg-gradient-to-br from-[#FDFBF7] via-[#FAF3E6] to-[#F3E8D4] py-12 lg:py-20">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[#A67C2E]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#A67C2E]/10 blur-3xl" />

        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#E6D5B3] bg-white/80 px-3.5 py-1.5 text-xs font-bold tracking-wider text-[#A67C2E] shadow-xs">
                <Crown className="h-3.5 w-3.5" />
                {copy.hero.badge}
              </div>

              <div className="mt-5 flex items-center gap-2.5">
                <span className="rounded-lg bg-[#2D2A26] px-2.5 py-1 text-xs font-bold text-[#F5EFE6]">
                  {currentSlide.code}
                </span>
                <span className="text-xs font-bold uppercase tracking-widest text-[#A67C2E]">
                  {copy.hero.keyFeatures}
                </span>
              </div>

              <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#2D2A26] sm:text-5xl">
                {lang === "km" ? currentSlide.nameKm : currentSlide.nameEn}
              </h1>
              <p className="mt-3 max-w-xl text-base leading-relaxed text-[#6B6661]">
                {lang === "km" ? settings.taglineKm : settings.taglineEn}
              </p>

              <div className="mt-6 flex flex-wrap gap-2">
                {(lang === "km" ? currentSlide.featuresKm : currentSlide.featuresEn).map(
                  (feat) => (
                    <span
                      key={feat}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E2D8] bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-[#2D2A26] shadow-2xs"
                    >
                      <Check className="h-3.5 w-3.5 text-[#A67C2E]" />
                      {feat}
                    </span>
                  )
                )}
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href={`/invite/${currentSlide.previewSlug}`}
                  className="gold-gradient-btn inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold text-white shadow-md transition-transform hover:scale-[1.02]"
                >
                  <Sparkles className="h-4 w-4" />
                  {copy.hero.openDemo}
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  href="/admin"
                  className="inline-flex items-center gap-2 rounded-full border border-[#A67C2E]/40 bg-white px-6 py-3.5 text-sm font-bold text-[#2D2A26] shadow-xs transition-colors hover:border-[#A67C2E] hover:bg-[#FAF6EE]"
                >
                  <SlidersHorizontal className="h-4 w-4 text-[#A67C2E]" />
                  {copy.hero.openAdmin}
                </Link>
              </div>

              <div className="mt-8 flex items-center gap-4">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIdx((i) => (i - 1 + heroSlides.length) % heroSlides.length)
                    }
                    className="rounded-full border border-[#E8E2D8] bg-white p-2 text-[#2D2A26] hover:border-[#A67C2E]"
                    aria-label="Previous template"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIdx((i) => (i + 1) % heroSlides.length)}
                    className="rounded-full border border-[#E8E2D8] bg-white p-2 text-[#2D2A26] hover:border-[#A67C2E]"
                    aria-label="Next template"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setAutoplay((v) => !v)}
                    className="rounded-full border border-[#E8E2D8] bg-white p-2 text-[#A67C2E] hover:border-[#A67C2E]"
                    aria-label={autoplay ? "Pause slideshow" : "Play slideshow"}
                  >
                    {autoplay ? (
                      <Pause className="h-4 w-4" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-1.5">
                  {heroSlides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSlideIdx(idx)}
                      className={`h-1.5 rounded-full transition-all ${
                        idx === slideIdx ? "w-8 bg-[#A67C2E]" : "w-3 bg-[#D8CFC0]"
                      }`}
                      aria-label={`Slide ${idx + 1}`}
                    />
                  ))}
                </div>

                <span className="text-xs font-bold tracking-widest text-[#6B6661]">
                  0{slideIdx + 1} / 0{heroSlides.length}
                </span>
              </div>
            </div>

            <div className="relative flex items-center justify-center py-6 lg:col-span-6">
              <div className="relative flex h-[430px] w-full max-w-[520px] items-center justify-center">
                <div
                  className={`animate-float-slow absolute left-0 top-10 hidden w-48 rounded-[28px] border-4 border-[#2D2A26] bg-gradient-to-b ${slidePalette.bgGradient} p-3 shadow-xl sm:block`}
                  style={{ height: "350px" }}
                >
                  <div className="flex h-full flex-col items-center justify-between rounded-[20px] border border-[#A67C2E]/30 bg-white/70 p-3 text-center">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-[#A67C2E]">
                      Save The Date
                    </div>
                    <div>
                      <LotusLogo className="mx-auto h-10 w-10" />
                      <div className="font-serif-display mt-2 text-2xl font-bold text-[#2D2A26]">
                        {slideEvent?.monogram || "P & C"}
                      </div>
                      <div className="mt-1 text-[11px] font-medium text-[#6B6661]">
                        {lang === "km"
                          ? slideEvent?.displayDateKm
                          : slideEvent?.displayDateEn}
                      </div>
                    </div>
                    <div className="w-full rounded-xl bg-[#FAF6EE] px-2 py-2 text-[10px] font-semibold text-[#A67C2E]">
                      {lang === "km" ? slideEvent?.venueNameKm : slideEvent?.venueNameEn}
                    </div>
                  </div>
                </div>

                <div
                  className={`absolute right-0 top-10 hidden w-48 rounded-[28px] border-4 border-[#2D2A26] bg-gradient-to-b ${slidePalette.bgGradient} p-3 shadow-xl sm:block`}
                  style={{ height: "350px" }}
                >
                  <div className="flex h-full flex-col justify-between rounded-[20px] border border-[#A67C2E]/30 bg-white/85 p-3">
                    <div className="text-center">
                      <div className="text-[10px] font-bold uppercase tracking-wider text-[#A67C2E]">
                        {lang === "km" ? "សិរីមង្គល" : "Invitation"}
                      </div>
                      <div className="mt-1 text-xs font-bold text-[#2D2A26]">
                        {lang === "km" ? slideEvent?.titleKm : slideEvent?.titleEn}
                      </div>
                      <KbachDivider className="my-2 h-3 w-28 mx-auto" />
                      <p className="line-clamp-4 text-[10px] leading-relaxed text-[#6B6661]">
                        {lang === "km" ? slideEvent?.greetingKm : slideEvent?.greetingEn}
                      </p>
                    </div>
                    <div className="grid grid-cols-3 gap-1.5 border-t border-[#E8E2D8] pt-2 text-center text-[9px] font-semibold text-[#6B6661]">
                      <div className="flex flex-col items-center gap-0.5">
                        <Calendar className="h-3.5 w-3.5 text-[#A67C2E]" />
                        Agenda
                      </div>
                      <div className="flex flex-col items-center gap-0.5">
                        <MapPin className="h-3.5 w-3.5 text-[#A67C2E]" />
                        Map
                      </div>
                      <div className="flex flex-col items-center gap-0.5">
                        <QrCode className="h-3.5 w-3.5 text-[#A67C2E]" />
                        KHQR
                      </div>
                    </div>
                  </div>
                </div>

                <div
                  className={`relative z-10 w-60 rounded-[34px] border-[5px] border-[#2D2A26] bg-gradient-to-b ${slidePalette.bgGradient} p-3 shadow-2xl`}
                  style={{ height: "415px" }}
                >
                  <div className="relative flex h-full flex-col items-center justify-between overflow-hidden rounded-[24px] border border-[#A67C2E]/45 bg-white/80 p-4 text-center">
                    <KbachCorner
                      color={currentSlide.accentColor}
                      className="pointer-events-none absolute left-1 top-1 h-10 w-10"
                    />
                    <KbachCorner
                      color={currentSlide.accentColor}
                      className="pointer-events-none absolute right-1 top-1 h-10 w-10 rotate-90"
                    />

                    <div className="flex w-full items-center justify-between text-[10px] text-[#6B6661]">
                      <span className="rounded-full bg-white px-2 py-0.5 font-bold text-[#A67C2E] shadow-2xs">
                        {currentSlide.code}
                      </span>
                      <div className="flex items-center gap-1">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white shadow-2xs">
                          <Music className="h-3 w-3 text-[#A67C2E]" />
                        </span>
                        <span className="rounded-full bg-white px-2 py-0.5 font-bold shadow-2xs">
                          {lang === "km" ? "KH" : "EN"}
                        </span>
                      </div>
                    </div>

                    <div className="my-auto">
                      <LotusLogo className="mx-auto h-12 w-12" />
                      <div
                        className="font-serif-display mt-2 text-3xl font-bold"
                        style={{ color: currentSlide.accentColor }}
                      >
                        {slideEvent?.monogram || "P & C"}
                      </div>
                      <div className="mt-2 text-[11px] font-bold text-[#2D2A26]">
                        {lang === "km"
                          ? slideEvent?.hostPrimaryKm
                          : slideEvent?.hostPrimaryEn}
                        {slideEvent?.hostSecondaryEn && (
                          <>
                            <span className="mx-1 text-[#A67C2E]">&</span>
                            {lang === "km"
                              ? slideEvent?.hostSecondaryKm
                              : slideEvent?.hostSecondaryEn}
                          </>
                        )}
                      </div>
                      <div className="mt-3 rounded-xl border border-[#E6D5B3] bg-[#FDFBF7] px-3 py-2">
                        <div className="text-[9px] font-bold uppercase tracking-wider text-[#A67C2E]">
                          {copy.invite.honoredGuest}
                        </div>
                        <div className="mt-0.5 text-xs font-semibold text-[#2D2A26]">
                          {lang === "km"
                            ? "លោក សុខ វិបុល និងភរិយា"
                            : "Mr. Sok Vibol & Spouse"}
                        </div>
                      </div>
                    </div>

                    <Link
                      href={`/invite/${currentSlide.previewSlug}?g=THEAP-PC-VIP01`}
                      className="gold-gradient-btn animate-pulse-gold inline-flex items-center gap-1.5 rounded-full px-5 py-2 text-xs font-bold text-white shadow-md"
                    >
                      <Play className="h-3 w-3 fill-white" />
                      {copy.invite.openCard}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="categories" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-[#2D2A26] sm:text-4xl">
            {copy.sections.categoriesTitle}
          </h2>
          <KbachDivider className="mt-3 h-5 w-44 mx-auto" />
          <p className="mx-auto mt-3 max-w-2xl text-sm text-[#6B6661] sm:text-base">
            {copy.sections.categoriesSub}
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {(Object.keys(CATEGORY_META) as EventCategoryId[]).map((catId) => {
            const meta = CATEGORY_META[catId];
            const matchingEvent = events.find((e) => e.category === catId) || events[0];
            return (
              <div
                key={catId}
                className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#E8E2D8] bg-white p-5 shadow-xs transition-all hover:-translate-y-1 hover:border-[#A67C2E]/60 hover:shadow-lg"
              >
                <div>
                  <div
                    className="inline-flex h-10 w-10 items-center justify-center rounded-2xl text-white shadow-xs"
                    style={{ backgroundColor: meta.badgeColor }}
                  >
                    <Heart className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-[#2D2A26]">
                    {lang === "km" ? meta.nameKm : meta.nameEn}
                  </h3>
                  <p className="mt-1 text-xs text-[#6B6661]">
                    {lang === "km" ? meta.subKm : meta.subEn}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-[#F3EFE8] pt-3">
                  <Link
                    href={`/invite/${matchingEvent.slug}`}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#A67C2E] hover:underline"
                  >
                    {lang === "km" ? "មើលគំរូ" : "Open Demo"}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setActiveCatFilter(catId);
                      document.getElementById("templates")?.scrollIntoView({ behavior: "smooth" });
                    }}
                    className="rounded-full bg-[#FAF6EE] px-3 py-1 text-[11px] font-semibold text-[#2D2A26] hover:bg-[#EFE4CF]"
                  >
                    {lang === "km" ? "ជ្រើសរើស" : "Filter"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section
        id="templates"
        className="border-y border-[#E8E2D8] bg-khmer-damask py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#A67C2E]">
                100% UNLOCKED TEMPLATES
              </span>
              <h2 className="mt-1 text-2xl font-extrabold text-[#2D2A26] sm:text-4xl">
                {copy.sections.templatesTitle}
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#6B6661]">
                {copy.sections.templatesSub}
              </p>
            </div>
            <Link
              href="/admin"
              className="gold-gradient-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-white shadow-sm"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {lang === "km" ? "បង្កើតធៀបថ្មី" : "Create New Theap"}
            </Link>
          </div>

          <div className="mt-7 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveCatFilter("all")}
              className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                activeCatFilter === "all"
                  ? "bg-[#A67C2E] text-white"
                  : "border border-[#E8E2D8] bg-white text-[#2D2A26] hover:border-[#A67C2E]"
              }`}
            >
              {lang === "km" ? "ទាំងអស់" : "All Designs"} ({templates.length})
            </button>
            {(Object.keys(CATEGORY_META) as EventCategoryId[]).map((catId) => (
              <button
                key={catId}
                type="button"
                onClick={() => setActiveCatFilter(catId)}
                className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                  activeCatFilter === catId
                    ? "bg-[#A67C2E] text-white"
                    : "border border-[#E8E2D8] bg-white text-[#2D2A26] hover:border-[#A67C2E]"
                }`}
              >
                {lang === "km"
                  ? CATEGORY_META[catId].nameKm
                  : CATEGORY_META[catId].nameEn}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredTemplates.map((tpl) => {
              const pal = ThemePalette(tpl.theme);
              const linkedEvent = events.find((e) => e.slug === tpl.previewSlug);
              return (
                <div
                  key={tpl.id}
                  className="overflow-hidden rounded-3xl border border-[#E8E2D8] bg-white shadow-sm transition-all hover:shadow-xl"
                >
                  <div
                    className={`relative flex h-48 flex-col items-center justify-center bg-gradient-to-br ${pal.bgGradient} p-6 text-center`}
                  >
                    <KbachCorner
                      color={tpl.accentColor}
                      className="absolute left-2 top-2 h-10 w-10"
                    />
                    <KbachCorner
                      color={tpl.accentColor}
                      className="absolute right-2 top-2 h-10 w-10 rotate-90"
                    />
                    <span className="rounded-full bg-white/90 px-3 py-0.5 text-[10px] font-bold uppercase tracking-widest text-[#2D2A26] shadow-2xs">
                      {tpl.code} • {tpl.styleTag}
                    </span>
                    <LotusLogo className="mt-3 h-11 w-11" />
                    <div
                      className="font-serif-display mt-2 text-2xl font-bold"
                      style={{ color: tpl.accentColor }}
                    >
                      {linkedEvent?.monogram || tpl.code}
                    </div>
                  </div>

                  <div className="p-5">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-[#2D2A26]">
                        {lang === "km" ? tpl.nameKm : tpl.nameEn}
                      </h3>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${pal.badgeBg}`}
                      >
                        {lang === "km"
                          ? CATEGORY_META[tpl.category].nameKm
                          : CATEGORY_META[tpl.category].nameEn}
                      </span>
                    </div>

                    <ul className="mt-4 grid grid-cols-2 gap-1.5 text-xs text-[#6B6661]">
                      {(lang === "km" ? tpl.featuresKm : tpl.featuresEn)
                        .slice(0, 4)
                        .map((f) => (
                          <li key={f} className="flex items-center gap-1.5">
                            <Check className="h-3.5 w-3.5 shrink-0 text-[#A67C2E]" />
                            <span className="truncate">{f}</span>
                          </li>
                        ))}
                    </ul>

                    <div className="mt-5 flex items-center gap-2.5">
                      <Link
                        href={`/invite/${tpl.previewSlug}`}
                        className="gold-gradient-btn flex-1 rounded-full py-2.5 text-center text-xs font-bold text-white shadow-xs"
                      >
                        {lang === "km" ? "បើកមើលផ្ទាល់" : "Live Preview"}
                      </Link>
                      <Link
                        href={`/admin?template=${tpl.id}`}
                        className="flex-1 rounded-full border border-[#E8E2D8] bg-[#FAF6EE] py-2.5 text-center text-xs font-bold text-[#2D2A26] hover:border-[#A67C2E]"
                      >
                        {lang === "km" ? "ប្រើគំរូនេះ" : "Customize"}
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}

            {filteredTemplates.length === 0 && (
              <div className="col-span-full rounded-3xl border border-dashed border-[#D8CFC0] bg-white/80 p-10 text-center">
                <p className="text-sm text-[#6B6661]">
                  {lang === "km"
                    ? "អ្នកអាចបង្កើតគំរូសម្រាប់ប្រភេទកម្មវិធីនេះភ្លាមៗនៅក្នុងផ្ទាំងគ្រប់គ្រង!"
                    : "Create a custom invitation for this category directly in the Full-Control Studio!"}
                </p>
                <Link
                  href="/admin"
                  className="gold-gradient-btn mt-4 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-white"
                >
                  {copy.nav.adminStudio}
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-6 rounded-3xl border border-[#E8E2D8] bg-white p-8 shadow-sm lg:grid-cols-4">
          <div className="flex items-start gap-3.5">
            <div className="rounded-2xl bg-[#FAF6EE] p-3 text-[#A67C2E]">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#2D2A26]">
                {lang === "km" ? "គ្រប់គ្រងភ្ញៀវ និង RSVP" : "Guest Import & RSVP"}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#6B6661]">
                {lang === "km"
                  ? "បញ្ចូលឈ្មោះភ្ញៀវច្រើននាក់ម្ដង និងផ្ញើតំណភ្ជាប់ផ្ទាល់ខ្លួន។"
                  : "Bulk import guest lists, generate personal URLs, and track RSVPs."}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="rounded-2xl bg-[#FAF6EE] p-3 text-[#A67C2E]">
              <QrCode className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#2D2A26]">
                {lang === "km" ? "ស្កេន QR ចូលរួមកម្មវិធី" : "QR Entrance Check-In"}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#6B6661]">
                {lang === "km"
                  ? "ភ្ញៀវម្នាក់ៗមាន QR Code ផ្ទាល់ខ្លួនសម្រាប់ស្កេននៅតុទទួលភ្ញៀវ។"
                  : "Unique QR passes per guest with instant reception check-in."}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="rounded-2xl bg-[#FAF6EE] p-3 text-[#A67C2E]">
              <Wallet className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#2D2A26]">
                {lang === "km" ? "ចំណងដៃ KHQR & របាយការណ៍" : "KHQR & Gift Ledger"}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#6B6661]">
                {lang === "km"
                  ? "គាំទ្រប្រាក់ដុល្លារ ($) និងប្រាក់រៀល (៛) ជាមួយការទាញយក CSV។"
                  : "Dual USD/KHR gift tracking with KHQR display and CSV export."}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3.5">
            <div className="rounded-2xl bg-[#FAF6EE] p-3 text-[#A67C2E]">
              <ImageIcon className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#2D2A26]">
                {lang === "km" ? "មើលការកែសម្រួលផ្ទាល់" : "Live Card Studio"}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-[#6B6661]">
                {lang === "km"
                  ? "កែពាក្យពេចន៍ ពេលវេលា ផែនទី និងរូបភាព ដោយឃើញលទ្ធផលភ្លាមៗ។"
                  : "Edit bilingual text, schedule, photos, and maps with instant preview."}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-[#2D2A26] sm:text-4xl">
            {copy.sections.pricingTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#6B6661]">
            {copy.sections.pricingSub}
          </p>

          <div className="mt-6 inline-flex rounded-full border border-[#E8E2D8] bg-white p-1">
            {(["wedding", "merit"] as EventCategoryId[]).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActivePlanCat(cat)}
                className={`rounded-full px-5 py-2 text-xs font-bold transition-colors ${
                  activePlanCat === cat
                    ? "bg-[#A67C2E] text-white"
                    : "text-[#6B6661] hover:text-[#2D2A26]"
                }`}
              >
                {lang === "km" ? CATEGORY_META[cat].nameKm : CATEGORY_META[cat].nameEn}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visiblePlans.map((plan) => (
            <div
              key={plan.id}
              className={`relative flex flex-col justify-between rounded-3xl border p-7 transition-all ${
                plan.popular
                  ? "border-[#A67C2E] bg-white shadow-xl ring-2 ring-[#A67C2E]/15"
                  : "border-[#E8E2D8] bg-white/90 shadow-xs"
              }`}
            >
              {plan.popular && (
                <span className="absolute -top-3 right-6 rounded-full bg-[#A67C2E] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
                  {lang === "km" ? "ពេញនិយម" : "Popular"}
                </span>
              )}
              <div>
                <h3 className="text-lg font-extrabold text-[#2D2A26]">
                  {lang === "km" ? plan.nameKm : plan.nameEn}
                </h3>
                <p className="mt-1 text-xs text-[#6B6661]">
                  {lang === "km" ? plan.descriptionKm : plan.descriptionEn}
                </p>
                <div className="mt-5 flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold text-[#A67C2E]">
                    ${plan.priceUsd}
                  </span>
                  <span className="text-xs font-medium text-[#6B6661]">
                    / {lang === "km" ? "ម្ដង" : "one-time"}
                  </span>
                </div>

                <ul className="mt-6 space-y-2.5 text-sm text-[#2D2A26]">
                  {(lang === "km" ? plan.featuresKm : plan.featuresEn).map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#A67C2E]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Link
                href="/admin"
                className={`mt-7 block rounded-full py-3 text-center text-xs font-bold transition-colors ${
                  plan.popular
                    ? "gold-gradient-btn text-white"
                    : "border border-[#E8E2D8] bg-[#FAF6EE] text-[#2D2A26] hover:border-[#A67C2E]"
                }`}
              >
                {lang === "km" ? "បើកប្រើក្នុង Studio" : "Launch in Full-Control Studio"}
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-12 grid gap-4 rounded-3xl border border-[#E8E2D8] bg-[#FAF6EE] p-6 text-center sm:grid-cols-3">
          <div>
            <div className="text-3xl font-extrabold text-[#A67C2E]">
              {stats.totalEvents}+
            </div>
            <div className="mt-1 text-xs font-semibold text-[#6B6661]">
              {lang === "km" ? "កម្មវិធីធៀបឌីជីថល" : "Active Digital Events"}
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-[#A67C2E]">
              {stats.totalGuests}+
            </div>
            <div className="mt-1 text-xs font-semibold text-[#6B6661]">
              {lang === "km" ? "ភ្ញៀវ និងលេខកូដ QR" : "Registered Guests & QR Passes"}
            </div>
          </div>
          <div>
            <div className="text-3xl font-extrabold text-[#A67C2E]">
              {stats.totalWishes}+
            </div>
            <div className="mt-1 text-xs font-semibold text-[#6B6661]">
              {lang === "km" ? "សារជូនពរពីភ្ញៀវ" : "Warm Guest Blessings"}
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
        <div className="text-center">
          <h2 className="text-2xl font-extrabold text-[#2D2A26] sm:text-3xl">
            {copy.sections.faqTitle}
          </h2>
          <KbachDivider className="mt-3 h-5 w-40 mx-auto" />
        </div>

        <div className="mt-8 space-y-3">
          {FAQS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={item.qEn}
                className="overflow-hidden rounded-2xl border border-[#E8E2D8] bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between px-5 py-4 text-left text-sm font-bold text-[#2D2A26]"
                >
                  <span>{lang === "km" ? item.qKm : item.qEn}</span>
                  <span className="ml-4 text-lg text-[#A67C2E]">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>
                {isOpen && (
                  <div className="border-t border-[#F3EFE8] px-5 py-4 text-sm leading-relaxed text-[#6B6661]">
                    {lang === "km" ? item.aKm : item.aEn}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="bg-khmer-damask relative overflow-hidden rounded-3xl border border-[#E6D5B3] px-6 py-12 text-center shadow-sm sm:px-12">
          <ShieldCheck className="mx-auto h-10 w-10 text-[#A67C2E]" />
          <h2 className="mt-3 text-2xl font-extrabold text-[#2D2A26] sm:text-3xl">
            {copy.sections.helpTitle}
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#6B6661]">
            {copy.sections.helpSub}
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/admin"
              className="gold-gradient-btn inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold text-white shadow-md"
            >
              <SlidersHorizontal className="h-4 w-4" />
              {copy.hero.openAdmin}
            </Link>
            <Link
              href="/invite/piseth-channary-wedding"
              className="inline-flex items-center gap-2 rounded-full border border-[#A67C2E]/40 bg-white px-6 py-3 text-sm font-bold text-[#2D2A26] hover:border-[#A67C2E]"
            >
              <Sparkles className="h-4 w-4 text-[#A67C2E]" />
              {copy.hero.openDemo}
            </Link>
          </div>
        </div>
      </section>

      <Footer lang={lang} settings={settings} />
    </div>
  );
}
