/*
  Everything you are likely to change lives in this file.
  Edit the values, save, and upload the file again to GitHub.
  The wedding date is not on this page on purpose. It is revealed at the event.
*/
window.INVITE = {
  groom: { en: "Bhaswanth", te: "భాస్వంత్" },
  bride: { en: "Deepthi", te: "దీప్తి" },

  // The Lagana Patrika event.
  event: {
    date: "2026-12-30",      // YYYY-MM-DD
    time: "09:00",           // start, 24-hour clock
    endTime: "13:00",        // used only for the calendar entry
    tzOffset: "+05:30",      // India
    tzName: "Asia/Kolkata"
  },

  venue: {
    name: { en: "Usha Enclave", te: "ఉష ఎన్‌క్లేవ్" },
    address: { en: "Sri Nagar Colony, Hyderabad", te: "శ్రీనగర్ కాలనీ, హైదరాబాద్" },
    // Better: open the exact place in Google Maps, tap Share, and paste that link here.
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Usha+Enclave+Sri+Nagar+Colony+Hyderabad"
  },

  // Guests' replies go to this WhatsApp number (country code first, no plus sign or spaces).
  whatsapp: "919000009402",

  // Numbers shown for guests who prefer to call (10 digits, India).
  phones: ["9000999402", "9000999403"],

  // Language the page opens in: "te" for Telugu or "en" for English.
  defaultLang: "te"
};
