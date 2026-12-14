(function () {
  "use strict";

  var C = window.INVITE;
  if (!C) return;
  var root = document.documentElement;
  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  function $(id) { return document.getElementById(id); }
  function pad(n) { return String(n).padStart(2, "0"); }
  function rand(a, b) { return a + Math.random() * (b - a); }

  /* ---------- Dates and words ---------- */
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  var DAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

  var E = C.event;
  var dp = E.date.split("-").map(Number);
  var wd = new Date(Date.UTC(dp[0], dp[1] - 1, dp[2])).getUTCDay();
  var startMs = new Date(E.date + "T" + E.time + ":00" + E.tzOffset).getTime();
  var endMs = new Date(E.date + "T" + E.endTime + ":00" + E.tzOffset).getTime();
  var revealMs = new Date(C.revealAt).getTime();

  function clock12(hhmm) {
    var p = hhmm.split(":").map(Number), h = p[0];
    var ap = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return h + ":" + pad(p[1]) + " " + ap;
  }
  var evDay = dp[2] + " " + MONTHS[dp[1] - 1];
  var dateText = DAYS[wd] + ", " + evDay + " " + dp[0];
  var timeText = "From " + clock12(E.time) + " onwards";
  var revealClock = clock12(C.revealAt.slice(11, 16));
  var namesLine = C.groom + " & " + C.bride;
  var placeLine = C.venue.name + ", " + C.venue.address;

  function pageUrl() {
    var u = C.shareUrl && String(C.shareUrl).trim();
    return u || location.href.split("#")[0];
  }
  function revealOpen() { return Date.now() >= revealMs || location.hash === "#reveal-preview"; }

  /* ---------- Fill in the details ---------- */
  $("factDate").textContent = dateText;
  $("factTime").textContent = timeText;
  $("factPlace").textContent = C.venue.name;
  $("factAddr").textContent = C.venue.address;
  $("mapBtn").href = C.venue.mapUrl;

  (function () {
    var box = $("callNums");
    (C.phones || []).forEach(function (n) {
      var a = document.createElement("a");
      a.href = "tel:+91" + n;
      a.textContent = "+91 " + n.slice(0, 5) + " " + n.slice(5);
      box.appendChild(a);
    });
    box.parentNode.hidden = !(C.phones && C.phones.length);
  })();

  /* ---------- Calendar ---------- */
  // The Google Calendar link is built here so that it follows config.js.
  function eventNote() {
    var u = pageUrl();
    return "Lagna Patrika at home, from " + clock12(E.time) + " onwards. Breakfast and lunch will be served." + (/^https?:/.test(u) ? " " + u : "");
  }
  (function () {
    var f = function (time) { return E.date.replace(/-/g, "") + "T" + time.replace(":", "") + "00"; };
    $("gcalBtn").href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent("Lagna Patrika: " + namesLine) +
      "&dates=" + f(E.time) + "/" + f(E.endTime) +
      "&ctz=" + encodeURIComponent(E.tzName) +
      "&details=" + encodeURIComponent(eventNote()) +
      "&location=" + encodeURIComponent(placeLine);
  })();

  /* ---------- Toast ---------- */
  var toastTimer = 0;
  function toast(text) {
    var el = $("toast");
    el.textContent = text;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 2800);
  }

  /* ---------- RSVP ---------- */
  // The two reply buttons are real links. Their addresses are rewritten whenever the name or guest count changes,
  // so a tap goes straight to WhatsApp with the message ready.
  var guests = 1;
  function guestName() { return $("guestName").value.replace(/\s+/g, " ").trim(); }
  function rsvpUrl(coming) {
    var name = guestName(), base = "https://wa.me/" + C.whatsapp;
    if (!name) return base;
    var msg = coming
      ? "Namaskaram! This is " + name + ". " + (guests === 1 ? "I" : "We") + " will be there for your Lagna Patrika on " + dateText + ", from " + clock12(E.time) + ". Number of guests: " + guests + ". Looking forward to it!"
      : "Namaskaram! This is " + name + ". We are sorry we cannot make it to your Lagna Patrika on " + dateText + ", but you have our blessings and best wishes.";
    return base + "?text=" + encodeURIComponent(msg);
  }
  function refreshRsvp() { $("yesBtn").href = rsvpUrl(true); $("noBtn").href = rsvpUrl(false); }
  function setGuests(n) {
    guests = Math.max(1, Math.min(12, n));
    $("guestCount").textContent = guests;
    refreshRsvp();
  }
  function guard(e) {
    var err = $("nameErr");
    if (!guestName()) {
      e.preventDefault();
      err.hidden = false;
      $("guestName").focus();
    } else {
      err.hidden = true;
    }
  }
  $("minusBtn").addEventListener("click", function () { setGuests(guests - 1); });
  $("plusBtn").addEventListener("click", function () { setGuests(guests + 1); });
  $("guestName").addEventListener("input", function () { if (guestName()) $("nameErr").hidden = true; refreshRsvp(); });
  $("yesBtn").addEventListener("click", guard);
  $("noBtn").addEventListener("click", guard);
  $("rsvpForm").addEventListener("submit", function (e) { e.preventDefault(); $("yesBtn").click(); });
  refreshRsvp();

  /* ---------- Copy link ---------- */
  function showLinkBox() {
    var box = $("linkBox");
    box.value = pageUrl();
    box.hidden = false;
    try { box.focus(); box.select(); box.setSelectionRange(0, 9999); } catch (e) { /* ignore */ }
    $("shareNote").textContent = "Select the link above and copy it.";
  }
  function copyLink() {
    var url = pageUrl();
    function done() { toast("Link copied"); $("shareNote").textContent = "Link copied. Paste it in any chat."; }
    function legacy() {
      var ok = false;
      try {
        var ta = document.createElement("textarea");
        ta.value = url; ta.setAttribute("readonly", "");
        ta.style.position = "fixed"; ta.style.top = "0"; ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus(); ta.select(); ta.setSelectionRange(0, 9999);
        ok = document.execCommand("copy");
        ta.remove();
      } catch (e) { ok = false; }
      if (ok) done(); else showLinkBox();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try { navigator.clipboard.writeText(url).then(done, legacy); } catch (e) { legacy(); }
    } else { legacy(); }
  }
  $("copyBtn").addEventListener("click", copyLink);

  /* ---------- Rose petals ---------- */
  // Petals are drawn once into small sprites (shaded like real rose petals), then flown across a full-screen canvas.
  // The canvas is sized to the screen at start and again at the start of every shower. That is what keeps it sharp on phones.
  var cv = $("petals"), cx = cv.getContext("2d");
  var petals = [], sprites = null, raf = 0, last = 0, vw = 0, vh = 0, dprC = 1;

  // Petal counter: every petal that floats into view is counted. The total is kept on the guest's own phone.
  var petalTotal = 0, tallyEl = $("petalCount"), tallyBox = tallyEl.parentNode, tallyTimer = 0, tallyDirty = false;
  try { petalTotal = Math.max(0, parseInt(localStorage.getItem("lp_petals"), 10) || 0); } catch (e) { petalTotal = 0; }
  function showTally() { tallyEl.textContent = petalTotal.toLocaleString("en-IN"); }
  function saveTally() { try { localStorage.setItem("lp_petals", String(petalTotal)); } catch (e) { /* ignore */ } }
  showTally();
  window.addEventListener("pagehide", saveTally);

  function sizeCanvas() {
    dprC = Math.min(window.devicePixelRatio || 1, 2);
    vw = window.innerWidth || document.documentElement.clientWidth || 360;
    vh = window.innerHeight || document.documentElement.clientHeight || 640;
    var w = Math.round(vw * dprC), h = Math.round(vh * dprC);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    cx.setTransform(dprC, 0, 0, dprC, 0, 0);
  }

  function petalPath(g, w, h) {
    g.beginPath();
    g.moveTo(0, h * 0.5);
    g.bezierCurveTo(w * 0.52, h * 0.38, w * 0.66, -h * 0.22, w * 0.36, -h * 0.45);
    g.quadraticCurveTo(w * 0.16, -h * 0.55, 0, -h * 0.41);
    g.quadraticCurveTo(-w * 0.16, -h * 0.55, -w * 0.36, -h * 0.45);
    g.bezierCurveTo(-w * 0.66, -h * 0.22, -w * 0.52, h * 0.38, 0, h * 0.5);
    g.closePath();
  }
  function makeSprite(pal, wr) {
    var S = Math.round(80 * Math.min(dprC, 2));
    var c = document.createElement("canvas");
    c.width = S; c.height = S;
    var g = c.getContext("2d");
    var w = S * 0.66 * wr, h = S * 0.92, i;
    g.translate(S / 2, S / 2);
    var body = g.createRadialGradient(0, h * 0.16, h * 0.04, 0, -h * 0.02, h * 0.62);
    body.addColorStop(0, pal[0]); body.addColorStop(0.55, pal[1]); body.addColorStop(1, pal[2]);
    petalPath(g, w, h); g.fillStyle = body; g.fill();
    g.save();
    petalPath(g, w, h); g.clip();
    var base = g.createLinearGradient(0, h * 0.5, 0, h * 0.02);
    base.addColorStop(0, "rgba(45,0,10,0.6)"); base.addColorStop(1, "rgba(45,0,10,0)");
    g.fillStyle = base; g.fillRect(-w, -h, w * 2, h * 2);
    g.strokeStyle = "rgba(255,255,255,0.13)"; g.lineWidth = Math.max(0.6, S / 95);
    for (i = -2; i <= 2; i++) {
      g.beginPath(); g.moveTo(0, h * 0.48); g.quadraticCurveTo(i * w * 0.17, 0, i * w * 0.22, -h * 0.4); g.stroke();
    }
    var sheen = g.createRadialGradient(-w * 0.15, -h * 0.13, 1, -w * 0.15, -h * 0.13, w * 0.5);
    sheen.addColorStop(0, "rgba(255,255,255,0.36)"); sheen.addColorStop(1, "rgba(255,255,255,0)");
    g.fillStyle = sheen; g.fillRect(-w, -h, w * 2, h * 2);
    g.restore();
    petalPath(g, w, h); g.strokeStyle = "rgba(70,0,16,0.35)"; g.lineWidth = Math.max(0.8, S / 75); g.stroke();
    return c;
  }
  function buildSprites() {
    var pals = [
      ["#d9283f", "#a3112b", "#5e0516"], ["#d9283f", "#a3112b", "#5e0516"],
      ["#ee4a5f", "#c21e3d", "#701024"], ["#ee4a5f", "#c21e3d", "#701024"],
      ["#ff93ab", "#e0527a", "#9c2149"], ["#ff93ab", "#e0527a", "#9c2149"],
      ["#ffe3ea", "#f6aabf", "#d4708a"], ["#ff9c8c", "#e8625a", "#a52f2f"]
    ];
    sprites = [];
    pals.forEach(function (p, i) { sprites.push(makeSprite(p, i % 2 ? 0.86 : 1.04)); });
  }

  function shower(n, spread) {
    if (reduce) return;
    sizeCanvas();
    if (!sprites) buildSprites();
    n = Math.min(n, 220 - petals.length);
    var fall = (spread == null ? 0.6 : spread) * vh;
    for (var i = 0; i < n; i++) {
      var z = rand(0.6, 1.15), size = rand(24, 38) * z;
      petals.push({
        spr: sprites[(Math.random() * sprites.length) | 0],
        x: rand(-10, vw + 10), y: -size - rand(0, fall), size: size,
        vy: rand(1.1, 2.1) * (0.7 + z * 0.4), drift: rand(-0.3, 0.3), sway: rand(0.4, 1.1),
        ph: rand(0, 6.28), phv: rand(0.02, 0.045),
        rot: rand(0, 6.28), vr: rand(-0.025, 0.025),
        fa: rand(0, 6.28), fv: rand(0.03, 0.07), ta: rand(0, 6.28), tv: rand(0.02, 0.05)
      });
    }
    if (!raf) { last = 0; raf = requestAnimationFrame(frame); }
  }
  function frame(t) {
    var dt = last ? Math.min(3, (t - last) / 16.67) : 1;
    last = t;
    cx.clearRect(0, 0, vw, vh);
    for (var i = 0; i < petals.length; i++) {
      var p = petals[i];
      p.ph += p.phv * dt; p.rot += p.vr * dt; p.fa += p.fv * dt; p.ta += p.tv * dt;
      p.y += p.vy * dt;
      p.x += (p.drift + Math.sin(p.ph) * p.sway) * dt;
      if (p.y < -p.size) continue;
      if (!p.counted) { p.counted = true; petalTotal++; tallyDirty = true; }
      var flip = Math.cos(p.fa), sx = Math.max(0.2, Math.abs(flip)), sy = 0.78 + 0.22 * Math.cos(p.ta);
      var fade = Math.max(0, Math.min(1, (vh + 10 - p.y) / 90));
      cx.save();
      cx.translate(p.x, p.y);
      cx.rotate(p.rot + Math.sin(p.ph) * 0.45);
      cx.scale(sx, sy);
      cx.globalAlpha = fade * (0.72 + 0.28 * Math.abs(flip));
      cx.drawImage(p.spr, -p.size / 2, -p.size / 2, p.size, p.size);
      cx.restore();
    }
    if (tallyDirty) {
      tallyDirty = false;
      showTally();
      tallyBox.classList.add("ticking");
      clearTimeout(tallyTimer);
      tallyTimer = setTimeout(function () { tallyBox.classList.remove("ticking"); saveTally(); }, 600);
    }
    petals = petals.filter(function (p) { return p.y < vh + 40; });
    if (petals.length) { raf = requestAnimationFrame(frame); }
    else { raf = 0; cx.clearRect(0, 0, vw, vh); }
  }
  sizeCanvas();
  window.addEventListener("resize", sizeCanvas);
  window.addEventListener("orientationchange", function () { setTimeout(sizeCanvas, 200); });
  $("showerBtn").addEventListener("click", function () { shower(90); });
  $("art").addEventListener("click", function () { shower(45, 0.3); });

  /* ---------- Sparkles on the illustration ---------- */
  function sparkle(box) {
    var pts = [[12, 18], [88, 16], [6, 46], [94, 44], [20, 8], [80, 7], [50, 4], [10, 70], [91, 72], [30, 92], [70, 93], [50, 30], [36, 24], [66, 26]];
    pts.forEach(function (p, i) {
      var s = document.createElement("span");
      s.className = "sp";
      s.style.left = p[0] + "%"; s.style.top = p[1] + "%";
      s.style.setProperty("--s", (10 + (i % 4) * 4) + "px");
      s.style.animationDelay = (-(i * 0.47) % 3.4).toFixed(2) + "s";
      box.appendChild(s);
    });
  }
  sparkle($("sparkles"));
  sparkle($("posterSparkles"));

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
      msg.textContent = now < endMs ? "It is happening now. Welcome!" : "Thank you for your blessings.";
    }
    sealState();
  }

  /* ---------- The sealed date ---------- */
  var sealOpenNow = null;
  function sealState() {
    var open = revealOpen(), now = Date.now();
    if (open !== sealOpenNow) {
      var wasClosed = sealOpenNow === false;
      sealOpenNow = open;
      $("sealBtn").classList.toggle("ready", open);
      $("sealHead").textContent = open ? "The seal can be broken now" : "Sealed until " + revealClock;
      $("sealText").textContent = open
        ? "The elders have read the patrika. Tap the seal to see the photos of the bride and groom, and the wedding date."
        : "On " + evDay + ", after " + revealClock + ", tap this seal to see the photos of the bride and groom, and the wedding date. Keep this page handy and open it then to see them.";
      if (open) $("sealMsg").textContent = "";
      if (wasClosed) { toast("The seal can be broken now!"); shower(40, 0.4); }
    }
    var left = revealMs - now;
    $("sealClock").textContent = (!open && left > 0 && left <= 86400000)
      ? "The seal opens in " + pad(Math.floor(left / 3600000)) + ":" + pad(Math.floor((left % 3600000) / 60000)) + ":" + pad(Math.floor((left % 60000) / 1000))
      : "";
  }
  var FAR_MSGS = [
    "Not yet! The elders hold the key.",
    "Nice try. Come on " + evDay + " to find out.",
    "Patience. Good news is for those who attend.",
    "Shhh. It stays a secret until " + revealClock + " on " + evDay + "."
  ];
  var NEAR_MSGS = [
    "So close! The elders are still reading.",
    "Almost time. The seal opens at " + revealClock + ".",
    "Patience. Have some more breakfast first.",
    "Hold on. The patrika is being unrolled."
  ];
  var sealIdx = -1;
  $("sealBtn").addEventListener("click", function () {
    var btn = $("sealBtn");
    if (revealOpen()) {
      btn.classList.add("broken");
      shower(30, 0.3);
      setTimeout(function () { openStage(); btn.classList.remove("broken"); }, reduce ? 0 : 520);
      return;
    }
    var list = revealMs - Date.now() <= 86400000 ? NEAR_MSGS : FAR_MSGS;
    sealIdx = (sealIdx + 1) % list.length;
    $("sealMsg").textContent = list[sealIdx];
    btn.classList.remove("shake");
    void btn.offsetWidth;
    btn.classList.add("shake");
    shower(18, 0.3);
  });
  $("replayBtn").addEventListener("click", function () { openStage(); });

  /* ---------- The reveal ---------- */
  // The names, photos and wedding date live in reveal/reveal.js. That file is only fetched after the seal is tapped
  // at or after the reveal time. If it has not been uploaded yet, the guest sees a friendly message.
  var stage = $("stage"), lastFocus = null, cbs = [], loading = false, seen = false;

  function loadReveal(cb) {
    if (window.REVEAL) { cb(null, window.REVEAL); return; }
    cbs.push(cb);
    if (loading) return;
    loading = true;
    var s = document.createElement("script");
    function finish(err) {
      loading = false;
      var list = cbs; cbs = [];
      list.forEach(function (f) { f(err, window.REVEAL); });
    }
    s.src = "reveal/reveal.js?t=" + Date.now();
    s.onload = function () { finish(window.REVEAL ? null : new Error("empty")); };
    s.onerror = function () { if (s.parentNode) s.parentNode.removeChild(s); finish(new Error("missing")); };
    document.head.appendChild(s);
  }

  var STEPS = ["stepIntro", "stepCards", "stepGallery", "stepDate"];
  function showStep(id) {
    STEPS.forEach(function (s) { $(s).hidden = s !== id; });
    stage.scrollTop = 0;
    $(id).setAttribute("tabindex", "-1");
    try { $(id).focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }
  function resetStage() {
    ["flipGroom", "flipBride"].forEach(function (id) {
      $(id).classList.remove("flipped");
      $(id).setAttribute("aria-label", id === "flipGroom" ? "Tap to reveal the groom" : "Tap to reveal the bride");
    });
    $("toGalleryBtn").hidden = true;
    $("stageErr").hidden = true;
    $("goBtn").disabled = false;
  }
  function openStage() {
    lastFocus = document.activeElement;
    resetStage();
    stage.hidden = false;
    root.classList.add("staged");
    var poster = stage.querySelector(".poster");
    poster.classList.remove("parted");
    showStep("stepIntro");
    setTimeout(function () { poster.classList.add("parted"); }, reduce ? 0 : 450);
    loadReveal(function () { /* warm the file; errors are shown when the guest taps Reveal */ });
  }
  function closeStage() {
    stage.hidden = true;
    root.classList.remove("staged");
    if (seen) $("replayBtn").hidden = false;
    try { if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
  }
  $("stageClose").addEventListener("click", closeStage);
  $("doneBtn").addEventListener("click", closeStage);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !stage.hidden) closeStage(); });

  function fillReveal(R) {
    var gi = $("groomImg"), bi = $("brideImg");
    gi.src = R.groom.photo; gi.alt = R.groom.alt || ""; gi.style.objectPosition = R.groom.position || "50% 30%";
    bi.src = R.bride.photo; bi.alt = R.bride.alt || ""; bi.style.objectPosition = R.bride.position || "50% 30%";
    $("groomName").textContent = R.groom.name;
    $("brideName").textContent = R.bride.name;
    var strip = $("strip");
    while (strip.firstChild) strip.removeChild(strip.firstChild);
    (R.gallery || []).forEach(function (g) {
      var fig = document.createElement("figure"), img = document.createElement("img"), cap = document.createElement("figcaption");
      fig.className = "slide";
      img.src = g.src; img.alt = g.alt || ""; img.decoding = "async";
      cap.textContent = g.caption || "";
      fig.appendChild(img); fig.appendChild(cap); strip.appendChild(fig);
    });
    strip.scrollLeft = 0;
    updateCount();
    var ci = $("cardImg");
    ci.src = R.card.src; ci.alt = R.card.alt || "";
    var W = R.wedding || {};
    if (W.startDate) {
      var endP = W.endDate.split("-").map(Number), nd = new Date(Date.UTC(endP[0], endP[1] - 1, endP[2] + 1));
      var endEx = nd.getUTCFullYear() + pad(nd.getUTCMonth() + 1) + pad(nd.getUTCDate());
      $("wGcal").href = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
        "&text=" + encodeURIComponent("Save the date: " + C.groom + " weds " + C.bride) +
        "&dates=" + W.startDate.replace(/-/g, "") + "/" + endEx +
        "&details=" + encodeURIComponent((W.dateLabel || "") + ". " + (W.muhurtham || "") + ". With love and gratitude.");
    }
  }

  $("goBtn").addEventListener("click", function () {
    var btn = $("goBtn");
    btn.disabled = true;
    $("stageErr").hidden = true;
    loadReveal(function (err, R) {
      btn.disabled = false;
      if (err || !R) {
        $("stageErr").textContent = "The reveal is being prepared. Please try again in a moment.";
        $("stageErr").hidden = false;
        return;
      }
      fillReveal(R);
      seen = true;
      showStep("stepCards");
      shower(50, 0.4);
    });
  });

  function flipCard(id, role) {
    var b = $(id);
    if (b.classList.contains("flipped")) return;
    b.classList.add("flipped");
    var R = window.REVEAL;
    b.setAttribute("aria-label", "The " + role + ", " + (role === "groom" ? R.groom.name : R.bride.name));
    shower(28, 0.3);
    if ($("flipGroom").classList.contains("flipped") && $("flipBride").classList.contains("flipped")) {
      setTimeout(function () { $("toGalleryBtn").hidden = false; try { $("toGalleryBtn").scrollIntoView({ block: "nearest" }); } catch (e) { /* ignore */ } }, reduce ? 0 : 900);
    }
  }
  $("flipGroom").addEventListener("click", function () { flipCard("flipGroom", "groom"); });
  $("flipBride").addEventListener("click", function () { flipCard("flipBride", "bride"); });
  $("toGalleryBtn").addEventListener("click", function () { showStep("stepGallery"); updateCount(); });

  var strip = $("strip");
  function slides() { return strip.querySelectorAll(".slide"); }
  function currentIndex() {
    var s = slides(), mid = strip.scrollLeft + strip.clientWidth / 2, best = 0, bd = 1e9;
    for (var i = 0; i < s.length; i++) {
      var d = Math.abs(s[i].offsetLeft + s[i].offsetWidth / 2 - mid);
      if (d < bd) { bd = d; best = i; }
    }
    return best;
  }
  function updateCount() { var n = slides().length; $("carCount").textContent = n ? (currentIndex() + 1) + " of " + n : ""; }
  function goTo(i) {
    var s = slides();
    if (!s.length) return;
    i = Math.max(0, Math.min(s.length - 1, i));
    var left = s[i].offsetLeft - (strip.clientWidth - s[i].offsetWidth) / 2;
    if (strip.scrollTo) strip.scrollTo({ left: left, behavior: reduce ? "auto" : "smooth" }); else strip.scrollLeft = left;
  }
  strip.addEventListener("scroll", updateCount, { passive: true });
  $("prevBtn").addEventListener("click", function () { goTo(currentIndex() - 1); });
  $("nextBtn").addEventListener("click", function () { goTo(currentIndex() + 1); });
  strip.addEventListener("keydown", function (e) {
    if (e.key === "ArrowLeft") { e.preventDefault(); goTo(currentIndex() - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); goTo(currentIndex() + 1); }
  });
  $("dateBtn").addEventListener("click", function () {
    showStep("stepDate");
    shower(60, 0.8);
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
    setTimeout(function () { shower(70, 0.5); }, 650);
    setTimeout(done, 1900);
  }
  $("openBtn").addEventListener("click", openGate);
  try { $("openBtn").focus({ preventScroll: true }); } catch (e) { /* ignore */ }

  /* ---------- Go ---------- */
  tick();
  setInterval(tick, 1000);
})();
