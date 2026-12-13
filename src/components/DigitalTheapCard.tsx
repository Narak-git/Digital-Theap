"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  CurrencyCode,
  GiftMethod,
  Guest,
  InvitationEvent,
  Language,
  RsvpStatus,
  Wish,
} from "@/types/theap";
import { CATEGORY_META, t } from "@/lib/i18n";
import { KbachCorner, KbachDivider, LotusLogo, ThemePalette } from "./KhmerMotifs";
import { QrCodeBox } from "./QrCodeBox";
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  Gift,
  Heart,
  Image as ImageIcon,
  MapPin,
  MessageSquareHeart,
  Pause,
  Play,
  QrCode,
  Send,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

interface DigitalTheapCardProps {
  event: InvitationEvent;
  initialWishes: Wish[];
  matchedGuest?: Guest | null;
  guestNameQuery?: string;
  previewMode?: boolean;
}

export function DigitalTheapCard({
  event,
  initialWishes,
  matchedGuest = null,
  guestNameQuery = "",
  previewMode = false,
}: DigitalTheapCardProps) {
  const [lang, setLang] = useState<Language>("km");
  const [opened, setOpened] = useState(previewMode);
  const [musicPlaying, setMusicPlaying] = useState(false);
  const [autoScrolling, setAutoScrolling] = useState(false);
  const [wishes, setWishes] = useState<Wish[]>(initialWishes);
  const [lightboxImg, setLightboxImg] = useState<string | null>(null);

  const [countdown, setCountdown] = useState({ days: 0, hours: 0, mins: 0, secs: 0 });

  const [rsvpName, setRsvpName] = useState(matchedGuest?.name || guestNameQuery || "");
  const [rsvpPhone, setRsvpPhone] = useState(matchedGuest?.phone || "");
  const [rsvpStatus, setRsvpStatus] = useState<RsvpStatus>(
    matchedGuest?.rsvpStatus === "declined" ? "declined" : "attending"
  );
  const [rsvpPax, setRsvpPax] = useState(matchedGuest?.pax || 1);
  const [rsvpNote, setRsvpNote] = useState(matchedGuest?.note || "");
  const [rsvpSaving, setRsvpSaving] = useState(false);
  const [rsvpResultGuest, setRsvpResultGuest] = useState<Guest | null>(matchedGuest);
  const [rsvpDone, setRsvpDone] = useState(false);

  const [wishName, setWishName] = useState(matchedGuest?.name || guestNameQuery || "");
  const [wishMsg, setWishMsg] = useState("");
  const [wishSending, setWishSending] = useState(false);
  const [wishDone, setWishDone] = useState(false);

  const [giftName, setGiftName] = useState(matchedGuest?.name || guestNameQuery || "");
  const [giftAmount, setGiftAmount] = useState("50");
  const [giftCurrency, setGiftCurrency] = useState<CurrencyCode>("USD");
  const [giftMethod, setGiftMethod] = useState<GiftMethod>("KHQR");
  const [giftSending, setGiftSending] = useState(false);
  const [giftDone, setGiftDone] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthIntervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);

  const copy = t(lang);
  const palette = ThemePalette(event.theme);
  const accent = event.accentColor || palette.accent;
  const displayGuestName =
    rsvpResultGuest?.name || matchedGuest?.name || guestNameQuery || "";

  useEffect(() => {
    const updateTimer = () => {
      const target = new Date(event.eventDateISO).getTime();
      const diff = Math.max(0, target - Date.now());
      setCountdown({
        days: Math.floor(diff / (1000 * 60 * 60 * 24)),
        hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
        mins: Math.floor((diff / (1000 * 60)) % 60),
        secs: Math.floor((diff / 1000) % 60),
      });
    };
    updateTimer();
    const id = setInterval(updateTimer, 1000);
    return () => clearInterval(id);
  }, [event.eventDateISO]);

  const stopSynth = () => {
    if (synthIntervalRef.current) {
      clearInterval(synthIntervalRef.current);
      synthIntervalRef.current = null;
    }
  };

  const startMusic = () => {
    if (event.musicUrl) {
      if (!audioRef.current) {
        audioRef.current = new Audio(event.musicUrl);
        audioRef.current.loop = true;
      }
      audioRef.current.play().catch(() => {});
      setMusicPlaying(true);
      return;
    }
    try {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioCtxRef.current) {
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === "suspended") ctx.resume();

      const pentatonic = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
      let step = 0;
      const playNote = () => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = pentatonic[step % pentatonic.length];
        step = (step + 2) % pentatonic.length;
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.045, ctx.currentTime + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0005, ctx.currentTime + 1.8);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 1.85);
      };
      playNote();
      stopSynth();
      synthIntervalRef.current = setInterval(playNote, 1900);
      setMusicPlaying(true);
    } catch {
      setMusicPlaying(false);
    }
  };

  const toggleMusic = () => {
    if (musicPlaying) {
      audioRef.current?.pause();
      stopSynth();
      setMusicPlaying(false);
    } else {
      startMusic();
    }
  };

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      stopSynth();
    };
  }, []);

  useEffect(() => {
    if (!autoScrolling || !opened) return;
    const id = setInterval(() => {
      if (previewMode && scrollContainerRef.current) {
        scrollContainerRef.current.scrollBy({ top: 1, behavior: "auto" });
      } else {
        window.scrollBy({ top: 1, behavior: "auto" });
      }
    }, 35);
    return () => clearInterval(id);
  }, [autoScrolling, opened, previewMode]);

  const handleOpenEnvelope = () => {
    setOpened(true);
    if (!musicPlaying && !previewMode) {
      startMusic();
    }
  };

  const handleSubmitRsvp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim()) return;
    setRsvpSaving(true);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventSlug: event.slug,
          guestToken: rsvpResultGuest?.qrToken || matchedGuest?.qrToken,
          name: rsvpName,
          phone: rsvpPhone,
          rsvpStatus,
          pax: rsvpPax,
          note: rsvpNote,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { guest: Guest };
        setRsvpResultGuest(data.guest);
        setRsvpDone(true);
      }
    } finally {
      setRsvpSaving(false);
    }
  };

  const handleSubmitWish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!wishName.trim() || !wishMsg.trim()) return;
    setWishSending(true);
    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventSlug: event.slug,
          guestName: wishName,
          message: wishMsg,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { wish: Wish };
        setWishes((prev) => [data.wish, ...prev]);
        setWishMsg("");
        setWishDone(true);
        setTimeout(() => setWishDone(false), 3500);
      }
    } finally {
      setWishSending(false);
    }
  };

  const handleSubmitGift = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!giftName.trim() || !Number(giftAmount)) return;
    setGiftSending(true);
    try {
      const res = await fetch("/api/gifts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          eventSlug: event.slug,
          guestName: giftName,
          amount: Number(giftAmount),
          currency: giftCurrency,
          method: giftMethod,
          note: "Submitted via Digital Theap card",
        }),
      });
      if (res.ok) {
        setGiftDone(true);
        setTimeout(() => setGiftDone(false), 4000);
      }
    } finally {
      setGiftSending(false);
    }
  };

  const catMeta = CATEGORY_META[event.category];

  return (
    <div
      className={
        previewMode
          ? "h-full w-full overflow-y-auto bg-[#FDFBF7]"
          : "min-h-screen bg-[#201C17] py-0 sm:py-6"
      }
      ref={scrollContainerRef}
    >
      <div
        className={`relative mx-auto overflow-hidden bg-gradient-to-b ${palette.bgGradient} ${
          previewMode
            ? "min-h-full w-full"
            : "min-h-screen w-full max-w-[440px] sm:min-h-[820px] sm:rounded-[36px] sm:border-[6px] sm:border-[#3A3228] sm:shadow-2xl"
        }`}
      >
        <div className="sticky top-0 z-30 flex items-center justify-between bg-gradient-to-b from-black/25 via-black/10 to-transparent px-4 py-3 backdrop-blur-[2px]">
          {!previewMode ? (
            <Link
              href="/"
              className="inline-flex items-center gap-1 rounded-full bg-white/90 px-3 py-1.5 text-[11px] font-bold text-[#2D2A26] shadow-sm"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#A67C2E]" />
              {lang === "km" ? "ទំព័រដើម" : "Home"}
            </Link>
          ) : (
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold text-[#A67C2E]">
              LIVE PREVIEW
            </span>
          )}

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={toggleMusic}
              className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#A67C2E] shadow-sm"
              title={event.musicTitle || "Toggle Music"}
            >
              {musicPlaying ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>
            {opened && (
              <button
                type="button"
                onClick={() => setAutoScrolling((v) => !v)}
                className={`flex h-8 w-8 items-center justify-center rounded-full shadow-sm ${
                  autoScrolling
                    ? "bg-[#A67C2E] text-white"
                    : "bg-white/90 text-[#2D2A26]"
                }`}
                title="Auto-scroll"
              >
                {autoScrolling ? (
                  <Pause className="h-3.5 w-3.5" />
                ) : (
                  <Play className="h-3.5 w-3.5" />
                )}
              </button>
            )}
            <button
              type="button"
              onClick={() => setLang(lang === "km" ? "en" : "km")}
              className="rounded-full bg-white/90 px-2.5 py-1.5 text-[11px] font-bold text-[#2D2A26] shadow-sm"
            >
              {lang === "km" ? "EN" : "ខ្មែរ"}
            </button>
            {!previewMode && (
              <Link
                href={`/admin?slug=${event.slug}`}
                className="flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#2D2A26] shadow-sm"
                title="Edit in Full-Control Studio"
              >
                <SlidersHorizontal className="h-3.5 w-3.5 text-[#A67C2E]" />
              </Link>
            )}
          </div>
        </div>

        {!opened ? (
          <div className="relative flex min-h-[760px] flex-col items-center justify-between px-6 pb-12 pt-6 text-center">
            <KbachCorner
              color={accent}
              className="pointer-events-none absolute left-3 top-14 h-16 w-16"
            />
            <KbachCorner
              color={accent}
              className="pointer-events-none absolute right-3 top-14 h-16 w-16 rotate-90"
            />
            <KbachCorner
              color={accent}
              className="pointer-events-none absolute bottom-4 left-3 h-16 w-16 -rotate-90"
            />
            <KbachCorner
              color={accent}
              className="pointer-events-none absolute bottom-4 right-3 h-16 w-16 rotate-180"
            />

            <div className="mt-4">
              <span
                className="inline-block rounded-full border bg-white/80 px-4 py-1 text-[11px] font-bold uppercase tracking-widest shadow-2xs"
                style={{ borderColor: `${accent}55`, color: accent }}
              >
                {lang === "km" ? catMeta.nameKm : catMeta.nameEn}
              </span>
            </div>

            <div className="my-auto w-full max-w-xs space-y-4">
              {event.coverImageUrl ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={event.coverImageUrl}
                  alt={event.titleEn}
                  className="mx-auto h-36 w-36 rounded-full border-4 border-white object-cover shadow-lg"
                />
              ) : (
                <LotusLogo className="mx-auto h-16 w-16" />
              )}

              <div
                className="font-serif-display text-4xl font-bold tracking-wide"
                style={{ color: accent }}
              >
                {event.monogram}
              </div>

              <h1 className="text-xl font-extrabold text-[#2D2A26]">
                {lang === "km" ? event.titleKm : event.titleEn}
              </h1>

              <p className="text-xs font-medium text-[#6B6661]">
                {lang === "km" ? event.displayDateKm : event.displayDateEn}
              </p>

              <div className="mt-4 rounded-2xl border border-[#E6D5B3] bg-white/90 px-5 py-4 shadow-sm">
                <div
                  className="text-[11px] font-bold uppercase tracking-widest"
                  style={{ color: accent }}
                >
                  {copy.invite.honoredGuest}
                </div>
                <div className="mt-1 text-base font-extrabold text-[#2D2A26]">
                  {displayGuestName ||
                    (lang === "km"
                      ? "ភ្ញៀវកិត្តិយសដ៏ឧត្ដុង្គឧត្ដម"
                      : "Dearest Honored Guest")}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={handleOpenEnvelope}
                className="gold-gradient-btn animate-pulse-gold inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-sm font-bold text-white shadow-xl transition-transform hover:scale-105"
              >
                <Play className="h-4 w-4 fill-white" />
                {copy.invite.openCard}
              </button>
              <p className="text-[11px] text-[#6B6661]">
                {lang === "km"
                  ? "ចុចដើម្បីបើកធៀប និងបើកភ្លេងកំដរ"
                  : "Tap to open card & ceremonial audio"}
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-6 px-4 pb-24 pt-3">
            <section
              className={`relative overflow-hidden rounded-3xl border ${palette.border} ${palette.cardBg} p-6 text-center shadow-sm`}
            >
              <KbachCorner
                color={accent}
                className="pointer-events-none absolute left-1.5 top-1.5 h-10 w-10"
              />
              <KbachCorner
                color={accent}
                className="pointer-events-none absolute right-1.5 top-1.5 h-10 w-10 rotate-90"
              />
              <LotusLogo className="mx-auto h-12 w-12" />
              <div
                className="mt-2 text-xs font-bold uppercase tracking-widest"
                style={{ color: accent }}
              >
                {copy.invite.saveTheDate}
              </div>
              <div
                className="font-serif-display mt-2 text-4xl font-bold"
                style={{ color: accent }}
              >
                {event.monogram}
              </div>
              <h1 className="mt-2 text-xl font-extrabold text-[#2D2A26]">
                {lang === "km" ? event.titleKm : event.titleEn}
              </h1>
              {displayGuestName && (
                <div className="mt-3 inline-block rounded-full bg-[#FAF6EE] px-4 py-1 text-xs font-bold text-[#A67C2E]">
                  {copy.invite.honoredGuest}: {displayGuestName}
                </div>
              )}

              <div className="mt-5 grid grid-cols-4 gap-2">
                {[
                  { val: countdown.days, label: copy.invite.days },
                  { val: countdown.hours, label: copy.invite.hours },
                  { val: countdown.mins, label: copy.invite.mins },
                  { val: countdown.secs, label: copy.invite.secs },
                ].map((c) => (
                  <div
                    key={c.label}
                    className="rounded-2xl border border-[#E8E2D8] bg-[#FDFBF7] py-2.5"
                  >
                    <div
                      className="text-xl font-extrabold"
                      style={{ color: accent }}
                    >
                      {String(c.val).padStart(2, "0")}
                    </div>
                    <div className="text-[10px] font-semibold text-[#6B6661]">
                      {c.label}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section
              className={`rounded-3xl border ${palette.border} ${palette.cardBg} p-6 text-center shadow-sm`}
            >
              <div className="grid grid-cols-2 gap-3 text-xs font-semibold text-[#2D2A26]">
                <div className="rounded-2xl bg-[#FAF6EE] p-3">
                  {lang === "km" ? event.parentsLeftKm : event.parentsLeftEn}
                </div>
                <div className="rounded-2xl bg-[#FAF6EE] p-3">
                  {lang === "km" ? event.parentsRightKm : event.parentsRightEn}
                </div>
              </div>

              <KbachDivider color={accent} className="my-4 h-4 w-36 mx-auto" />

              <p className="text-sm leading-relaxed text-[#2D2A26]">
                {lang === "km" ? event.greetingKm : event.greetingEn}
              </p>

              <div className="mt-4 flex flex-col items-center gap-1">
                <div className="text-lg font-extrabold" style={{ color: accent }}>
                  {lang === "km" ? event.hostPrimaryKm : event.hostPrimaryEn}
                </div>
                {event.hostSecondaryEn && (
                  <>
                    <Heart className="h-4 w-4 text-[#A67C2E]" />
                    <div className="text-lg font-extrabold" style={{ color: accent }}>
                      {lang === "km" ? event.hostSecondaryKm : event.hostSecondaryEn}
                    </div>
                  </>
                )}
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#6B6661]">
                {lang === "km" ? event.ceremonyNoteKm : event.ceremonyNoteEn}
              </p>
            </section>

            <section
              id="section-schedule"
              className={`rounded-3xl border ${palette.border} ${palette.cardBg} p-6 shadow-sm`}
            >
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#2D2A26]">
                <Calendar className="h-4 w-4 text-[#A67C2E]" />
                {copy.invite.schedule}
              </div>
              <div className="mt-1 text-xs font-semibold text-[#A67C2E]">
                {lang === "km" ? event.displayDateKm : event.displayDateEn}
              </div>

              <div className="mt-4 space-y-3 border-l-2 border-[#E6D5B3] pl-4">
                {event.schedule.map((item) => (
                  <div key={item.id} className="relative">
                    <span className="absolute -left-[21px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#A67C2E]" />
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#A67C2E]">
                      <Clock className="h-3 w-3" />
                      {lang === "km" ? item.timeKm : item.timeEn}
                    </div>
                    <div className="mt-0.5 text-sm font-bold text-[#2D2A26]">
                      {lang === "km" ? item.titleKm : item.titleEn}
                    </div>
                    {(item.descriptionKm || item.descriptionEn) && (
                      <p className="mt-0.5 text-xs text-[#6B6661]">
                        {lang === "km" ? item.descriptionKm : item.descriptionEn}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </section>

            <section
              id="section-map"
              className={`rounded-3xl border ${palette.border} ${palette.cardBg} p-6 shadow-sm`}
            >
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#2D2A26]">
                <MapPin className="h-4 w-4 text-[#A67C2E]" />
                {copy.invite.venueMap}
              </div>
              <div className="mt-2 text-sm font-bold text-[#2D2A26]">
                {lang === "km" ? event.venueNameKm : event.venueNameEn}
              </div>
              <p className="mt-1 text-xs text-[#6B6661]">
                {lang === "km" ? event.addressKm : event.addressEn}
              </p>
              <a
                href={event.mapUrl}
                target="_blank"
                rel="noreferrer"
                className="gold-gradient-btn mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full py-2.5 text-xs font-bold text-white"
              >
                <MapPin className="h-3.5 w-3.5" />
                {copy.invite.openMap}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </section>

            {event.galleryImages.length > 0 && (
              <section
                id="section-gallery"
                className={`rounded-3xl border ${palette.border} ${palette.cardBg} p-6 shadow-sm`}
              >
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#2D2A26]">
                  <ImageIcon className="h-4 w-4 text-[#A67C2E]" />
                  {copy.invite.gallery}
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2.5">
                  {event.galleryImages.map((img, i) => (
                    <button
                      key={`${img}-${i}`}
                      type="button"
                      onClick={() => setLightboxImg(img)}
                      className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#E8E2D8]"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={img}
                        alt={`Gallery ${i + 1}`}
                        className="h-full w-full object-cover transition-transform group-hover:scale-105"
                      />
                    </button>
                  ))}
                </div>
              </section>
            )}

            {event.enableQrPass && (
              <section
                className={`rounded-3xl border ${palette.border} ${palette.cardBg} p-6 text-center shadow-sm`}
              >
                <div className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#2D2A26]">
                  <QrCode className="h-4 w-4 text-[#A67C2E]" />
                  {copy.invite.qrPassTitle}
                </div>
                <p className="mt-1 text-xs text-[#6B6661]">{copy.invite.qrPassSub}</p>
                <div className="mt-4">
                  <QrCodeBox
                    value={rsvpResultGuest?.qrToken || `EVENT:${event.slug}`}
                    size={145}
                    darkColor="#2D2A26"
                    label={
                      rsvpResultGuest?.qrToken ||
                      (lang === "km" ? "សំបុត្រទូទៅ (បំពេញ RSVP ដើម្បីទទួល QR)" : "General Pass (Submit RSVP for personal QR)")
                    }
                  />
                </div>
              </section>
            )}

            {event.enableRsvp && (
              <section
                id="section-rsvp"
                className={`rounded-3xl border ${palette.border} ${palette.cardBg} p-6 shadow-sm`}
              >
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#2D2A26]">
                  <CheckCircle2 className="h-4 w-4 text-[#A67C2E]" />
                  {copy.invite.rsvpTitle}
                </div>

                <form onSubmit={handleSubmitRsvp} className="mt-4 space-y-3">
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setRsvpStatus("attending")}
                      className={`rounded-xl border py-2.5 text-xs font-bold transition-colors ${
                        rsvpStatus === "attending"
                          ? "border-[#A67C2E] bg-[#FAF6EE] text-[#A67C2E]"
                          : "border-[#E8E2D8] bg-white text-[#6B6661]"
                      }`}
                    >
                      ✓ {copy.invite.rsvpYes}
                    </button>
                    <button
                      type="button"
                      onClick={() => setRsvpStatus("declined")}
                      className={`rounded-xl border py-2.5 text-xs font-bold transition-colors ${
                        rsvpStatus === "declined"
                          ? "border-[#A67C2E] bg-[#FAF6EE] text-[#A67C2E]"
                          : "border-[#E8E2D8] bg-white text-[#6B6661]"
                      }`}
                    >
                      ✕ {copy.invite.rsvpNo}
                    </button>
                  </div>

                  <input
                    type="text"
                    required
                    value={rsvpName}
                    onChange={(e) => setRsvpName(e.target.value)}
                    placeholder={copy.invite.nameLabel}
                    className="w-full rounded-xl border border-[#E8E2D8] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#A67C2E]"
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={rsvpPhone}
                      onChange={(e) => setRsvpPhone(e.target.value)}
                      placeholder={copy.invite.phoneLabel}
                      className="w-full rounded-xl border border-[#E8E2D8] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#A67C2E]"
                    />
                    <input
                      type="number"
                      min={1}
                      max={20}
                      value={rsvpPax}
                      onChange={(e) => setRsvpPax(Number(e.target.value))}
                      placeholder={copy.invite.paxLabel}
                      className="w-full rounded-xl border border-[#E8E2D8] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#A67C2E]"
                    />
                  </div>
                  <input
                    type="text"
                    value={rsvpNote}
                    onChange={(e) => setRsvpNote(e.target.value)}
                    placeholder={copy.invite.noteLabel}
                    className="w-full rounded-xl border border-[#E8E2D8] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#A67C2E]"
                  />

                  <button
                    type="submit"
                    disabled={rsvpSaving}
                    className="gold-gradient-btn w-full rounded-full py-2.5 text-xs font-bold text-white disabled:opacity-60"
                  >
                    {rsvpSaving ? "..." : copy.invite.submitRsvp}
                  </button>

                  {rsvpDone && (
                    <div className="rounded-xl bg-emerald-50 p-2.5 text-center text-xs font-semibold text-emerald-700">
                      {copy.invite.rsvpSuccess}
                    </div>
                  )}
                </form>
              </section>
            )}

            {event.enableKhqr && (
              <section
                id="section-khqr"
                className={`rounded-3xl border ${palette.border} ${palette.cardBg} p-6 shadow-sm`}
              >
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#2D2A26]">
                  <Gift className="h-4 w-4 text-[#A67C2E]" />
                  {copy.invite.khqrTitle}
                </div>
                <p className="mt-1 text-xs text-[#6B6661]">{copy.invite.khqrSub}</p>

                <div className="mt-4 rounded-2xl border border-[#E6D5B3] bg-[#FDFBF7] p-4 text-center">
                  <div className="text-xs font-bold text-[#A67C2E]">
                    {event.khqrBankName}
                  </div>
                  <div className="mt-0.5 text-sm font-extrabold text-[#2D2A26]">
                    {event.khqrAccountName}
                  </div>
                  <div className="text-xs font-mono text-[#6B6661]">
                    {event.khqrAccountNumber}
                  </div>

                  <div className="mt-3 flex justify-center">
                    {event.khqrImageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={event.khqrImageUrl}
                        alt="KHQR"
                        className="h-44 w-44 rounded-2xl border border-[#E8E2D8] bg-white object-contain p-2"
                      />
                    ) : (
                      <QrCodeBox
                        value={`KHQR|${event.khqrBankName}|${event.khqrAccountName}|${event.khqrAccountNumber}`}
                        size={140}
                        darkColor="#9B1C1C"
                        label="KHQR"
                      />
                    )}
                  </div>
                </div>

                <form onSubmit={handleSubmitGift} className="mt-4 space-y-2.5">
                  <input
                    type="text"
                    required
                    value={giftName}
                    onChange={(e) => setGiftName(e.target.value)}
                    placeholder={copy.invite.nameLabel}
                    className="w-full rounded-xl border border-[#E8E2D8] bg-white px-3.5 py-2 text-xs outline-none focus:border-[#A67C2E]"
                  />
                  <div className="grid grid-cols-3 gap-2">
                    <input
                      type="number"
                      required
                      min={1}
                      value={giftAmount}
                      onChange={(e) => setGiftAmount(e.target.value)}
                      className="rounded-xl border border-[#E8E2D8] bg-white px-3 py-2 text-xs outline-none focus:border-[#A67C2E]"
                    />
                    <select
                      value={giftCurrency}
                      onChange={(e) => setGiftCurrency(e.target.value as CurrencyCode)}
                      className="rounded-xl border border-[#E8E2D8] bg-white px-2.5 py-2 text-xs outline-none"
                    >
                      <option value="USD">$ USD</option>
                      <option value="KHR">៛ KHR</option>
                    </select>
                    <select
                      value={giftMethod}
                      onChange={(e) => setGiftMethod(e.target.value as GiftMethod)}
                      className="rounded-xl border border-[#E8E2D8] bg-white px-2.5 py-2 text-xs outline-none"
                    >
                      <option value="KHQR">KHQR</option>
                      <option value="ABA">ABA</option>
                      <option value="ACLEDA">ACLEDA</option>
                      <option value="Cash">Cash</option>
                    </select>
                  </div>
                  <button
                    type="submit"
                    disabled={giftSending}
                    className="w-full rounded-full border border-[#A67C2E] bg-[#FAF6EE] py-2 text-xs font-bold text-[#A67C2E] hover:bg-[#EFE4CF]"
                  >
                    {giftSending ? "..." : copy.invite.recordGift}
                  </button>
                  {giftDone && (
                    <div className="rounded-xl bg-emerald-50 p-2 text-center text-xs font-semibold text-emerald-700">
                      {lang === "km"
                        ? "សូមអរគុណ! ចំណងដៃត្រូវបានកត់ត្រា។"
                        : "Thank you! Gift contribution logged."}
                    </div>
                  )}
                </form>
              </section>
            )}

            {event.enableWishes && (
              <section
                id="section-wishes"
                className={`rounded-3xl border ${palette.border} ${palette.cardBg} p-6 shadow-sm`}
              >
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#2D2A26]">
                  <MessageSquareHeart className="h-4 w-4 text-[#A67C2E]" />
                  {copy.invite.wishesTitle}
                </div>

                <form onSubmit={handleSubmitWish} className="mt-4 space-y-2.5">
                  <input
                    type="text"
                    required
                    value={wishName}
                    onChange={(e) => setWishName(e.target.value)}
                    placeholder={copy.invite.nameLabel}
                    className="w-full rounded-xl border border-[#E8E2D8] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#A67C2E]"
                  />
                  <textarea
                    rows={3}
                    required
                    value={wishMsg}
                    onChange={(e) => setWishMsg(e.target.value)}
                    placeholder={copy.invite.wishPlaceholder}
                    className="w-full rounded-xl border border-[#E8E2D8] bg-white px-3.5 py-2.5 text-xs outline-none focus:border-[#A67C2E]"
                  />
                  <button
                    type="submit"
                    disabled={wishSending}
                    className="gold-gradient-btn inline-flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-bold text-white"
                  >
                    <Send className="h-3.5 w-3.5" />
                    {wishSending ? "..." : copy.invite.sendWish}
                  </button>
                  {wishDone && (
                    <div className="rounded-xl bg-emerald-50 p-2 text-center text-xs font-semibold text-emerald-700">
                      {copy.invite.wishSuccess}
                    </div>
                  )}
                </form>

                <div className="mt-5 max-h-64 space-y-2.5 overflow-y-auto pr-1">
                  {wishes.map((w) => (
                    <div
                      key={w.id}
                      className="rounded-2xl border border-[#EFE9DF] bg-[#FDFBF7] p-3.5"
                    >
                      <div className="text-xs font-bold text-[#A67C2E]">
                        {w.guestName}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#2D2A26]">
                        {w.message}
                      </p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            <section className="py-4 text-center">
              <LotusLogo className="mx-auto h-10 w-10" />
              <div className="mt-2 text-xs font-bold uppercase tracking-widest text-[#A67C2E]">
                {copy.invite.thankYou}
              </div>
              <p className="mt-1 text-xs text-[#6B6661]">
                {lang === "km" ? event.thankYouKm : event.thankYouEn}
              </p>
            </section>
          </div>
        )}

        {opened && !previewMode && (
          <div className="sticky bottom-3 z-30 mx-auto flex w-[92%] items-center justify-around rounded-full border border-[#E6D5B3] bg-white/95 px-3 py-2 shadow-xl backdrop-blur-md">
            <a
              href="#section-schedule"
              className="flex flex-col items-center text-[10px] font-bold text-[#6B6661] hover:text-[#A67C2E]"
            >
              <Calendar className="h-4 w-4 text-[#A67C2E]" />
              {lang === "km" ? "កម្មវិធី" : "Schedule"}
            </a>
            <a
              href="#section-map"
              className="flex flex-col items-center text-[10px] font-bold text-[#6B6661] hover:text-[#A67C2E]"
            >
              <MapPin className="h-4 w-4 text-[#A67C2E]" />
              {lang === "km" ? "ផែនទី" : "Map"}
            </a>
            <a
              href="#section-rsvp"
              className="flex flex-col items-center text-[10px] font-bold text-[#6B6661] hover:text-[#A67C2E]"
            >
              <CheckCircle2 className="h-4 w-4 text-[#A67C2E]" />
              RSVP
            </a>
            {event.enableKhqr && (
              <a
                href="#section-khqr"
                className="flex flex-col items-center text-[10px] font-bold text-[#6B6661] hover:text-[#A67C2E]"
              >
                <Gift className="h-4 w-4 text-[#A67C2E]" />
                KHQR
              </a>
            )}
            <a
              href="#section-wishes"
              className="flex flex-col items-center text-[10px] font-bold text-[#6B6661] hover:text-[#A67C2E]"
            >
              <MessageSquareHeart className="h-4 w-4 text-[#A67C2E]" />
              {lang === "km" ? "ជូនពរ" : "Wishes"}
            </a>
          </div>
        )}
      </div>

      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4"
          onClick={() => setLightboxImg(null)}
        >
          <button
            type="button"
            className="absolute right-4 top-4 rounded-full bg-white/15 p-2 text-white"
            aria-label="Close image"
          >
            <X className="h-6 w-6" />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={lightboxImg}
            alt="Expanded gallery"
            className="max-h-[85vh] max-w-full rounded-2xl object-contain"
          />
        </div>
      )}
    </div>
  );
}
