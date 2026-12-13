"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  CurrencyCode,
  EventCategoryId,
  GiftContribution,
  GiftMethod,
  Guest,
  GuestSide,
  InvitationEvent,
  Language,
  RsvpStatus,
  SiteSettings,
  TemplatePreset,
  TemplateThemeId,
  Wish,
} from "@/types/theap";
import { CATEGORY_META, t } from "@/lib/i18n";
import { LotusLogo } from "./KhmerMotifs";
import { DigitalTheapCard } from "./DigitalTheapCard";
import { QrCodeBox } from "./QrCodeBox";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  Gift,
  Globe,
  LayoutDashboard,
  Lock,
  MessageSquareHeart,
  Palette,
  Plus,
  QrCode,
  Save,
  Search,
  Send,
  Settings,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
} from "lucide-react";

type AdminTab =
  | "overview"
  | "builder"
  | "guests"
  | "checkin"
  | "gifts"
  | "wishes";

interface AdminDashboardProps {
  initialEvents: InvitationEvent[];
  initialGuests: Guest[];
  initialWishes: Wish[];
  initialGifts: GiftContribution[];
  templates: TemplatePreset[];
  initialSettings: SiteSettings;
  initialSlug?: string;
  initialTemplateId?: string;
}

export function AdminDashboard({
  initialEvents,
  initialGuests,
  initialWishes,
  initialGifts,
  templates,
  initialSettings,
  initialSlug,
  initialTemplateId,
}: AdminDashboardProps) {
  const [lang, setLang] = useState<Language>("en");
  const [events, setEvents] = useState<InvitationEvent[]>(initialEvents);
  const [guests, setGuests] = useState<Guest[]>(initialGuests);
  const [wishes, setWishes] = useState<Wish[]>(initialWishes);
  const [gifts, setGifts] = useState<GiftContribution[]>(initialGifts);
  const [settings, setSettings] = useState<SiteSettings>(initialSettings);

  const [unlocked, setUnlocked] = useState(!initialSettings.adminPin);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState(false);

  const defaultSlug =
    initialSlug && initialEvents.some((e) => e.slug === initialSlug)
      ? initialSlug
      : initialEvents[0]?.slug || "";

  const [selectedSlug, setSelectedSlug] = useState(defaultSlug);
  const [activeTab, setActiveTab] = useState<AdminTab>(
    initialTemplateId ? "builder" : "overview"
  );
  const [toast, setToast] = useState<string | null>(null);

  const selectedEvent = useMemo(
    () => events.find((e) => e.slug === selectedSlug) || events[0],
    [events, selectedSlug]
  );
  const [draftEvent, setDraftEvent] = useState<InvitationEvent | null>(
    selectedEvent ? { ...selectedEvent } : null
  );
  const [savingEvent, setSavingEvent] = useState(false);

  const [showNewModal, setShowNewModal] = useState(Boolean(initialTemplateId));
  const [newTitleEn, setNewTitleEn] = useState("");
  const [newTitleKm, setNewTitleKm] = useState("");
  const [newTemplateId, setNewTemplateId] = useState(
    initialTemplateId || templates[0]?.id || "tpl-t01"
  );
  const [creatingEvent, setCreatingEvent] = useState(false);

  const [guestSearch, setGuestSearch] = useState("");
  const [guestRsvpFilter, setGuestRsvpFilter] = useState<RsvpStatus | "all">("all");
  const [newGuestName, setNewGuestName] = useState("");
  const [newGuestPhone, setNewGuestPhone] = useState("");
  const [newGuestGroup, setNewGuestGroup] = useState("VIP");
  const [newGuestSide, setNewGuestSide] = useState<GuestSide>("friend");
  const [bulkLines, setBulkLines] = useState("");
  const [qrModalGuest, setQrModalGuest] = useState<Guest | null>(null);

  const [scanToken, setScanToken] = useState("");
  const [checkInFeedback, setCheckInFeedback] = useState<{
    ok: boolean;
    message: string;
    guest?: Guest;
  } | null>(null);

  const [giftGuestName, setGiftGuestName] = useState("");
  const [giftAmount, setGiftAmount] = useState("");
  const [giftCurrency, setGiftCurrency] = useState<CurrencyCode>("USD");
  const [giftMethod, setGiftMethod] = useState<GiftMethod>("KHQR");
  const [giftNote, setGiftNote] = useState("");

  const [savingSettings, setSavingSettings] = useState(false);

  const copy = t(lang);

  const showToast = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(null), 3200);
  };

  const handleSelectEvent = (slug: string) => {
    setSelectedSlug(slug);
    const found = events.find((e) => e.slug === slug);
    if (found) setDraftEvent({ ...found });
  };

  const eventGuests = useMemo(
    () => guests.filter((g) => g.eventSlug === selectedSlug),
    [guests, selectedSlug]
  );
  const eventWishes = useMemo(
    () => wishes.filter((w) => w.eventSlug === selectedSlug),
    [wishes, selectedSlug]
  );
  const eventGifts = useMemo(
    () => gifts.filter((g) => g.eventSlug === selectedSlug),
    [gifts, selectedSlug]
  );

  const stats = useMemo(() => {
    const attending = eventGuests.filter((g) => g.rsvpStatus === "attending");
    const totalPax = attending.reduce((acc, g) => acc + (g.pax || 1), 0);
    const checkedInCount = eventGuests.filter((g) => g.checkedIn).length;
    const totalUsd = eventGifts
      .filter((g) => g.currency === "USD")
      .reduce((acc, g) => acc + g.amount, 0);
    const totalKhr = eventGifts
      .filter((g) => g.currency === "KHR")
      .reduce((acc, g) => acc + g.amount, 0);
    return {
      totalGuests: eventGuests.length,
      attendingCount: attending.length,
      totalPax,
      checkedInCount,
      totalUsd,
      totalKhr,
    };
  }, [eventGuests, eventGifts]);

  const filteredGuests = useMemo(() => {
    return eventGuests.filter((g) => {
      if (guestRsvpFilter !== "all" && g.rsvpStatus !== guestRsvpFilter) {
        return false;
      }
      if (guestSearch.trim()) {
        const q = guestSearch.toLowerCase();
        return (
          g.name.toLowerCase().includes(q) ||
          g.phone.toLowerCase().includes(q) ||
          g.qrToken.toLowerCase().includes(q) ||
          g.group.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [eventGuests, guestRsvpFilter, guestSearch]);

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitleEn.trim()) return;
    setCreatingEvent(true);
    try {
      const tpl = templates.find((tItem) => tItem.id === newTemplateId) || templates[0];
      const res = await fetch("/api/events", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          titleEn: newTitleEn.trim(),
          titleKm: newTitleKm.trim() || newTitleEn.trim(),
          category: tpl?.category || "wedding",
          templateId: tpl?.id || "tpl-t01",
          theme: tpl?.theme || "khmer-royal-gold",
          accentColor: tpl?.accentColor || "#A67C2E",
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as { event: InvitationEvent };
        setEvents((prev) => [data.event, ...prev]);
        setSelectedSlug(data.event.slug);
        setDraftEvent({ ...data.event });
        setNewTitleEn("");
        setNewTitleKm("");
        setShowNewModal(false);
        setActiveTab("builder");
        showToast("Created new Digital Theap!");
      }
    } finally {
      setCreatingEvent(false);
    }
  };

  const handleSaveEvent = async () => {
    if (!draftEvent) return;
    setSavingEvent(true);
    try {
      const res = await fetch(`/api/events/${draftEvent.slug}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(draftEvent),
      });
      if (res.ok) {
        const data = (await res.json()) as { event: InvitationEvent };
        setEvents((prev) =>
          prev.map((ev) => (ev.slug === data.event.slug ? data.event : ev))
        );
        setDraftEvent({ ...data.event });
        showToast(lang === "km" ? "បានរក្សាទុកការកែសម្រួល!" : "Invitation saved!");
      }
    } finally {
      setSavingEvent(false);
    }
  };

  const handleDeleteEvent = async (slug: string) => {
    if (events.length <= 1) {
      showToast("Keep at least one event active.");
      return;
    }
    const res = await fetch(`/api/events/${slug}`, { method: "DELETE" });
    if (res.ok) {
      const next = events.filter((e) => e.slug !== slug);
      setEvents(next);
      setGuests((prev) => prev.filter((g) => g.eventSlug !== slug));
      setWishes((prev) => prev.filter((w) => w.eventSlug !== slug));
      setGifts((prev) => prev.filter((g) => g.eventSlug !== slug));
      if (next[0]) {
        setSelectedSlug(next[0].slug);
        setDraftEvent({ ...next[0] });
      }
      showToast("Event deleted.");
    }
  };

  const handleAddGuest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGuestName.trim()) return;
    const res = await fetch("/api/guests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventSlug: selectedSlug,
        name: newGuestName,
        phone: newGuestPhone,
        group: newGuestGroup,
        side: newGuestSide,
      }),
    });
    if (res.ok) {
      const data = (await res.json()) as { guests: Guest[] };
      setGuests((prev) => [...data.guests, ...prev]);
      setNewGuestName("");
      setNewGuestPhone("");
      showToast("Guest added with QR pass!");
    }
  };

  const handleBulkImport = async () => {
    if (!bulkLines.trim()) return;
    const res = await fetch("/api/guests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventSlug: selectedSlug,
        bulkLines,
      }),
    });
    if (res.ok) {
      const data = (await res.json()) as { guests: Guest[] };
      setGuests((prev) => [...data.guests, ...prev]);
      setBulkLines("");
      showToast(`Imported ${data.guests.length} guests!`);
    }
  };

  const handleDeleteGuest = async (id: string) => {
    const res = await fetch(`/api/guests/${id}`, { method: "DELETE" });
    if (res.ok) {
      setGuests((prev) => prev.filter((g) => g.id !== id));
    }
  };

  const handleCheckIn = async (
    payload: { qrToken?: string; guestId?: string; undo?: boolean }
  ) => {
    const res = await fetch("/api/checkin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventSlug: selectedSlug,
        ...payload,
      }),
    });
    const data = (await res.json()) as { guest?: Guest; error?: string };
    if (res.ok && data.guest) {
      setGuests((prev) =>
        prev.map((g) => (g.id === data.guest!.id ? data.guest! : g))
      );
      setCheckInFeedback({
        ok: true,
        guest: data.guest,
        message: data.guest.checkedIn
          ? `Checked in: ${data.guest.name} (${data.guest.pax} pax)`
          : `Reverted check-in: ${data.guest.name}`,
      });
      setScanToken("");
    } else {
      setCheckInFeedback({
        ok: false,
        message: data.error || "QR pass not found",
      });
    }
  };

  const handleAddGift = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!giftGuestName.trim() || !Number(giftAmount)) return;
    const res = await fetch("/api/gifts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventSlug: selectedSlug,
        guestName: giftGuestName,
        amount: Number(giftAmount),
        currency: giftCurrency,
        method: giftMethod,
        note: giftNote,
      }),
    });
    if (res.ok) {
      const data = (await res.json()) as { gift: GiftContribution };
      setGifts((prev) => [data.gift, ...prev]);
      setGiftGuestName("");
      setGiftAmount("");
      setGiftNote("");
      showToast("Gift contribution logged!");
    }
  };

  const handleDeleteGift = async (id: string) => {
    const res = await fetch(`/api/gifts?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setGifts((prev) => prev.filter((g) => g.id !== id));
    }
  };

  const handleToggleWish = async (wish: Wish) => {
    const res = await fetch("/api/wishes", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: wish.id, approved: !wish.approved }),
    });
    if (res.ok) {
      const data = (await res.json()) as { wish: Wish };
      setWishes((prev) => prev.map((w) => (w.id === wish.id ? data.wish : w)));
    }
  };

  const handleDeleteWish = async (id: string) => {
    const res = await fetch(`/api/wishes?id=${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    if (res.ok) {
      setWishes((prev) => prev.filter((w) => w.id !== id));
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingSettings(true);
    try {
      const res = await fetch("/api/settings", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ settings }),
      });
      if (res.ok) {
        showToast("Global site settings updated!");
      }
    } finally {
      setSavingSettings(false);
    }
  };

  const copyGuestLink = (guest: Guest) => {
    const origin = typeof window !== "undefined" ? window.location.origin : "";
    const url = `${origin}/invite/${selectedSlug}?g=${guest.qrToken}`;
    navigator.clipboard?.writeText(url);
    showToast(`Copied invite link for ${guest.name}`);
  };

  const downloadCsv = (filename: string, rows: string[][]) => {
    const csv = rows
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!unlocked) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FDFBF7] px-4">
        <div className="w-full max-w-sm rounded-3xl border border-[#E8E2D8] bg-white p-8 text-center shadow-xl">
          <Lock className="mx-auto h-10 w-10 text-[#A67C2E]" />
          <h1 className="mt-3 text-xl font-extrabold text-[#2D2A26]">
            Studio PIN Required
          </h1>
          <p className="mt-1 text-xs text-[#6B6661]">
            Enter your Full-Control Admin PIN to access this workspace.
          </p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (pinInput === settings.adminPin) {
                setUnlocked(true);
                setPinError(false);
              } else {
                setPinError(true);
              }
            }}
            className="mt-5 space-y-3"
          >
            <input
              type="password"
              value={pinInput}
              onChange={(e) => setPinInput(e.target.value)}
              placeholder="Enter PIN"
              className="w-full rounded-xl border border-[#E8E2D8] px-4 py-2.5 text-center text-sm tracking-widest outline-none focus:border-[#A67C2E]"
            />
            {pinError && (
              <div className="text-xs font-semibold text-red-600">Incorrect PIN</div>
            )}
            <button
              type="submit"
              className="gold-gradient-btn w-full rounded-full py-2.5 text-xs font-bold text-white"
            >
              Unlock Studio
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAF7F1] text-[#2D2A26]">
      <header className="sticky top-0 z-30 border-b border-[#E8E2D8] bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E2D8] px-3 py-1.5 text-xs font-bold text-[#2D2A26] hover:border-[#A67C2E]"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#A67C2E]" />
              {lang === "km" ? "គេហទំព័រ" : "Site"}
            </Link>
            <div className="flex items-center gap-2">
              <LotusLogo className="h-8 w-8" />
              <div>
                <div className="text-sm font-extrabold text-[#2D2A26]">
                  {copy.admin.title}
                </div>
                <div className="text-[11px] text-[#6B6661]">{copy.admin.subtitle}</div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              value={selectedSlug}
              onChange={(e) => handleSelectEvent(e.target.value)}
              className="max-w-[230px] rounded-full border border-[#E6D5B3] bg-[#FAF6EE] px-3.5 py-1.5 text-xs font-bold text-[#2D2A26] outline-none"
            >
              {events.map((ev) => (
                <option key={ev.slug} value={ev.slug}>
                  {lang === "km" ? ev.titleKm : ev.titleEn}
                </option>
              ))}
            </select>

            <button
              type="button"
              onClick={() => setShowNewModal(true)}
              className="gold-gradient-btn inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold text-white"
            >
              <Plus className="h-3.5 w-3.5" />
              {lang === "km" ? "បង្កើតថ្មី" : "New Theap"}
            </button>

            <Link
              href={`/invite/${selectedSlug}`}
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E2D8] bg-white px-3.5 py-1.5 text-xs font-bold text-[#A67C2E] hover:border-[#A67C2E]"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              {lang === "km" ? "បើកធៀប" : "View Card"}
            </Link>

            <button
              type="button"
              onClick={() => setLang(lang === "en" ? "km" : "en")}
              className="inline-flex items-center gap-1 rounded-full border border-[#E8E2D8] bg-white px-3 py-1.5 text-xs font-bold"
            >
              <Globe className="h-3.5 w-3.5 text-[#A67C2E]" />
              {lang === "en" ? "ខ្មែរ" : "EN"}
            </button>
          </div>
        </div>

        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-2 sm:px-6 lg:px-8">
          {(
            [
              { id: "overview", icon: LayoutDashboard, label: copy.admin.tabs.overview },
              { id: "builder", icon: Palette, label: copy.admin.tabs.builder },
              { id: "guests", icon: Users, label: copy.admin.tabs.guests },
              { id: "checkin", icon: QrCode, label: copy.admin.tabs.checkin },
              { id: "gifts", icon: Gift, label: copy.admin.tabs.gifts },
              { id: "wishes", icon: Settings, label: copy.admin.tabs.wishes },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-colors ${
                  active
                    ? "bg-[#A67C2E] text-white"
                    : "text-[#6B6661] hover:bg-[#F5EFE6] hover:text-[#2D2A26]"
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-2xl bg-[#2D2A26] px-4 py-3 text-xs font-bold text-white shadow-xl">
          ✓ {toast}
        </div>
      )}

      <main className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {activeTab === "overview" && selectedEvent && (
          <div className="space-y-6">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-3xl border border-[#E8E2D8] bg-white p-5">
                <div className="text-xs font-bold text-[#6B6661]">
                  {lang === "km" ? "ភ្ញៀវសរុប" : "Invited Guests"}
                </div>
                <div className="mt-2 text-3xl font-extrabold text-[#2D2A26]">
                  {stats.totalGuests}
                </div>
                <div className="mt-1 text-xs text-[#A67C2E]">
                  {stats.attendingCount} confirmed ({stats.totalPax} pax)
                </div>
              </div>

              <div className="rounded-3xl border border-[#E8E2D8] bg-white p-5">
                <div className="text-xs font-bold text-[#6B6661]">
                  {lang === "km" ? "ស្កេន QR ចូលរួម" : "Checked-In Guests"}
                </div>
                <div className="mt-2 text-3xl font-extrabold text-emerald-700">
                  {stats.checkedInCount}
                </div>
                <div className="mt-1 text-xs text-[#6B6661]">
                  of {stats.totalGuests} registered passes
                </div>
              </div>

              <div className="rounded-3xl border border-[#E8E2D8] bg-white p-5">
                <div className="text-xs font-bold text-[#6B6661]">
                  {lang === "km" ? "ចំណងដៃសរុប (USD)" : "Gifts Received (USD)"}
                </div>
                <div className="mt-2 text-3xl font-extrabold text-[#A67C2E]">
                  ${stats.totalUsd.toLocaleString()}
                </div>
                <div className="mt-1 text-xs text-[#6B6661]">
                  + {stats.totalKhr.toLocaleString()} ៛ KHR
                </div>
              </div>

              <div className="rounded-3xl border border-[#E8E2D8] bg-white p-5">
                <div className="text-xs font-bold text-[#6B6661]">
                  {lang === "km" ? "សារជូនពរ" : "Guest Blessings"}
                </div>
                <div className="mt-2 text-3xl font-extrabold text-[#2D2A26]">
                  {eventWishes.length}
                </div>
                <div className="mt-1 text-xs text-[#6B6661]">
                  {selectedEvent.published ? "Status: Published" : "Status: Draft"}
                </div>
              </div>
            </div>

            <div className="rounded-3xl border border-[#E8E2D8] bg-white p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="rounded-full bg-[#FAF6EE] px-3 py-1 text-[11px] font-bold text-[#A67C2E]">
                    {CATEGORY_META[selectedEvent.category].nameEn}
                  </span>
                  <h2 className="mt-2 text-xl font-extrabold text-[#2D2A26]">
                    {lang === "km" ? selectedEvent.titleKm : selectedEvent.titleEn}
                  </h2>
                  <p className="text-xs text-[#6B6661]">
                    /invite/{selectedEvent.slug} •{" "}
                    {lang === "km"
                      ? selectedEvent.venueNameKm
                      : selectedEvent.venueNameEn}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setActiveTab("builder")}
                    className="gold-gradient-btn rounded-full px-4 py-2 text-xs font-bold text-white"
                  >
                    Edit Card Content
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("guests")}
                    className="rounded-full border border-[#E8E2D8] bg-[#FAF6EE] px-4 py-2 text-xs font-bold text-[#2D2A26]"
                  >
                    Manage Guests & Links
                  </button>
                  {events.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleDeleteEvent(selectedEvent.slug)}
                      className="rounded-full border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
                    >
                      Delete Event
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "builder" && draftEvent && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-5 lg:col-span-7">
              <div className="flex items-center justify-between rounded-3xl border border-[#E8E2D8] bg-white p-5">
                <div>
                  <h2 className="text-base font-extrabold text-[#2D2A26]">
                    {lang === "km"
                      ? "កែសម្រួលធៀបដោយផ្ទាល់ (Full Control)"
                      : "Full-Control Card Editor"}
                  </h2>
                  <p className="text-xs text-[#6B6661]">
                    Changes update the live mobile preview immediately. Click Save to persist.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleSaveEvent}
                  disabled={savingEvent}
                  className="gold-gradient-btn inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold text-white shadow-sm disabled:opacity-60"
                >
                  <Save className="h-3.5 w-3.5" />
                  {savingEvent ? "Saving..." : "Save Changes"}
                </button>
              </div>

              <div className="rounded-3xl border border-[#E8E2D8] bg-white p-5 space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#A67C2E]">
                  1. Theme, Category & Branding
                </h3>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div>
                    <label className="text-[11px] font-bold text-[#6B6661]">Category</label>
                    <select
                      value={draftEvent.category}
                      onChange={(e) =>
                        setDraftEvent({
                          ...draftEvent,
                          category: e.target.value as EventCategoryId,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                    >
                      {(Object.keys(CATEGORY_META) as EventCategoryId[]).map((id) => (
                        <option key={id} value={id}>
                          {CATEGORY_META[id].nameEn}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#6B6661]">Theme Style</label>
                    <select
                      value={draftEvent.theme}
                      onChange={(e) =>
                        setDraftEvent({
                          ...draftEvent,
                          theme: e.target.value as TemplateThemeId,
                        })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                    >
                      <option value="khmer-royal-gold">Khmer Royal Gold</option>
                      <option value="blush-floral-arch">Blush Floral Arch</option>
                      <option value="ivory-lotus-merit">Ivory Lotus Merit</option>
                      <option value="emerald-house">Emerald House</option>
                      <option value="festive-celebration">Festive Celebration</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#6B6661]">
                      Monogram & Color
                    </label>
                    <div className="mt-1 flex gap-2">
                      <input
                        type="text"
                        value={draftEvent.monogram}
                        onChange={(e) =>
                          setDraftEvent({ ...draftEvent, monogram: e.target.value })
                        }
                        className="w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                      />
                      <input
                        type="color"
                        value={draftEvent.accentColor}
                        onChange={(e) =>
                          setDraftEvent({ ...draftEvent, accentColor: e.target.value })
                        }
                        className="h-9 w-12 cursor-pointer rounded-xl border border-[#E8E2D8]"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 pt-1">
                  {(
                    [
                      ["enableRsvp", "Online RSVP"],
                      ["enableWishes", "Wishes Wall"],
                      ["enableKhqr", "KHQR Gifts"],
                      ["enableQrPass", "Guest QR Pass"],
                      ["published", "Published"],
                    ] as const
                  ).map(([key, label]) => (
                    <label
                      key={key}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#E8E2D8] bg-[#FAF6EE] px-3 py-1.5 text-xs font-semibold"
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(draftEvent[key])}
                        onChange={(e) =>
                          setDraftEvent({ ...draftEvent, [key]: e.target.checked })
                        }
                        className="accent-[#A67C2E]"
                      />
                      {label}
                    </label>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl border border-[#E8E2D8] bg-white p-5 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#A67C2E]">
                  2. Bilingual Invitation Details (KM & EN)
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-[11px] font-bold text-[#6B6661]">
                      Title (Khmer)
                    </label>
                    <input
                      type="text"
                      value={draftEvent.titleKm}
                      onChange={(e) =>
                        setDraftEvent({ ...draftEvent, titleKm: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#6B6661]">
                      Title (English)
                    </label>
                    <input
                      type="text"
                      value={draftEvent.titleEn}
                      onChange={(e) =>
                        setDraftEvent({ ...draftEvent, titleEn: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#6B6661]">
                      Host / Groom (KM)
                    </label>
                    <input
                      type="text"
                      value={draftEvent.hostPrimaryKm}
                      onChange={(e) =>
                        setDraftEvent({ ...draftEvent, hostPrimaryKm: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#6B6661]">
                      Host / Bride (KM)
                    </label>
                    <input
                      type="text"
                      value={draftEvent.hostSecondaryKm}
                      onChange={(e) =>
                        setDraftEvent({ ...draftEvent, hostSecondaryKm: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#6B6661]">
                      Host / Groom (EN)
                    </label>
                    <input
                      type="text"
                      value={draftEvent.hostPrimaryEn}
                      onChange={(e) =>
                        setDraftEvent({ ...draftEvent, hostPrimaryEn: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#6B6661]">
                      Host / Bride (EN)
                    </label>
                    <input
                      type="text"
                      value={draftEvent.hostSecondaryEn}
                      onChange={(e) =>
                        setDraftEvent({ ...draftEvent, hostSecondaryEn: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#6B6661]">
                      Parents Left (KM)
                    </label>
                    <input
                      type="text"
                      value={draftEvent.parentsLeftKm}
                      onChange={(e) =>
                        setDraftEvent({ ...draftEvent, parentsLeftKm: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#6B6661]">
                      Parents Right (KM)
                    </label>
                    <input
                      type="text"
                      value={draftEvent.parentsRightKm}
                      onChange={(e) =>
                        setDraftEvent({ ...draftEvent, parentsRightKm: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-[#6B6661]">
                    Greeting Message (Khmer)
                  </label>
                  <textarea
                    rows={2}
                    value={draftEvent.greetingKm}
                    onChange={(e) =>
                      setDraftEvent({ ...draftEvent, greetingKm: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#6B6661]">
                    Greeting Message (English)
                  </label>
                  <textarea
                    rows={2}
                    value={draftEvent.greetingEn}
                    onChange={(e) =>
                      setDraftEvent({ ...draftEvent, greetingEn: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="rounded-3xl border border-[#E8E2D8] bg-white p-5 space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#A67C2E]">
                  3. Date, Venue, Media & KHQR
                </h3>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label className="text-[11px] font-bold text-[#6B6661]">
                      Countdown Target ISO
                    </label>
                    <input
                      type="text"
                      value={draftEvent.eventDateISO}
                      onChange={(e) =>
                        setDraftEvent({ ...draftEvent, eventDateISO: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#6B6661]">
                      Display Date (KM)
                    </label>
                    <input
                      type="text"
                      value={draftEvent.displayDateKm}
                      onChange={(e) =>
                        setDraftEvent({ ...draftEvent, displayDateKm: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#6B6661]">
                      Venue Name (KM)
                    </label>
                    <input
                      type="text"
                      value={draftEvent.venueNameKm}
                      onChange={(e) =>
                        setDraftEvent({ ...draftEvent, venueNameKm: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#6B6661]">
                      Google Maps URL
                    </label>
                    <input
                      type="text"
                      value={draftEvent.mapUrl}
                      onChange={(e) =>
                        setDraftEvent({ ...draftEvent, mapUrl: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#6B6661]">
                      KHQR Bank / Label
                    </label>
                    <input
                      type="text"
                      value={draftEvent.khqrBankName}
                      onChange={(e) =>
                        setDraftEvent({ ...draftEvent, khqrBankName: e.target.value })
                      }
                      className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                    />
                  </div>
                  <div>
                    <label className="text-[11px] font-bold text-[#6B6661]">
                      KHQR Account Name & Number
                    </label>
                    <div className="mt-1 flex gap-2">
                      <input
                        type="text"
                        value={draftEvent.khqrAccountName}
                        onChange={(e) =>
                          setDraftEvent({ ...draftEvent, khqrAccountName: e.target.value })
                        }
                        className="w-1/2 rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                      />
                      <input
                        type="text"
                        value={draftEvent.khqrAccountNumber}
                        onChange={(e) =>
                          setDraftEvent({
                            ...draftEvent,
                            khqrAccountNumber: e.target.value,
                          })
                        }
                        className="w-1/2 rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="text-[11px] font-bold text-[#6B6661]">
                    Gallery Image URLs (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={draftEvent.galleryImages.join("\n")}
                    onChange={(e) =>
                      setDraftEvent({
                        ...draftEvent,
                        galleryImages: e.target.value
                          .split(/\r?\n/)
                          .map((s) => s.trim())
                          .filter(Boolean),
                      })
                    }
                    className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                  />
                </div>
              </div>

              <div className="rounded-3xl border border-[#E8E2D8] bg-white p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#A67C2E]">
                    4. Ceremony Schedule Timeline
                  </h3>
                  <button
                    type="button"
                    onClick={() =>
                      setDraftEvent({
                        ...draftEvent,
                        schedule: [
                          ...draftEvent.schedule,
                          {
                            id: `sch-${Date.now()}`,
                            timeEn: "06:00 PM",
                            timeKm: "០៦:០០ ល្ងាច",
                            titleEn: "New Agenda Item",
                            titleKm: "កម្មវិធីថ្មី",
                          },
                        ],
                      })
                    }
                    className="inline-flex items-center gap-1 rounded-full bg-[#FAF6EE] px-3 py-1 text-xs font-bold text-[#A67C2E]"
                  >
                    <Plus className="h-3.5 w-3.5" /> Add Row
                  </button>
                </div>

                <div className="space-y-2.5">
                  {draftEvent.schedule.map((sch, idx) => (
                    <div
                      key={sch.id}
                      className="grid gap-2 rounded-2xl border border-[#EFE9DF] bg-[#FDFBF7] p-3 sm:grid-cols-12"
                    >
                      <input
                        type="text"
                        value={sch.timeKm}
                        onChange={(e) => {
                          const next = [...draftEvent.schedule];
                          next[idx] = { ...sch, timeKm: e.target.value };
                          setDraftEvent({ ...draftEvent, schedule: next });
                        }}
                        placeholder="Time KM"
                        className="rounded-lg border border-[#E8E2D8] bg-white px-2.5 py-1.5 text-xs sm:col-span-3"
                      />
                      <input
                        type="text"
                        value={sch.titleKm}
                        onChange={(e) => {
                          const next = [...draftEvent.schedule];
                          next[idx] = { ...sch, titleKm: e.target.value };
                          setDraftEvent({ ...draftEvent, schedule: next });
                        }}
                        placeholder="Title KM"
                        className="rounded-lg border border-[#E8E2D8] bg-white px-2.5 py-1.5 text-xs sm:col-span-4"
                      />
                      <input
                        type="text"
                        value={sch.titleEn}
                        onChange={(e) => {
                          const next = [...draftEvent.schedule];
                          next[idx] = { ...sch, titleEn: e.target.value };
                          setDraftEvent({ ...draftEvent, schedule: next });
                        }}
                        placeholder="Title EN"
                        className="rounded-lg border border-[#E8E2D8] bg-white px-2.5 py-1.5 text-xs sm:col-span-4"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          setDraftEvent({
                            ...draftEvent,
                            schedule: draftEvent.schedule.filter((_, i) => i !== idx),
                          })
                        }
                        className="flex items-center justify-center rounded-lg text-red-500 hover:bg-red-50 sm:col-span-1"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="sticky top-28 mx-auto w-full max-w-[390px] rounded-[40px] border-[8px] border-[#2D2A26] bg-white shadow-2xl overflow-hidden h-[720px]">
                <DigitalTheapCard
                  event={draftEvent}
                  initialWishes={eventWishes}
                  previewMode={true}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === "guests" && (
          <div className="space-y-6">
            <div className="grid gap-6 lg:grid-cols-2">
              <form
                onSubmit={handleAddGuest}
                className="rounded-3xl border border-[#E8E2D8] bg-white p-5 space-y-3"
              >
                <div className="flex items-center gap-2 text-sm font-extrabold text-[#2D2A26]">
                  <UserPlus className="h-4 w-4 text-[#A67C2E]" />
                  {lang === "km" ? "បន្ថែមភ្ញៀវថ្មី" : "Add Individual Guest"}
                </div>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  <input
                    type="text"
                    required
                    value={newGuestName}
                    onChange={(e) => setNewGuestName(e.target.value)}
                    placeholder="Guest Full Name (KM or EN)"
                    className="rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={newGuestPhone}
                    onChange={(e) => setNewGuestPhone(e.target.value)}
                    placeholder="Phone / Telegram"
                    className="rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={newGuestGroup}
                    onChange={(e) => setNewGuestGroup(e.target.value)}
                    placeholder="Table / Group"
                    className="rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                  />
                  <select
                    value={newGuestSide}
                    onChange={(e) => setNewGuestSide(e.target.value as GuestSide)}
                    className="rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                  >
                    <option value="vip">VIP</option>
                    <option value="bride">Bride Side</option>
                    <option value="groom">Groom Side</option>
                    <option value="family">Family</option>
                    <option value="friend">Friend</option>
                  </select>
                </div>
                <button
                  type="submit"
                  className="gold-gradient-btn rounded-full px-5 py-2 text-xs font-bold text-white"
                >
                  + Add Guest & Generate QR
                </button>
              </form>

              <div className="rounded-3xl border border-[#E8E2D8] bg-white p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-extrabold text-[#2D2A26]">
                    {lang === "km"
                      ? "បញ្ចូលបញ្ជីភ្ញៀវច្រើននាក់ម្ដង"
                      : "Bulk Import Guests (One per line)"}
                  </div>
                  <span className="text-[11px] text-[#6B6661]">
                    Format: Name, Phone, Group
                  </span>
                </div>
                <textarea
                  rows={3}
                  value={bulkLines}
                  onChange={(e) => setBulkLines(e.target.value)}
                  placeholder={`លោក សុខ ដារ៉ា, 012 333 444, VIP Table 2\nកញ្ញា បុប្ផា, 096 777 888, Colleagues`}
                  className="w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                />
                <button
                  type="button"
                  onClick={handleBulkImport}
                  className="rounded-full border border-[#A67C2E] bg-[#FAF6EE] px-5 py-2 text-xs font-bold text-[#A67C2E] hover:bg-[#EFE4CF]"
                >
                  Import Guests List
                </button>
              </div>
            </div>

            <div className="rounded-3xl border border-[#E8E2D8] bg-white p-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative">
                    <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#6B6661]" />
                    <input
                      type="text"
                      value={guestSearch}
                      onChange={(e) => setGuestSearch(e.target.value)}
                      placeholder="Search name, phone, QR token..."
                      className="rounded-full border border-[#E8E2D8] py-2 pl-8 pr-4 text-xs outline-none focus:border-[#A67C2E]"
                    />
                  </div>
                  {(["all", "attending", "pending", "declined"] as const).map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setGuestRsvpFilter(st)}
                      className={`rounded-full px-3 py-1.5 text-xs font-bold capitalize ${
                        guestRsvpFilter === st
                          ? "bg-[#A67C2E] text-white"
                          : "bg-[#FAF6EE] text-[#6B6661]"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() =>
                    downloadCsv(`guests-${selectedSlug}.csv`, [
                      ["Name", "Phone", "Group", "Side", "RSVP", "Pax", "QR Token", "Checked In"],
                      ...eventGuests.map((g) => [
                        g.name,
                        g.phone,
                        g.group,
                        g.side,
                        g.rsvpStatus,
                        String(g.pax),
                        g.qrToken,
                        g.checkedIn ? "Yes" : "No",
                      ]),
                    ])
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E2D8] px-4 py-2 text-xs font-bold text-[#2D2A26] hover:border-[#A67C2E]"
                >
                  <Download className="h-3.5 w-3.5 text-[#A67C2E]" />
                  Export CSV
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#E8E2D8] text-[#6B6661]">
                      <th className="py-2.5 pr-3">Guest</th>
                      <th className="py-2.5 pr-3">Group / Side</th>
                      <th className="py-2.5 pr-3">RSVP</th>
                      <th className="py-2.5 pr-3">QR Token</th>
                      <th className="py-2.5 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3EFE8]">
                    {filteredGuests.map((g) => (
                      <tr key={g.id} className="hover:bg-[#FDFBF7]">
                        <td className="py-3 pr-3">
                          <div className="font-bold text-[#2D2A26]">{g.name}</div>
                          <div className="text-[11px] text-[#6B6661]">{g.phone || "—"}</div>
                        </td>
                        <td className="py-3 pr-3">
                          <span className="rounded-full bg-[#FAF6EE] px-2.5 py-0.5 text-[11px] font-semibold">
                            {g.group} ({g.side})
                          </span>
                        </td>
                        <td className="py-3 pr-3">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                              g.rsvpStatus === "attending"
                                ? "bg-emerald-50 text-emerald-700"
                                : g.rsvpStatus === "declined"
                                  ? "bg-red-50 text-red-700"
                                  : "bg-amber-50 text-amber-700"
                            }`}
                          >
                            {g.rsvpStatus} ({g.pax})
                          </span>
                          {g.checkedIn && (
                            <span className="ml-1.5 rounded-full bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white">
                              In
                            </span>
                          )}
                        </td>
                        <td className="py-3 pr-3 font-mono text-[11px] text-[#6B6661]">
                          {g.qrToken}
                        </td>
                        <td className="py-3 text-right">
                          <div className="inline-flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => copyGuestLink(g)}
                              className="rounded-lg border border-[#E8E2D8] p-1.5 text-[#A67C2E] hover:bg-[#FAF6EE]"
                              title="Copy personal invite URL"
                            >
                              <Copy className="h-3.5 w-3.5" />
                            </button>
                            <a
                              href={`https://t.me/share/url?url=${encodeURIComponent(
                                `${typeof window !== "undefined" ? window.location.origin : ""}/invite/${selectedSlug}?g=${g.qrToken}`
                              )}&text=${encodeURIComponent(
                                `${selectedEvent?.titleKm || ""} — សូមគោរពអញ្ជើញ ${g.name}`
                              )}`}
                              target="_blank"
                              rel="noreferrer"
                              className="rounded-lg border border-[#E8E2D8] p-1.5 text-sky-600 hover:bg-sky-50"
                              title="Share via Telegram"
                            >
                              <Send className="h-3.5 w-3.5" />
                            </a>
                            <button
                              type="button"
                              onClick={() => setQrModalGuest(g)}
                              className="rounded-lg border border-[#E8E2D8] p-1.5 text-[#2D2A26] hover:bg-[#FAF6EE]"
                              title="View QR Pass"
                            >
                              <QrCode className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteGuest(g.id)}
                              className="rounded-lg border border-[#E8E2D8] p-1.5 text-red-500 hover:bg-red-50"
                              title="Delete Guest"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === "checkin" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#E8E2D8] bg-white p-6 lg:col-span-5">
              <div className="flex items-center gap-2 text-base font-extrabold text-[#2D2A26]">
                <QrCode className="h-5 w-5 text-[#A67C2E]" />
                {lang === "km" ? "ផ្ទៀងផ្ទាត់ QR ចូលរួមកម្មវិធី" : "Reception QR Check-In"}
              </div>
              <p className="mt-1 text-xs text-[#6B6661]">
                Enter or scan a guest&apos;s QR code token (e.g.{" "}
                <span className="font-mono font-bold">THEAP-PC-VIP01</span>) to verify and
                check them in.
              </p>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleCheckIn({ qrToken: scanToken });
                }}
                className="mt-4 flex gap-2"
              >
                <input
                  type="text"
                  value={scanToken}
                  onChange={(e) => setScanToken(e.target.value)}
                  placeholder="Enter QR Token (e.g. THEAP-PC-BR02)"
                  className="flex-1 rounded-xl border border-[#E8E2D8] px-3.5 py-2.5 text-xs font-mono uppercase outline-none focus:border-[#A67C2E]"
                />
                <button
                  type="submit"
                  className="gold-gradient-btn rounded-xl px-5 py-2.5 text-xs font-bold text-white"
                >
                  Verify
                </button>
              </form>

              {checkInFeedback && (
                <div
                  className={`mt-4 rounded-2xl border p-4 text-xs ${
                    checkInFeedback.ok
                      ? "border-emerald-200 bg-emerald-50 text-emerald-800"
                      : "border-red-200 bg-red-50 text-red-700"
                  }`}
                >
                  <div className="font-bold">{checkInFeedback.message}</div>
                  {checkInFeedback.guest && (
                    <div className="mt-1 text-[11px]">
                      Group: {checkInFeedback.guest.group} • Token:{" "}
                      {checkInFeedback.guest.qrToken}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="rounded-3xl border border-[#E8E2D8] bg-white p-6 lg:col-span-7">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-extrabold text-[#2D2A26]">
                  Quick Guest Check-In List ({stats.checkedInCount}/{stats.totalGuests})
                </h3>
              </div>
              <div className="mt-4 space-y-2">
                {eventGuests.map((g) => (
                  <div
                    key={g.id}
                    className="flex items-center justify-between rounded-2xl border border-[#F3EFE8] bg-[#FDFBF7] px-4 py-3"
                  >
                    <div>
                      <div className="text-xs font-bold text-[#2D2A26]">{g.name}</div>
                      <div className="text-[11px] text-[#6B6661]">
                        {g.qrToken} • {g.group} • {g.pax} pax
                      </div>
                    </div>
                    {g.checkedIn ? (
                      <button
                        type="button"
                        onClick={() => handleCheckIn({ guestId: g.id, undo: true })}
                        className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-[11px] font-bold text-emerald-800"
                      >
                        <Check className="h-3.5 w-3.5" /> Checked In (Undo)
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => handleCheckIn({ guestId: g.id })}
                        className="inline-flex items-center gap-1 rounded-full bg-[#A67C2E] px-3.5 py-1.5 text-[11px] font-bold text-white"
                      >
                        <UserCheck className="h-3.5 w-3.5" /> Check In
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "gifts" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <form
              onSubmit={handleAddGift}
              className="rounded-3xl border border-[#E8E2D8] bg-white p-6 space-y-3 lg:col-span-4 h-fit"
            >
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#2D2A26]">
                <Gift className="h-4 w-4 text-[#A67C2E]" />
                {lang === "km" ? "កត់ត្រាចំណងដៃភ្ញៀវ" : "Record Gift / ចំណងដៃ"}
              </div>
              <input
                type="text"
                required
                value={giftGuestName}
                onChange={(e) => setGiftGuestName(e.target.value)}
                placeholder="Guest Name"
                className="w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="number"
                  required
                  min={1}
                  value={giftAmount}
                  onChange={(e) => setGiftAmount(e.target.value)}
                  placeholder="Amount"
                  className="rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                />
                <select
                  value={giftCurrency}
                  onChange={(e) => setGiftCurrency(e.target.value as CurrencyCode)}
                  className="rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                >
                  <option value="USD">$ USD</option>
                  <option value="KHR">៛ KHR</option>
                </select>
              </div>
              <select
                value={giftMethod}
                onChange={(e) => setGiftMethod(e.target.value as GiftMethod)}
                className="w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
              >
                <option value="KHQR">KHQR</option>
                <option value="Cash">Cash (សាច់ប្រាក់)</option>
                <option value="ABA">ABA Transfer</option>
                <option value="ACLEDA">ACLEDA</option>
                <option value="Wing">Wing</option>
              </select>
              <input
                type="text"
                value={giftNote}
                onChange={(e) => setGiftNote(e.target.value)}
                placeholder="Note (optional)"
                className="w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
              />
              <button
                type="submit"
                className="gold-gradient-btn w-full rounded-full py-2.5 text-xs font-bold text-white"
              >
                + Log Contribution
              </button>
            </form>

            <div className="rounded-3xl border border-[#E8E2D8] bg-white p-6 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-4">
                <div className="flex gap-4">
                  <div className="rounded-2xl bg-[#FAF6EE] px-4 py-2">
                    <div className="text-[10px] font-bold text-[#6B6661]">TOTAL USD</div>
                    <div className="text-lg font-extrabold text-[#A67C2E]">
                      ${stats.totalUsd.toLocaleString()}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#FAF6EE] px-4 py-2">
                    <div className="text-[10px] font-bold text-[#6B6661]">TOTAL KHR</div>
                    <div className="text-lg font-extrabold text-[#A67C2E]">
                      {stats.totalKhr.toLocaleString()} ៛
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    downloadCsv(`gifts-${selectedSlug}.csv`, [
                      ["Guest Name", "Amount", "Currency", "Method", "Note", "Date"],
                      ...eventGifts.map((g) => [
                        g.guestName,
                        String(g.amount),
                        g.currency,
                        g.method,
                        g.note,
                        g.createdAt,
                      ]),
                    ])
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#E8E2D8] px-4 py-2 text-xs font-bold text-[#2D2A26]"
                >
                  <Download className="h-3.5 w-3.5 text-[#A67C2E]" />
                  Export Gifts CSV
                </button>
              </div>

              <div className="space-y-2">
                {eventGifts.map((g) => (
                  <div
                    key={g.id}
                    className="flex items-center justify-between rounded-2xl border border-[#F3EFE8] bg-[#FDFBF7] px-4 py-3 text-xs"
                  >
                    <div>
                      <div className="font-bold text-[#2D2A26]">{g.guestName}</div>
                      <div className="text-[11px] text-[#6B6661]">
                        {g.method} {g.note ? `• ${g.note}` : ""}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-extrabold text-[#A67C2E]">
                        {g.currency === "USD"
                          ? `$${g.amount.toLocaleString()}`
                          : `${g.amount.toLocaleString()} ៛`}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleDeleteGift(g.id)}
                        className="rounded-lg p-1.5 text-red-500 hover:bg-red-50"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "wishes" && (
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="rounded-3xl border border-[#E8E2D8] bg-white p-6 lg:col-span-6">
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#2D2A26]">
                <MessageSquareHeart className="h-4 w-4 text-[#A67C2E]" />
                {lang === "km" ? "គ្រប់គ្រងសារជូនពរ" : "Moderate Guest Wishes"} (
                {eventWishes.length})
              </div>
              <div className="mt-4 space-y-2.5">
                {eventWishes.map((w) => (
                  <div
                    key={w.id}
                    className="flex items-start justify-between gap-3 rounded-2xl border border-[#EFE9DF] bg-[#FDFBF7] p-3.5 text-xs"
                  >
                    <div>
                      <div className="font-bold text-[#A67C2E]">{w.guestName}</div>
                      <p className="mt-1 text-[#2D2A26]">{w.message}</p>
                    </div>
                    <div className="flex shrink-0 items-center gap-1">
                      <button
                        type="button"
                        onClick={() => handleToggleWish(w)}
                        className="rounded-lg border border-[#E8E2D8] bg-white p-1.5 text-[#2D2A26]"
                        title={w.approved ? "Hide wish" : "Approve wish"}
                      >
                        {w.approved ? (
                          <Eye className="h-3.5 w-3.5 text-emerald-600" />
                        ) : (
                          <EyeOff className="h-3.5 w-3.5 text-amber-600" />
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteWish(w.id)}
                        className="rounded-lg border border-[#E8E2D8] bg-white p-1.5 text-red-500"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={handleSaveSettings}
              className="rounded-3xl border border-[#E8E2D8] bg-white p-6 space-y-3 lg:col-span-6"
            >
              <div className="flex items-center gap-2 text-sm font-extrabold text-[#2D2A26]">
                <Settings className="h-4 w-4 text-[#A67C2E]" />
                {lang === "km"
                  ? "ការកំណត់ប្រព័ន្ធ និងម៉ាកយីហោ"
                  : "Global Site Branding & Security"}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="text-[11px] font-bold text-[#6B6661]">Brand Name</label>
                  <input
                    type="text"
                    value={settings.brandName}
                    onChange={(e) =>
                      setSettings({ ...settings, brandName: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#6B6661]">
                    Brand Name (KM)
                  </label>
                  <input
                    type="text"
                    value={settings.brandKm}
                    onChange={(e) =>
                      setSettings({ ...settings, brandKm: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#6B6661]">
                    Support Email
                  </label>
                  <input
                    type="email"
                    value={settings.supportEmail}
                    onChange={(e) =>
                      setSettings({ ...settings, supportEmail: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-bold text-[#6B6661]">
                    Support Phone
                  </label>
                  <input
                    type="text"
                    value={settings.supportPhone}
                    onChange={(e) =>
                      setSettings({ ...settings, supportPhone: e.target.value })
                    }
                    className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <div>
                <label className="text-[11px] font-bold text-[#6B6661]">
                  Admin Studio PIN (leave blank for open access)
                </label>
                <input
                  type="text"
                  value={settings.adminPin}
                  onChange={(e) =>
                    setSettings({ ...settings, adminPin: e.target.value })
                  }
                  placeholder="Optional PIN e.g. 1234"
                  className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2 text-xs"
                />
              </div>
              <button
                type="submit"
                disabled={savingSettings}
                className="gold-gradient-btn inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold text-white"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                {savingSettings ? "Saving..." : "Save Global Settings"}
              </button>
            </form>
          </div>
        )}
      </main>

      {showNewModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <form
            onSubmit={handleCreateEvent}
            className="w-full max-w-md rounded-3xl border border-[#E8E2D8] bg-white p-6 shadow-2xl space-y-4"
          >
            <h2 className="text-lg font-extrabold text-[#2D2A26]">
              {lang === "km" ? "បង្កើតធៀបឌីជីថលថ្មី" : "Create New Digital Theap"}
            </h2>
            <div>
              <label className="text-xs font-bold text-[#6B6661]">
                Select Template Preset
              </label>
              <select
                value={newTemplateId}
                onChange={(e) => setNewTemplateId(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2.5 text-xs"
              >
                {templates.map((tpl) => (
                  <option key={tpl.id} value={tpl.id}>
                    {tpl.code} — {tpl.nameEn} ({tpl.nameKm})
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="text-xs font-bold text-[#6B6661]">
                Event Title (English)
              </label>
              <input
                type="text"
                required
                value={newTitleEn}
                onChange={(e) => setNewTitleEn(e.target.value)}
                placeholder="e.g. Sokha & Bopha Wedding"
                className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2.5 text-xs"
              />
            </div>
            <div>
              <label className="text-xs font-bold text-[#6B6661]">
                Event Title (Khmer)
              </label>
              <input
                type="text"
                value={newTitleKm}
                onChange={(e) => setNewTitleKm(e.target.value)}
                placeholder="ឧ. មង្គលការ សុខា & បុប្ផា"
                className="mt-1 w-full rounded-xl border border-[#E8E2D8] px-3 py-2.5 text-xs"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowNewModal(false)}
                className="rounded-full border border-[#E8E2D8] px-4 py-2 text-xs font-bold text-[#6B6661]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={creatingEvent}
                className="gold-gradient-btn rounded-full px-5 py-2 text-xs font-bold text-white"
              >
                {creatingEvent ? "Creating..." : "Create & Customize"}
              </button>
            </div>
          </form>
        </div>
      )}

      {qrModalGuest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setQrModalGuest(null)}
        >
          <div
            className="w-full max-w-xs rounded-3xl border border-[#E8E2D8] bg-white p-6 text-center shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs font-bold uppercase tracking-wider text-[#A67C2E]">
              Guest Entrance QR Pass
            </div>
            <h3 className="mt-1 text-base font-extrabold text-[#2D2A26]">
              {qrModalGuest.name}
            </h3>
            <div className="mt-4 flex justify-center">
              <QrCodeBox
                value={qrModalGuest.qrToken}
                size={190}
                label={qrModalGuest.qrToken}
              />
            </div>
            <button
              type="button"
              onClick={() => setQrModalGuest(null)}
              className="mt-5 w-full rounded-full bg-[#FAF6EE] py-2 text-xs font-bold text-[#2D2A26]"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
