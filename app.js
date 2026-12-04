(function () {
  "use strict";

  const cfg = window.WEDDING_CONFIG;
  const i18n = window.I18N_COPY;
  const art = window.BATAK_SVG;

  let currentLang = "id";
  let isAudioPlaying = false;
  let audioCtx = null;
  let synthTimer = null;
  let customAudioEl = null;

  const STORAGE_KEYS = {
    rsvp: "batak_wedding_rsvp_v3",
    wishes: "batak_wedding_wishes_v3"
  };

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    return Promise.resolve();
  }

  /* ------------------------------------------------------------------------
     MOUNT PHOTOGRAPHY, GORGA BANDS & MONOGRAM SEALS
     ------------------------------------------------------------------------ */
  function mountAssetsAndOrnaments() {
    const coverBg = document.getElementById("cover-photo-backdrop");
    if (coverBg && cfg.coverBgPhoto) {
      coverBg.innerHTML = `<img src="${escapeHTML(cfg.coverBgPhoto)}" alt="" />`;
    }

    const showcaseSlot = document.getElementById("showcase-photo-slot");
    if (showcaseSlot && cfg.heroPhoto) {
      showcaseSlot.innerHTML = `<img src="${escapeHTML(cfg.heroPhoto)}" alt="Rumah Bolon dan Gorga Batak Toba di Samosir" />`;
    }

    const mobileHeroSlot = document.getElementById("mobile-hero-photo");
    if (mobileHeroSlot && cfg.heroPhoto) {
      mobileHeroSlot.innerHTML = `<img src="${escapeHTML(cfg.heroPhoto)}" alt="Rumah Bolon dan Gorga Batak Toba di Samosir" />`;
    }

    document.querySelectorAll(".gorga-divider-slot").forEach((slot) => {
      slot.innerHTML = art.gorgaDivider;
    });

    const brideSlot = document.getElementById("bride-portrait-slot");
    if (brideSlot) {
      brideSlot.innerHTML = cfg.couple.bride.photoUrl
        ? `<img class="couple-photo" src="${escapeHTML(cfg.couple.bride.photoUrl)}" alt="${escapeHTML(cfg.couple.bride.fullName)}" />`
        : art.createMonogramSeal(cfg.couple.bride.monogram, cfg.couple.bride.marga);
    }

    const groomSlot = document.getElementById("groom-portrait-slot");
    if (groomSlot) {
      groomSlot.innerHTML = cfg.couple.groom.photoUrl
        ? `<img class="couple-photo" src="${escapeHTML(cfg.couple.groom.photoUrl)}" alt="${escapeHTML(cfg.couple.groom.fullName)}" />`
        : art.createMonogramSeal(cfg.couple.groom.monogram, cfg.couple.groom.marga);
    }
  }

  /* ------------------------------------------------------------------------
     COUPLE DETAILS & URL PERSONALIZATION (?to=Nama+Tamu)
     ------------------------------------------------------------------------ */
  function hydrateCoupleAndGuest() {
    const { bride, groom } = cfg.couple;
    document.getElementById("cover-bride-name").textContent = bride.shortName;
    document.getElementById("cover-groom-name").textContent = groom.shortName;
    const coverMarga = document.getElementById("cover-marga");
    if (coverMarga) coverMarga.textContent = `${groom.marga} • ${bride.marga}`;
    document.getElementById("showcase-couple-names").textContent = `${groom.shortName} & ${bride.shortName}`;
    const footerNames = document.getElementById("footer-names");
    if (footerNames) footerNames.innerHTML = `Horas! &mdash; ${escapeHTML(groom.shortName)} &amp; ${escapeHTML(bride.shortName)}`;

    document.getElementById("bride-fullname").textContent = bride.fullName;
    document.getElementById("bride-parents").textContent = `${bride.father} & ${bride.mother}`;
    document.getElementById("bride-origin").textContent = bride.origin;
    document.getElementById("bride-ig").textContent = bride.instagram;

    document.getElementById("groom-fullname").textContent = groom.fullName;
    document.getElementById("groom-parents").textContent = `${groom.father} & ${groom.mother}`;
    document.getElementById("groom-origin").textContent = groom.origin;
    document.getElementById("groom-ig").textContent = groom.instagram;

    document.getElementById("primary-venue-name").textContent = cfg.primaryVenue.name;
    document.getElementById("primary-venue-address").textContent = cfg.primaryVenue.address;
    document.getElementById("primary-map-link").href = cfg.primaryVenue.mapDirectUrl;
    document.getElementById("livestream-link").href = cfg.primaryVenue.liveStreamUrl;
    document.getElementById("venue-map-iframe").src = cfg.primaryVenue.mapEmbedUrl;

    const params = new URLSearchParams(window.location.search);
    const customGuest = params.get("to") || params.get("tamu");
    if (customGuest && customGuest.trim()) {
      const cleanName = customGuest.trim();
      document.getElementById("guest-name-display").textContent = cleanName;
      const rsvpNameInput = document.getElementById("rsvp-name");
      const wishNameInput = document.getElementById("wish-name");
      if (rsvpNameInput) rsvpNameInput.value = cleanName;
      if (wishNameInput) wishNameInput.value = cleanName;
    }

    buildCalendarICS();
  }

  function buildCalendarICS() {
    const startDate = new Date(cfg.weddingDateISO);
    const endDate = new Date(startDate.getTime() + 5 * 60 * 60 * 1000);
    const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Undangan Adat Batak//ID",
      "BEGIN:VEVENT",
      `DTSTART:${fmt(startDate)}`,
      `DTEND:${fmt(endDate)}`,
      `SUMMARY:Pesta Unjuk ${cfg.couple.groom.shortName} & ${cfg.couple.bride.shortName}`,
      `LOCATION:${cfg.primaryVenue.name}, ${cfg.primaryVenue.address}`,
      `DESCRIPTION:Gokhon dohot Jou-jou Pernikahan Adat Batak Toba ${cfg.couple.groom.fullName} & ${cfg.couple.bride.fullName}. Horas!`,
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const link = document.getElementById("calendar-link");
    if (link) {
      link.href = "data:text/calendar;charset=utf-8," + encodeURIComponent(ics);
    }
  }

  /* ------------------------------------------------------------------------
     RENDER DYNAMIC BILINGUAL SECTIONS
     ------------------------------------------------------------------------ */
  function renderDynamicSections() {
    const isBatak = currentLang === "batak";
    const copy = i18n[currentLang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (copy[key]) {
        el.textContent = copy[key];
      }
    });

    const params = new URLSearchParams(window.location.search);
    if (!params.get("to") && !params.get("tamu")) {
      document.getElementById("guest-name-display").textContent = copy.coverGuestDefault;
    }

    const displayDate = isBatak ? cfg.displayDateBatak : cfg.displayDateID;
    document.getElementById("cover-date").textContent = displayDate;
    document.getElementById("showcase-date-display").textContent = displayDate;
    document.getElementById("scripture-text").textContent = isBatak ? cfg.scripture.batak : cfg.scripture.id;
    document.getElementById("scripture-ref").textContent = cfg.scripture.ref;
    document.getElementById("bride-child-order").textContent = isBatak
      ? cfg.couple.bride.childOrderBatak
      : cfg.couple.bride.childOrder;
    document.getElementById("groom-child-order").textContent = isBatak
      ? cfg.couple.groom.childOrderBatak
      : cfg.couple.groom.childOrder;
    document.getElementById("livestream-label").textContent = isBatak
      ? cfg.primaryVenue.liveStreamLabelBatak
      : cfg.primaryVenue.liveStreamLabelID;

    const wishTextarea = document.getElementById("wish-message");
    if (wishTextarea) {
      wishTextarea.placeholder = copy.wishText;
    }

    // 1. Story Timeline
    const timelineEl = document.getElementById("story-timeline");
    if (timelineEl) {
      timelineEl.innerHTML = cfg.loveStory
        .map(
          (item) => `
          <article class="story-item reveal is-visible">
            <div class="story-meta">
              <span class="story-step">${escapeHTML(item.step)}</span>
              <span class="story-year">${escapeHTML(item.year)}</span>
            </div>
            <h3 class="story-title">${escapeHTML(isBatak ? item.titleBatak : item.titleID)}</h3>
            <p class="story-desc">${escapeHTML(isBatak ? item.descBatak : item.descID)}</p>
          </article>
        `
        )
        .join("");
    }

    // 2. Events Stack
    const eventsEl = document.getElementById("events-stack");
    if (eventsEl) {
      eventsEl.innerHTML = cfg.events
        .map(
          (ev) => `
          <article class="event-card reveal is-visible">
            <span class="event-badge">${escapeHTML(isBatak ? ev.badgeBatak : ev.badgeID)}</span>
            <h3 class="event-title">${escapeHTML(isBatak ? ev.titleBatak : ev.titleID)}</h3>
            <div class="event-details-grid">
              <div class="event-detail-row">
                <strong>${isBatak ? "Ari / Tanggal" : "Tanggal"}</strong><br/>
                ${escapeHTML(isBatak ? ev.dateBatak : ev.dateID)}
              </div>
              <div class="event-detail-row">
                <strong>${isBatak ? "Tingki / Waktu" : "Waktu"}</strong><br/>
                ${escapeHTML(ev.time)}
              </div>
              <div class="event-detail-row">
                <strong>${isBatak ? "Inganan / Tempat" : "Tempat"}</strong><br/>
                ${escapeHTML(ev.venue)}
              </div>
              <div class="event-detail-row">
                <strong>Alamat</strong><br/>
                ${escapeHTML(ev.address)}
              </div>
            </div>
            <p class="event-dresscode">
              <strong>${escapeHTML(copy.dresscodeLabel)}</strong>
              ${escapeHTML(isBatak ? ev.dresscodeBatak : ev.dresscodeID)}
            </p>
            <div class="event-actions">
              <a href="${escapeHTML(ev.mapUrl)}" target="_blank" rel="noopener noreferrer" class="btn-crimson-sm">
                ${art.icons.mapPin}
                <span>${escapeHTML(copy.seeLocation)}</span>
              </a>
            </div>
          </article>
        `
        )
        .join("");
    }

    // 3. Dalihan Na Tolu
    const dalihanEl = document.getElementById("dalihan-grid");
    if (dalihanEl) {
      dalihanEl.innerHTML = cfg.dalihanNaTolu
        .map(
          (pillar) => `
          <article class="dalihan-card reveal is-visible">
            <h3>${escapeHTML(pillar.pillar)}</h3>
            <p class="dalihan-meaning">${escapeHTML(isBatak ? pillar.meaningBatak : pillar.meaningID)}</p>
            <ul class="dalihan-list">
              ${pillar.groups.map((grp) => `<li>${escapeHTML(grp)}</li>`).join("")}
            </ul>
          </article>
        `
        )
        .join("");
    }

    // 4. Gift Cards & Address
    const giftGrid = document.getElementById("gift-cards-grid");
    if (giftGrid) {
      giftGrid.innerHTML = cfg.gifts.accounts
        .map(
          (acc) => `
          <div class="gift-card reveal is-visible">
            <span class="gift-bank">${escapeHTML(acc.bank)} &bull; ${escapeHTML(acc.note)}</span>
            <p class="gift-number">${escapeHTML(acc.accountNumber)}</p>
            <p class="gift-holder">a.n. ${escapeHTML(acc.accountHolder)}</p>
            <button type="button" class="btn-crimson-sm copy-acct-btn" data-account="${escapeHTML(acc.accountNumber.replace(/\s+/g, ""))}">
              ${art.icons.copy}
              <span>${escapeHTML(copy.copyAccount)}</span>
            </button>
          </div>
        `
        )
        .join("");
    }

    const addrBox = document.getElementById("gift-address-box");
    if (addrBox) {
      const addr = cfg.gifts.shippingAddress;
      addrBox.innerHTML = `
        <strong>${isBatak ? "Alamat Kirim Kado:" : "Alamat Pengiriman Kado:"}</strong>
        ${escapeHTML(addr.recipient)} &bull; ${escapeHTML(addr.phone)}<br/>
        ${escapeHTML(addr.address)}
      `;
    }
  }

  /* ------------------------------------------------------------------------
     LIVE COUNTDOWN
     ------------------------------------------------------------------------ */
  function startCountdown() {
    const target = new Date(cfg.weddingDateISO).getTime();

    function tick() {
      const now = Date.now();
      const diff = Math.max(0, target - now);

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      const pad = (n) => String(n).padStart(2, "0");

      document.querySelectorAll('[data-cd="days"]').forEach((el) => (el.textContent = pad(days)));
      document.querySelectorAll('[data-cd="hours"]').forEach((el) => (el.textContent = pad(hours)));
      document.querySelectorAll('[data-cd="minutes"]').forEach((el) => (el.textContent = pad(minutes)));
      document.querySelectorAll('[data-cd="seconds"]').forEach((el) => (el.textContent = pad(seconds)));
    }

    tick();
    setInterval(tick, 1000);
  }

  /* ------------------------------------------------------------------------
     HASAPI PENTATONIC AUDIO SYNTH
     ------------------------------------------------------------------------ */
  function playHasapiNote(freq, duration = 1.8) {
    if (!audioCtx) return;
    const now = audioCtx.currentTime;

    const osc = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    const filter = audioCtx.createBiquadFilter();
    const gain = audioCtx.createGain();

    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now);

    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 2, now);

    filter.type = "lowpass";
    filter.frequency.setValueAtTime(1400, now);
    filter.frequency.exponentialRampToValueAtTime(360, now + duration);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.linearRampToValueAtTime(0.08, now + 0.025);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);

    osc.start(now);
    osc2.start(now);
    osc.stop(now + duration + 0.05);
    osc2.stop(now + duration + 0.05);
  }

  function startAudio() {
    const btn = document.getElementById("audio-toggle-btn");
    if (cfg.audio.customMp3Url) {
      if (!customAudioEl) {
        customAudioEl = new Audio(cfg.audio.customMp3Url);
        customAudioEl.loop = true;
      }
      customAudioEl.play().catch(() => {});
    } else {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      if (!audioCtx) audioCtx = new AudioContextClass();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const melody = [293.66, 369.99, 440.0, 493.88, 440.0, 369.99, 329.63, 293.66, 440.0, 587.33, 493.88, 369.99];
      let step = 0;

      clearInterval(synthTimer);
      playHasapiNote(melody[step % melody.length], 2.1);
      synthTimer = setInterval(() => {
        if (!isAudioPlaying) return;
        step += 1;
        playHasapiNote(melody[step % melody.length], 2.0);
      }, 950);
    }

    isAudioPlaying = true;
    if (btn) {
      btn.classList.add("is-playing");
      btn.setAttribute("aria-pressed", "true");
    }
  }

  function stopAudio() {
    const btn = document.getElementById("audio-toggle-btn");
    if (customAudioEl) customAudioEl.pause();
    clearInterval(synthTimer);
    isAudioPlaying = false;
    if (btn) {
      btn.classList.remove("is-playing");
      btn.setAttribute("aria-pressed", "false");
    }
  }

  /* ------------------------------------------------------------------------
     RSVP & WISHES STORAGE
     ------------------------------------------------------------------------ */
  function loadRSVPs() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.rsvp);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return [
      { name: "Op. Mangara Simanjuntak", relation: "Hula-hula", count: 4, attendance: "hadir" },
      { name: "Togar Napitupulu", relation: "Ale-ale / Sahabat", count: 2, attendance: "hadir" },
      { name: "Marlina br. Silalahi", relation: "Boru / Bere", count: 1, attendance: "virtual" }
    ];
  }

  function renderRSVPStats() {
    const list = loadRSVPs();
    const attending = list.filter((x) => x.attendance === "hadir");
    const virtual = list.filter((x) => x.attendance === "virtual");
    const totalGuests = attending.reduce((sum, x) => sum + Number(x.count || 1), 0);

    document.getElementById("stat-attending").textContent = attending.length;
    document.getElementById("stat-virtual").textContent = virtual.length;
    document.getElementById("stat-guests").textContent = totalGuests;
  }

  function loadWishes() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.wishes);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return cfg.initialWishes;
  }

  function renderWishes() {
    const feed = document.getElementById("wishes-feed");
    if (!feed) return;
    const wishes = loadWishes();
    feed.innerHTML = wishes
      .map(
        (w) => `
        <article class="wish-item">
          <div class="wish-head">
            <strong>${escapeHTML(w.name)}</strong>
            <span>${escapeHTML(w.relation)}</span>
          </div>
          <p class="wish-body">${escapeHTML(w.message)}</p>
        </article>
      `
      )
      .join("");
  }

  /* ------------------------------------------------------------------------
     EVENTS & OBSERVERS
     ------------------------------------------------------------------------ */
  function bindEvents() {
    const coverOverlay = document.getElementById("cover-overlay");
    const openBtn = document.getElementById("open-invitation-btn");
    if (openBtn && coverOverlay) {
      openBtn.addEventListener("click", () => {
        coverOverlay.classList.add("is-opening");
        document.body.classList.remove("cover-locked");
        startAudio();
        setTimeout(() => {
          coverOverlay.classList.add("is-hidden");
        }, 900);
      });
    }

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const lang = btn.getAttribute("data-lang");
        if (!lang || lang === currentLang) return;
        currentLang = lang;
        document.querySelectorAll(".lang-btn").forEach((b) => b.classList.toggle("active", b === btn));
        renderDynamicSections();
        showToast(lang === "batak" ? "Bahasa Batak Toba aktif" : "Bahasa Indonesia aktif");
      });
    });

    const audioBtn = document.getElementById("audio-toggle-btn");
    if (audioBtn) {
      audioBtn.addEventListener("click", () => {
        if (isAudioPlaying) stopAudio();
        else startAudio();
      });
    }

    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".copy-acct-btn");
      if (!btn) return;
      const acct = btn.getAttribute("data-account");
      copyToClipboard(acct).then(() => {
        showToast(`${i18n[currentLang].copied} (${acct})`);
      });
    });

    const rsvpForm = document.getElementById("rsvp-form");
    rsvpForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("rsvp-name").value.trim();
      const phone = document.getElementById("rsvp-phone").value.trim();
      const relation = document.getElementById("rsvp-relation").value;
      const count = Number(document.getElementById("rsvp-count").value || 1);
      const attendance = rsvpForm.querySelector('input[name="attendance"]:checked')?.value || "hadir";
      if (!name) return;

      const list = loadRSVPs();
      list.unshift({ name, phone, relation, count, attendance, ts: Date.now() });
      try {
        localStorage.setItem(STORAGE_KEYS.rsvp, JSON.stringify(list));
      } catch (_) {}

      renderRSVPStats();
      const fb = document.getElementById("rsvp-feedback");
      if (fb) {
        fb.hidden = false;
        fb.textContent =
          currentLang === "batak"
            ? `Mauliate ${name}! Paboa haroro muna nunga disurat. Horas!`
            : `Mauliate, ${name}! Konfirmasi kehadiran Anda telah kami catat. Horas!`;
      }
      rsvpForm.reset();
      showToast("Konfirmasi RSVP tersimpan!");
    });

    const wishForm = document.getElementById("wish-form");
    wishForm?.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("wish-name").value.trim();
      const relation = document.getElementById("wish-origin").value.trim();
      const message = document.getElementById("wish-message").value.trim();
      if (!name || !message) return;

      const wishes = loadWishes();
      wishes.unshift({ name, relation: relation || "Tamu Undangan", message });
      try {
        localStorage.setItem(STORAGE_KEYS.wishes, JSON.stringify(wishes));
      } catch (_) {}

      renderWishes();
      wishForm.reset();
      showToast("Mauliate! Ucapan & doa terkirim.");
    });
  }

  function initObservers() {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

    const navItems = Array.from(document.querySelectorAll(".bottom-nav .nav-item"));
    const sectionIds = navItems.map((a) => a.getAttribute("data-section"));
    const spyObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.id;
            navItems.forEach((item) => {
              item.classList.toggle("active", item.getAttribute("data-section") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -50% 0px" }
    );
    sectionIds.forEach((id) => {
      const sec = document.getElementById(id);
      if (sec) spyObs.observe(sec);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    mountAssetsAndOrnaments();
    hydrateCoupleAndGuest();
    renderDynamicSections();
    renderRSVPStats();
    renderWishes();
    startCountdown();
    bindEvents();
    initObservers();
  });
})();
