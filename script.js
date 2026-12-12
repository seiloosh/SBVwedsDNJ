(function () {
  "use strict";

  var C = window.INVITE;
  var root = document.documentElement;
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  function $(id) { return document.getElementById(id); }
  function pad(n) { return String(n).padStart(2, "0"); }

  /* ---------- Words ---------- */
  var I18N = {
    en: {
      title: "Lagana Patrika",
      gateSub: "You are invited",
      open: "Open the invitation",
      artLabel: "Tap the illustration to shower flower petals",
      kicker: "Shubhamastu! You are warmly invited",
      inviteLine: "to our Lagana Patrika",
      msg: "With the blessings of our elders, the patrika is written. Come to our home, bless us, and be there when its secret is read out.",
      shower: "Shower petals",
      detHead: "Join us at home",
      dDateL: "Date", dTimeL: "Time", dPlaceL: "Place",
      dTime: "From 9:00 AM onwards",
      mapBtn: "Open in Maps",
      btnIcs: "Add to my calendar",
      btnGcal: "Google Calendar",
      sealHead: "The wedding date is sealed",
      sealLabel: "Tap the wax seal",
      sealText: "It is written inside the patrika and will be opened only at the Lagana Patrika. Tap the seal if you dare.",
      sealMsgs: [
        "Not yet! The elders hold the key.",
        "Nice try. Come on 30 December to find out.",
        "Patience. Good news is for those who attend.",
        "Shhh. It is a secret until the morning of the Lagana Patrika."
      ],
      cdHead: "Until the Lagana Patrika",
      cdDays: "Days", cdHours: "Hours", cdMin: "Minutes", cdSec: "Seconds",
      cdNow: "It is happening now. Welcome!",
      cdDone: "Thank you for your blessings.",
      rsvpHead: "Will you come?",
      rsvpText: "Let us know, so that we can welcome you properly.",
      nameL: "Your name",
      guestsL: "Number of guests",
      fewer: "Fewer guests", more: "More guests",
      btnYes: "Yes, we will come",
      btnNo: "Sorry, we cannot make it",
      nameErr: "Please type your name first.",
      callHead: "Prefer to call?",
      shareHead: "Share the invitation",
      shareText: "Pass it on to the family and friends who should be there.",
      btnWa: "Share on WhatsApp",
      btnShare: "Share",
      btnCopy: "Copy link",
      copied: "Link copied",
      copyFail: "Could not copy. Copy the address from your browser.",
      langBtn: "తెలుగు"
    },
    te: {
      title: "లగ్న పత్రిక",
      gateSub: "మీకు ఆహ్వానం",
      open: "ఆహ్వానాన్ని తెరవండి",
      artLabel: "పూల వర్షం కోసం చిత్రాన్ని తాకండి",
      kicker: "శుభమస్తు! మీకు సాదర ఆహ్వానం",
      inviteLine: "మా లగ్న పత్రిక శుభ కార్యక్రమానికి",
      msg: "పెద్దల ఆశీస్సులతో పత్రిక రాయబడింది. మా ఇంటికి విచ్చేసి, మమ్మల్ని ఆశీర్వదించండి. పత్రికలోని రహస్యాన్ని చదివి వినిపించే వేళ మాతో ఉండండి.",
      shower: "పూల వర్షం కురిపించండి",
      detHead: "మా ఇంటికి రండి",
      dDateL: "తేదీ", dTimeL: "సమయం", dPlaceL: "స్థలం",
      dTime: "ఉదయం 9:00 గంటల నుండి",
      mapBtn: "మ్యాప్‌లో చూడండి",
      btnIcs: "నా క్యాలెండర్‌లో చేర్చు",
      btnGcal: "గూగుల్ క్యాలెండర్",
      sealHead: "పెళ్లి తేదీ ముద్ర వేయబడింది",
      sealLabel: "మైనపు ముద్రను తాకండి",
      sealText: "ఆ తేదీ పత్రిక లోపల రాయబడింది. లగ్న పత్రిక రోజునే దాన్ని తెరుస్తారు. ధైర్యం ఉంటే ముద్రను తాకండి.",
      sealMsgs: [
        "ఇంకా కాదు! తాళం పెద్దల దగ్గర ఉంది.",
        "మంచి ప్రయత్నం. తెలుసుకోవాలంటే 30 డిసెంబర్‌కు రండి.",
        "ఓపిక పట్టండి. శుభవార్త వచ్చినవారికే.",
        "ష్‌! లగ్న పత్రిక రోజు ఉదయం వరకు ఇది రహస్యం."
      ],
      cdHead: "లగ్న పత్రిక శుభ ఘడియకు ఇంకా",
      cdDays: "రోజులు", cdHours: "గంటలు", cdMin: "నిమిషాలు", cdSec: "సెకన్లు",
      cdNow: "శుభ కార్యక్రమం ఇప్పుడే జరుగుతోంది. స్వాగతం!",
      cdDone: "మీ ఆశీస్సులకు ధన్యవాదాలు.",
      rsvpHead: "మీరు వస్తారా?",
      rsvpText: "మిమ్మల్ని సరిగా స్వాగతించడానికి మాకు తెలియజేయండి.",
      nameL: "మీ పేరు",
      guestsL: "వచ్చే వారి సంఖ్య",
      fewer: "తక్కువ మంది", more: "ఎక్కువ మంది",
      btnYes: "అవును, మేము వస్తాము",
      btnNo: "క్షమించండి, రాలేము",
      nameErr: "ముందు మీ పేరు రాయండి.",
      callHead: "ఫోన్ చేయాలనుకుంటున్నారా?",
      shareHead: "ఆహ్వానాన్ని పంచుకోండి",
      shareText: "మాతో ఉండాల్సిన బంధుమిత్రులకు దీన్ని పంపండి.",
      btnWa: "వాట్సాప్‌లో పంపండి",
      btnShare: "షేర్ చేయండి",
      btnCopy: "లింక్ కాపీ చేయండి",
      copied: "లింక్ కాపీ అయింది",
      copyFail: "కాపీ కాలేదు. బ్రౌజర్ అడ్రస్ నుంచి కాపీ చేయండి.",
      langBtn: "English"
    }
  };
  var MONTHS = {
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    te: ["జనవరి", "ఫిబ్రవరి", "మార్చి", "ఏప్రిల్", "మే", "జూన్", "జూలై", "ఆగస్టు", "సెప్టెంబర్", "అక్టోబర్", "నవంబర్", "డిసెంబర్"]
  };
  var DAYS = {
    en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
    te: ["ఆదివారం", "సోమవారం", "మంగళవారం", "బుధవారం", "గురువారం", "శుక్రవారం", "శనివారం"]
  };

  var lang = C.defaultLang === "en" ? "en" : "te";
  try {
    var saved = localStorage.getItem("lp-lang");
    if (saved === "en" || saved === "te") lang = saved;
  } catch (e) { /* storage can be blocked */ }

  function t() { return I18N[lang]; }
  function pick(obj) { return obj ? (obj[lang] || obj.en || "") : ""; }

  var E = C.event;
  var dp = E.date.split("-").map(Number);
  var wd = new Date(Date.UTC(dp[0], dp[1] - 1, dp[2])).getUTCDay();
  var startMs = new Date(E.date + "T" + E.time + ":00" + E.tzOffset).getTime();
  var endMs = new Date(E.date + "T" + E.endTime + ":00" + E.tzOffset).getTime();

  function dateText(l) { return DAYS[l][wd] + ", " + dp[2] + " " + MONTHS[l][dp[1] - 1] + " " + dp[0]; }
  function namesLine(l) { return C.groom[l] + " & " + C.bride[l]; }
  function pageUrl() { return location.href.split("#")[0]; }
  function placeLine(l) {
    var v = C.venue;
    return (v.name[l] || v.name.en) + ", " + (v.address[l] || v.address.en);
  }
  function plainTime(l) { return l === "te" ? "ఉదయం 9:00" : "9:00 AM"; }

  /* ---------- Apply language ---------- */
  var sealIdx = -1;
  function applyLang() {
    var s = t();
    root.lang = lang;
    document.querySelectorAll("[data-i]").forEach(function (el) {
      var key = el.getAttribute("data-i");
      if (s[key] != null) el.textContent = s[key];
    });
    document.querySelectorAll("[data-i-label]").forEach(function (el) {
      var key = el.getAttribute("data-i-label");
      if (s[key] != null) el.setAttribute("aria-label", s[key]);
    });
    $("langToggle").textContent = s.langBtn;
    $("langToggle").setAttribute("lang", lang === "te" ? "en" : "te");
    $("names").textContent = namesLine(lang);
    $("factDate").textContent = dateText(lang);
    $("factTime").textContent = s.dTime;
    $("factPlace").textContent = pick(C.venue.name);
    $("factAddr").textContent = pick(C.venue.address);
    $("mapBtn").href = C.venue.mapUrl;
    $("gcalBtn").href = gcalUrl();
    $("sealMsg").textContent = sealIdx >= 0 ? s.sealMsgs[sealIdx % s.sealMsgs.length] : "";

    var shareMsg = "\u0C36\u0C41\u0C2D\u0C2E\u0C38\u0C4D\u0C24\u0C41! " + s.title + " | " + namesLine(lang) + "\n" +
      dateText(lang) + ", " + (lang === "te" ? s.dTime : "from 9:00 AM") + "\n" + placeLine(lang) + "\n" + pageUrl();
    $("waBtn").href = "https://wa.me/?text=" + encodeURIComponent(shareMsg);
    tick();
  }

  /* ---------- Phones ---------- */
  (function () {
    var box = $("callNums");
    (C.phones || []).forEach(function (n) {
      var a = document.createElement("a");
      a.href = "tel:+91" + n;
      a.textContent = n.slice(0, 5) + " " + n.slice(5);
      box.appendChild(a);
    });
    $("callNums").parentNode.hidden = !(C.phones && C.phones.length);
  })();

  /* ---------- Countdown ---------- */
  function tick() {
    var now = Date.now(), diff = startMs - now;
    var grid = $("cdGrid"), msg = $("cdMsg");
    if (diff > 0) {
      var s = Math.floor(diff / 1000);
      $("cdD").textContent = Math.floor(s / 86400);
      $("cdH").textContent = pad(Math.floor((s % 86400) / 3600));
      $("cdM").textContent = pad(Math.floor((s % 3600) / 60));
      $("cdS").textContent = pad(s % 60);
      grid.hidden = false; msg.hidden = true;
    } else {
      grid.hidden = true; msg.hidden = false;
      msg.textContent = now < endMs ? t().cdNow : t().cdDone;
    }
  }
  setInterval(tick, 1000);

  /* ---------- Calendar ---------- */
  function utcStamp(d) {
    return d.getUTCFullYear() + pad(d.getUTCMonth() + 1) + pad(d.getUTCDate()) + "T" +
      pad(d.getUTCHours()) + pad(d.getUTCMinutes()) + pad(d.getUTCSeconds()) + "Z";
  }
  function icsEscape(s) { return String(s).replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\n/g, "\\n"); }
  function fold(line) {
    var out = [];
    while (line.length > 70) { out.push(line.slice(0, 70)); line = " " + line.slice(70); }
    out.push(line);
    return out.join("\r\n");
  }
  function eventTitle() { return "Lagana Patrika: " + namesLine("en"); }
  function eventNote() { return "Lagana Patrika at home, from 9:00 AM onwards. Please come and bless us. " + pageUrl(); }
  function eventPlace() { return placeLine("en"); }
  function buildIcs() {
    var lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Lagana Patrika//EN", "CALSCALE:GREGORIAN", "METHOD:PUBLISH", "BEGIN:VEVENT",
      "UID:lagana-patrika-" + E.date + "@invitation",
      "DTSTAMP:" + utcStamp(new Date()),
      "DTSTART:" + utcStamp(new Date(startMs)),
      "DTEND:" + utcStamp(new Date(endMs)),
      "SUMMARY:" + icsEscape(eventTitle()),
      "DESCRIPTION:" + icsEscape(eventNote()),
      "LOCATION:" + icsEscape(eventPlace())];
    ["-P1D", "-PT2H"].forEach(function (trig) {
      lines.push("BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:" + icsEscape(eventTitle()), "TRIGGER:" + trig, "END:VALARM");
    });
    lines.push("END:VEVENT", "END:VCALENDAR");
    return lines.map(fold).join("\r\n") + "\r\n";
  }
  function gcalUrl() {
    var f = function (time) { return E.date.replace(/-/g, "") + "T" + time.replace(":", "") + "00"; };
    return "https://calendar.google.com/calendar/render?action=TEMPLATE&text=" + encodeURIComponent(eventTitle()) +
      "&dates=" + f(E.time) + "/" + f(E.endTime) + "&ctz=" + encodeURIComponent(E.tzName) +
      "&details=" + encodeURIComponent(eventNote()) + "&location=" + encodeURIComponent(eventPlace());
  }
  $("icsBtn").addEventListener("click", function () {
    var a = document.createElement("a");
    a.href = "data:text/calendar;charset=utf-8," + encodeURIComponent(buildIcs());
    a.download = "lagana-patrika.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
  });

  /* ---------- Toast and links ---------- */
  var toastTimer = 0;
  function toast(text) {
    var el = $("toast");
    el.textContent = text;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2600);
  }
  function openLink(url) {
    var a = document.createElement("a");
    a.href = url; a.target = "_blank"; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- RSVP ---------- */
  var guests = 1;
  function setGuests(n) {
    guests = Math.max(1, Math.min(12, n));
    $("guestCount").textContent = guests;
  }
  $("minusBtn").addEventListener("click", function () { setGuests(guests - 1); });
  $("plusBtn").addEventListener("click", function () { setGuests(guests + 1); });

  function rsvp(coming) {
    var name = $("guestName").value.replace(/\s+/g, " ").trim();
    var err = $("nameErr");
    if (!name) {
      err.textContent = t().nameErr; err.hidden = false;
      $("guestName").focus();
      return;
    }
    err.hidden = true;
    var d = dateText(lang), msg;
    if (lang === "te") {
      msg = coming
        ? "నమస్కారం! నేను " + name + ". మేము " + guests + " మంది " + d + " ఉదయం 9:00 నుండి మీ లగ్న పత్రిక కార్యక్రమానికి వస్తాము. కలుసుకోవడానికి ఎదురుచూస్తున్నాము!"
        : "నమస్కారం! నేను " + name + ". క్షమించండి, " + d + " నాటి మీ లగ్న పత్రిక కార్యక్రమానికి రాలేకపోతున్నాము. మా ఆశీస్సులు, శుభాకాంక్షలు మీకు ఎప్పుడూ ఉంటాయి.";
    } else {
      msg = coming
        ? "Namaskaram! This is " + name + ". " + (guests === 1 ? "I" : "We") + " will come to your Lagana Patrika on " + d + ", from 9:00 AM. Number of guests: " + guests + ". Looking forward to it!"
        : "Namaskaram! This is " + name + ". We are sorry we cannot make it to your Lagana Patrika on " + d + ", but you have our blessings and best wishes.";
    }
    openLink("https://wa.me/" + C.whatsapp + "?text=" + encodeURIComponent(msg));
  }
  $("rsvpForm").addEventListener("submit", function (e) { e.preventDefault(); rsvp(true); });
  $("noBtn").addEventListener("click", function () { rsvp(false); });

  /* ---------- Share ---------- */
  if (navigator.share) {
    $("shareBtn").hidden = false;
    $("shareBtn").addEventListener("click", function () {
      navigator.share({ title: t().title, text: namesLine(lang) + ". " + dateText(lang), url: pageUrl() }).catch(function () {});
    });
  }
  $("copyBtn").addEventListener("click", function () {
    var url = pageUrl();
    function fallback() {
      try {
        var ta = document.createElement("textarea");
        ta.value = url; ta.setAttribute("readonly", "");
        ta.style.position = "fixed"; ta.style.opacity = "0";
        document.body.appendChild(ta); ta.select();
        var ok = document.execCommand("copy");
        ta.remove();
        toast(ok ? t().copied : t().copyFail);
      } catch (e) { toast(t().copyFail); }
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () { toast(t().copied); }, fallback);
    } else { fallback(); }
  });

  /* ---------- Petals ---------- */
  var cv = $("petals"), cx = cv.getContext("2d");
  var petals = [], raf = 0, vw = 0, vh = 0;
  var COLORS = ["#f2b320", "#ef7d1a", "#e2492f", "#fff1cf", "#f08fb0", "#ffd45a"];
  function sizeCanvas() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    vw = window.innerWidth; vh = window.innerHeight;
    cv.width = vw * dpr; cv.height = vh * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  function rand(a, b) { return a + Math.random() * (b - a); }
  function shower(n) {
    if (reduce) return;
    if (!cv.width) sizeCanvas();
    for (var i = 0; i < n; i++) {
      petals.push({
        x: rand(0, vw), y: rand(-vh * 0.5, -10), vy: rand(1.4, 3.2), drift: rand(-0.5, 0.5),
        sway: rand(0.6, 1.6), phase: rand(0, 6.28), r: rand(5, 10), rot: rand(0, 6.28), vr: rand(-0.05, 0.05),
        color: COLORS[(Math.random() * COLORS.length) | 0]
      });
    }
    if (!raf) raf = requestAnimationFrame(frame);
  }
  function frame() {
    cx.clearRect(0, 0, vw, vh);
    for (var i = 0; i < petals.length; i++) {
      var p = petals[i];
      p.phase += 0.04; p.rot += p.vr;
      p.y += p.vy; p.x += p.drift + Math.sin(p.phase) * p.sway;
      cx.save();
      cx.translate(p.x, p.y); cx.rotate(p.rot);
      cx.scale(1, 0.45 + 0.55 * Math.abs(Math.cos(p.phase)));
      cx.fillStyle = p.color;
      cx.beginPath(); cx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2); cx.fill();
      cx.restore();
    }
    petals = petals.filter(function (p) { return p.y < vh + 30; });
    if (petals.length) { raf = requestAnimationFrame(frame); }
    else { raf = 0; cx.clearRect(0, 0, vw, vh); }
  }
  window.addEventListener("resize", sizeCanvas);
  $("showerBtn").addEventListener("click", function () { shower(130); });
  $("art").addEventListener("click", function () { shower(80); });

  /* ---------- Sparkles on the illustration ---------- */
  (function () {
    var box = $("sparkles"), pts = [
      [12, 18], [88, 16], [6, 46], [94, 44], [20, 8], [80, 7], [50, 4], [10, 70], [91, 72], [30, 92], [70, 93], [50, 30], [36, 24], [66, 26]
    ];
    pts.forEach(function (p, i) {
      var s = document.createElement("span");
      s.className = "sp";
      s.style.left = p[0] + "%"; s.style.top = p[1] + "%";
      s.style.setProperty("--s", (10 + (i % 4) * 4) + "px");
      s.style.animationDelay = (-(i * 0.47) % 3.4).toFixed(2) + "s";
      box.appendChild(s);
    });
  })();

  /* ---------- Sealed date ---------- */
  $("sealBtn").addEventListener("click", function () {
    var btn = $("sealBtn");
    sealIdx = (sealIdx + 1) % t().sealMsgs.length;
    $("sealMsg").textContent = t().sealMsgs[sealIdx];
    btn.classList.remove("shake");
    void btn.offsetWidth;
    btn.classList.add("shake");
    shower(18);
  });

  /* ---------- Gate ---------- */
  function tileSvg() {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200"><defs><radialGradient id="g" cx="50%" cy="42%" r="75%"><stop offset="0" stop-color="#7d5128"/><stop offset="1" stop-color="#2a1609"/></radialGradient></defs>';
    s += '<rect width="200" height="200" fill="#1f0f07"/>';
    s += '<rect x="8" y="8" width="184" height="184" rx="5" fill="url(#g)" stroke="#d9a84a" stroke-width="3"/>';
    s += '<rect x="17" y="17" width="166" height="166" rx="3" fill="none" stroke="#a9763a" stroke-width="1.4"/>';
    [[24, 24], [176, 24], [24, 176], [176, 176]].forEach(function (c) { s += '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="4.5" fill="#d9a84a"/>'; });
    var i, a;
    for (i = 0; i < 24; i++) {
      a = i * 15 * Math.PI / 180;
      s += '<circle cx="' + (100 + Math.cos(a) * 68).toFixed(1) + '" cy="' + (100 + Math.sin(a) * 68).toFixed(1) + '" r="2" fill="#c8963e"/>';
    }
    for (i = 0; i < 16; i++) s += '<ellipse cx="100" cy="62" rx="6.5" ry="20" fill="#b98642" stroke="#e5bd6a" stroke-width="1" transform="rotate(' + (i * 22.5) + ' 100 100)"/>';
    for (i = 0; i < 8; i++) s += '<ellipse cx="100" cy="76" rx="5" ry="12" fill="#5b3716" stroke="#e5bd6a" stroke-width=".8" transform="rotate(' + (i * 45 + 22.5) + ' 100 100)"/>';
    s += '<circle cx="100" cy="100" r="17" fill="#2a1609" stroke="#e5bd6a" stroke-width="2"/><circle cx="100" cy="100" r="9" fill="#d9a84a"/><circle cx="100" cy="100" r="3.5" fill="#2a1609"/></svg>';
    return 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")';
  }

  var NS = "http://www.w3.org/2000/svg";
  function buildToran() {
    var svg = $("toran");
    var w = Math.max(320, window.innerWidth), h = 130;
    svg.setAttribute("viewBox", "0 0 " + w + " " + h);
    svg.setAttribute("preserveAspectRatio", "xMidYMin slice");
    while (svg.firstChild) svg.removeChild(svg.firstChild);
    var sag = Math.min(64, w * 0.08);
    var curve = document.createElementNS(NS, "path");
    curve.setAttribute("d", "M -12 8 Q " + (w / 2) + " " + (8 + sag * 2) + " " + (w + 12) + " 8");
    curve.setAttribute("fill", "none"); curve.setAttribute("stroke", "#6b4423"); curve.setAttribute("stroke-width", "2.5");
    svg.appendChild(curve);
    var total = curve.getTotalLength(), step = 21, leaves = [], flowers = [], i = 0, d;
    for (d = 8; d < total - 4; d += step, i++) {
      var p = curve.getPointAtLength(d), q = curve.getPointAtLength(d + 1);
      var ang = Math.atan2(q.y - p.y, q.x - p.x) * 180 / Math.PI;
      if (i % 3 === 2) flowers.push({ x: p.x, y: p.y, ang: ang });
      else leaves.push({ x: p.x, y: p.y, ang: ang, k: i % 2 ? 0.85 : 1.1, dark: i % 4 < 2 });
    }
    leaves.forEach(function (l) {
      var g = document.createElementNS(NS, "g");
      g.setAttribute("transform", "translate(" + l.x.toFixed(1) + " " + l.y.toFixed(1) + ") rotate(" + l.ang.toFixed(1) + ") scale(" + l.k + ")");
      var leaf = document.createElementNS(NS, "path");
      leaf.setAttribute("d", "M0 0 C 8 10 8 28 0 48 C -8 28 -8 10 0 0 Z");
      leaf.setAttribute("fill", l.dark ? "#1d6b38" : "#34914f"); leaf.setAttribute("stroke", "#0f4a28"); leaf.setAttribute("stroke-width", "0.8");
      var vein = document.createElementNS(NS, "path");
      vein.setAttribute("d", "M0 3 L0 42"); vein.setAttribute("stroke", "#0f4a28"); vein.setAttribute("stroke-width", "0.8");
      g.appendChild(leaf); g.appendChild(vein); svg.appendChild(g);
    });
    flowers.forEach(function (f) {
      var g = document.createElementNS(NS, "g");
      g.setAttribute("transform", "translate(" + f.x.toFixed(1) + " " + (f.y + 8).toFixed(1) + ") rotate(" + f.ang.toFixed(1) + ")");
      [[11, "#ef7d1a"], [7.5, "#f2b320"], [3.5, "#ffd45a"]].forEach(function (c) {
        var ci = document.createElementNS(NS, "circle");
        ci.setAttribute("r", c[0]); ci.setAttribute("fill", c[1]); g.appendChild(ci);
      });
      svg.appendChild(g);
    });
  }

  var gate = $("gate");
  var opened = false;
  gate.style.setProperty("--tile-img", tileSvg());
  buildToran();
  window.addEventListener("resize", function () { if (!opened) buildToran(); });

  function openGate() {
    if (opened) return;
    opened = true;
    root.classList.add("opened");
    gate.classList.add("open");
    var done = function () {
      gate.hidden = true;
      gate.style.display = "none";
      try { $("page").focus({ preventScroll: true }); } catch (e) { /* ignore */ }
    };
    if (reduce) { done(); return; }
    setTimeout(function () { shower(120); }, 650);
    setTimeout(done, 1900);
  }
  $("openBtn").addEventListener("click", openGate);
  try { $("openBtn").focus({ preventScroll: true }); } catch (e) { /* ignore */ }

  /* ---------- Go ---------- */
  $("langToggle").addEventListener("click", function () {
    lang = lang === "te" ? "en" : "te";
    try { localStorage.setItem("lp-lang", lang); } catch (e) { /* ignore */ }
    applyLang();
  });
  applyLang();
})();
