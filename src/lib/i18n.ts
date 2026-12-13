import { EventCategoryId, Language } from "@/types/theap";

export const CATEGORY_META: Record<
  EventCategoryId,
  {
    nameEn: string;
    nameKm: string;
    subEn: string;
    subKm: string;
    badgeColor: string;
  }
> = {
  wedding: {
    nameEn: "Wedding",
    nameKm: "អាពាហ៍ពិពាហ៍",
    subEn: "Khmer Traditional • Modern • Chinese-Khmer",
    subKm: "ប្រពៃណីខ្មែរ • សម័យ • ខ្មែរ-ចិន",
    badgeColor: "#A67C2E",
  },
  engagement: {
    nameEn: "Engagement",
    nameKm: "ពិធីភ្ជាប់ពាក្យ",
    subEn: "Khmer Traditional • Modern Engagement",
    subKm: "ភ្ជាប់ពាក្យប្រពៃណី • សម័យ",
    badgeColor: "#9E5E4B",
  },
  merit: {
    nameEn: "Longevity & Merit (Bochey Buon)",
    nameKm: "បុណ្យចម្រើនព្រះជន្ម និងបច្ច័យបួន",
    subEn: "Buddhist Ceremony & Four Requisites",
    subKm: "ពិធីបុណ្យសាសនា និងកតញ្ញូ",
    badgeColor: "#B38424",
  },
  housewarming: {
    nameEn: "House-Warming",
    nameKm: "ឡើងគេហដ្ឋានថ្មី",
    subEn: "Modern House-Warming Blessing",
    subKm: "សិរីមង្គលឡើងផ្ទះថ្មី",
    badgeColor: "#3B6E5C",
  },
  "wrist-tying": {
    nameEn: "Wrist Tying",
    nameKm: "ពិធីចងដៃ",
    subEn: "Khmer Traditional Wrist Tying",
    subKm: "ពិធីចងដៃប្រពៃណីខ្មែរ",
    badgeColor: "#8C3B3B",
  },
  birthday: {
    nameEn: "Birthday",
    nameKm: "ខួបកំណើត",
    subEn: "Kids • Milestone • Family Celebration",
    subKm: "អបអរសាទរខួបកំណើត",
    badgeColor: "#C46B3B",
  },
  "grand-opening": {
    nameEn: "Grand Opening",
    nameKm: "សម្ពោធហាង / ក្រុមហ៊ុន",
    subEn: "Corporate • Shop • Ribbon Cutting",
    subKm: "ពិធីបើកសម្ពោធអាជីវកម្មថ្មី",
    badgeColor: "#2C4E6E",
  },
};

