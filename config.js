/*
  Everything you are likely to change lives in this file.
  Edit the values, save, and upload the file again to GitHub.
  The wedding date is NOT in this file. It lives in reveal/reveal.js and appears only after the reveal time.
*/
window.INVITE = {
  groom: "Bhaswanth",
  bride: "Deepthi",

  // The Lagna Patrika event (India time).
  event: {
    date: "2026-12-30",      // YYYY-MM-DD
    time: "08:00",           // start, 24-hour clock
    endTime: "14:00",        // used only for the calendar entry
    tzOffset: "+05:30",
    tzName: "Asia/Kolkata"
  },

  // From this moment, tapping the wax seal reveals the bride and groom and the wedding date.
  revealAt: "2026-12-30T11:00:00+05:30",

  venue: {
    name: "Usha Enclave",
    address: "Sri Nagar Colony, Hyderabad",
    // Better: open the exact place in Google Maps, tap Share, and paste that link here.
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Usha+Enclave+Sri+Nagar+Colony+Hyderabad"
  },

  // Guests' replies go to this WhatsApp number (country code first, no plus sign or spaces).
  whatsapp: "919000009402",

  // Numbers shown for guests who prefer to call or message (10 digits, India).
  phones: ["9000009402", "6305817562", "9000999402", "9000999403"],

  // Optional: the public address of this page, used when guests tap Share or Copy link.
  // Leave empty to use whatever address the page is opened from.
  shareUrl: ""
};