export const UI_TEXT = {
  en: {
    nav: {
      home: "Home",
      categories: "Invitations",
      templates: "Templates",
      pricing: "Pricing",
      liveDemo: "Live Demo",
      faq: "FAQ",
      adminStudio: "Full-Control Studio",
    },
    hero: {
      badge: "FULL-CONTROL DIGITAL THEAP PLATFORM",
      keyFeatures: "KEY FEATURES",
      openDemo: "Open Live Card",
      openAdmin: "Open Full-Control Studio",
      scrollExplore: "Scroll to explore",
    },
    sections: {
      categoriesTitle: "Event Invitation Categories",
      categoriesSub:
        "Bilingual Khmer & English digital cards crafted for every sacred ceremony and modern celebration.",
      templatesTitle: "Interactive Templates & Live Demos",
      templatesSub:
        "Every template is 100% unlocked—preview live on mobile layout or clone straight into your Full-Control Studio.",
      pricingTitle: "Choose Your Plan (Or Self-Host Free)",
      pricingSub:
        "Transparent packages with full source-code ownership—no locked templates, no hidden fees.",
      faqTitle: "Frequently Asked Questions",
      helpTitle: "Ready to Launch Your Digital Theap?",
      helpSub:
        "Manage unlimited guests, KHQR gifts, bilingual wording, and QR check-ins from your own Full-Control Studio.",
    },
    invite: {
      honoredGuest: "Respectfully Inviting",
      openCard: "Open Invitation",
      saveTheDate: "Save The Date",
      days: "Days",
      hours: "Hours",
      mins: "Mins",
      secs: "Secs",
      schedule: "Ceremony Schedule",
      venueMap: "Venue & Map",
      openMap: "Open Google Maps",
      gallery: "Photo Gallery",
      rsvpTitle: "Confirm Attendance (RSVP)",
      rsvpYes: "Joyfully Attending",
      rsvpNo: "Unable to Attend",
      paxLabel: "Number of Guests",
      nameLabel: "Your Full Name",
      phoneLabel: "Phone / Telegram",
      noteLabel: "Dietary or Note",
      submitRsvp: "Confirm RSVP",
      rsvpSuccess: "Thank you! Your RSVP has been recorded.",
      qrPassTitle: "Personal Entrance QR Pass",
      qrPassSub: "Present this QR code at the reception desk for quick check-in.",
      khqrTitle: "Digital Blessing Gift (KHQR)",
      khqrSub: "Send a congratulatory gift via KHQR or record your transfer below.",
      recordGift: "Log Gift Transfer",
      wishesTitle: "Blessings & Guest Wishes",
      wishPlaceholder: "Write your warm wishes for the hosts...",
      sendWish: "Send Blessing",
      wishSuccess: "Your blessing has been posted!",
      thankYou: "With Deepest Gratitude",
    },
    admin: {
      title: "Full-Control Digital Theap Studio",
      subtitle: "Manage events, templates, guests, QR check-in, KHQR gifts, and site settings.",
      tabs: {
        overview: "Overview",
        builder: "Card Builder",
        guests: "Guests & Links",
        checkin: "QR Check-In",
        gifts: "Gifts (ចំណងដៃ)",
        wishes: "Wishes & Settings",
      },
    },
  },
  km: {
    nav: {
      home: "ទំព័រដើម",
      categories: "ប្រភេទធៀប",
      templates: "គំរូធៀប",
      pricing: "តម្លៃ",
      liveDemo: "មើលគំរូផ្ទាល់",
      faq: "សំណួរញឹកញាប់",
      adminStudio: "គ្រប់គ្រងពេញលេញ",
    },
    hero: {
      badge: "ប្រព័ន្ធធៀបអេឡិចត្រូនិក FULL-CONTROL",
      keyFeatures: "ការផ្ដល់ជូនរួមមាន",
      openDemo: "បើកមើលធៀបគំរូ",
      openAdmin: "ចូលផ្ទាំងគ្រប់គ្រង",
      scrollExplore: "រំកិលចុះក្រោម",
    },
    sections: {
      categoriesTitle: "ប្រភេទធៀបអញ្ជើញឌីជីថល",
      categoriesSub:
        "ធៀបអញ្ជើញភាសាខ្មែរ និងអង់គ្លេស រចនាឡើងសម្រាប់ពិធីមង្គលការ បុណ្យ និងកម្មវិធីសំខាន់ៗគ្រប់ប្រភេទ។",
      templatesTitle: "គំរូធៀប និងការបង្ហាញផ្ទាល់",
      templatesSub:
        "គំរូទាំងអស់អាចមើលសាកល្បងផ្ទាល់ និងកែសម្រួលបាន ១០០% ដោយសេរីនៅក្នុងផ្ទាំងគ្រប់គ្រង។",
      pricingTitle: "ជ្រើសរើសកញ្ចប់សេវាកម្ម (ឬប្រើប្រាស់ផ្ទាល់ខ្លួន)",
      pricingSub:
        "គ្រប់គ្រងទិន្នន័យ និងកូដប្រភពដោយខ្លួនឯងពេញលេញ គ្មានការចាក់សោគំរូ។",
      faqTitle: "សំណួរដែលសួរញឹកញាប់",
      helpTitle: "ត្រៀមខ្លួនបង្កើតធៀបឌីជីថលរបស់អ្នកហើយឬនៅ?",
      helpSub:
        "គ្រប់គ្រងបញ្ជីភ្ញៀវ ចំណងដៃ KHQR ពាក្យពេចន៍ធៀប និងការស្កេន QR ចូលរួមក្នុងកន្លែងតែមួយ។",
    },
    invite: {
      honoredGuest: "សូមគោរពអញ្ជើញ",
      openCard: "បើកធៀបអញ្ជើញ",
      saveTheDate: "កាលបរិច្ឆេទពិធី",
      days: "ថ្ងៃ",
      hours: "ម៉ោង",
      mins: "នាទី",
      secs: "វិនាទី",
      schedule: "កម្មវិធីពិធី",
      venueMap: "ទីតាំងកម្មវិធី និងផែនទី",
      openMap: "បើកផែនទី Google Maps",
      gallery: "កម្រងរូបភាព",
      rsvpTitle: "បញ្ជាក់ការចូលរួម (RSVP)",
      rsvpYes: "នឹងអញ្ជើញចូលរួម",
      rsvpNo: "សូមអភ័យទោស មិនអាចចូលរួម",
      paxLabel: "ចំនួនភ្ញៀវ",
      nameLabel: "ឈ្មោះពេញរបស់អ្នក",
      phoneLabel: "លេខទូរស័ព្ទ / Telegram",
      noteLabel: "កំណត់សម្គាល់បន្ថែម",
      submitRsvp: "បញ្ជាក់ការចូលរួម",
      rsvpSuccess: "សូមអរគុណ! ការបញ្ជាក់របស់អ្នកត្រូវបានកត់ត្រា។",
      qrPassTitle: "លេខកូដ QR សម្រាប់ចូលរួម",
      qrPassSub: "សូមបង្ហាញ QR Code នេះនៅតុទទួលភ្ញៀវពេលអញ្ជើញមកដល់។",
      khqrTitle: "ចំណងដៃតាមរយៈ KHQR",
      khqrSub: "លោកអ្នកអាចស្កេន KHQR ឬកត់ត្រាការផ្ទេរប្រាក់ចំណងដៃខាងក្រោម។",
      recordGift: "កត់ត្រាចំណងដៃ",
      wishesTitle: "សារជូនពរសិរីមង្គល",
      wishPlaceholder: "សរសេរពាក្យជូនពរដល់ម្ចាស់កម្មវិធី...",
      sendWish: "ផ្ញើសារជូនពរ",
      wishSuccess: "សារជូនពររបស់អ្នកត្រូវបានផ្ញើដោយជោគជ័យ!",
      thankYou: "សូមថ្លែងអំណរគុណយ៉ាងជ្រាលជ្រៅ",
    },
    admin: {
      title: "ផ្ទាំងគ្រប់គ្រង Digital Theap ពេញលេញ",
      subtitle: "គ្រប់គ្រងកម្មវិធី គំរូធៀប បញ្ជីភ្ញៀវ ស្កេន QR ចំណងដៃ KHQR និងការកំណត់ប្រព័ន្ធ។",
      tabs: {
        overview: "ទិដ្ឋភាពទូទៅ",
        builder: "កែសម្រួលធៀប",
        guests: "ភ្ញៀវ និងតំណភ្ជាប់",
        checkin: "ស្កេន QR ចូលរួម",
        gifts: "គ្រប់គ្រងចំណងដៃ",
        wishes: "សារជូនពរ និងការកំណត់",
      },
    },
  },
} as const;

export function t(lang: Language) {
  return UI_TEXT[lang];
}
