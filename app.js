(function () {
  "use strict";

  const cfg = window.WEDDING_CONFIG;
  const i18n = window.I18N_COPY;
  const art = window.BATAK_SVG;
  const db = window.WeddingDB;

  let currentLang = "id";
  let isAudioPlaying = false;
  let audioCtx = null;
  let synthTimer = null;
  let customAudioEl = null;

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
      showcaseSlot.innerHTML = `<img src="${escapeHTML(cfg.heroPhoto)}" alt="Daud dan Wati dalam balutan Ulos Batak Toba" />`;
    }

    const mobileHeroSlot = document.getElementById("mobile-hero-photo");
    if (mobileHeroSlot && cfg.heroPhoto) {
      mobileHeroSlot.innerHTML = `<img src="${escapeHTML(cfg.heroPhoto)}" alt="Daud dan Wati dalam balutan Ulos Batak Toba" />`;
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
    const brideIgEl = document.getElementById("bride-ig");
    if (brideIgEl) {
      const brideHandle = bride.instagram.replace(/^@/, "");
      const brideSpan = brideIgEl.querySelector("span");
      if (brideSpan) brideSpan.textContent = bride.instagram;
      else brideIgEl.textContent = bride.instagram;
      brideIgEl.href = `https://www.instagram.com/${encodeURIComponent(brideHandle)}/`;
    }

    document.getElementById("groom-fullname").textContent = groom.fullName;
    document.getElementById("groom-parents").textContent = `${groom.father} & ${groom.mother}`;
    document.getElementById("groom-origin").textContent = groom.origin;
    const groomIgEl = document.getElementById("groom-ig");
    if (groomIgEl) {
      const groomHandle = groom.instagram.replace(/^@/, "");
      const groomSpan = groomIgEl.querySelector("span");
      if (groomSpan) groomSpan.textContent = groom.instagram;
      else groomIgEl.textContent = groom.instagram;
      groomIgEl.href = `https://www.instagram.com/${encodeURIComponent(groomHandle)}/`;
    }

    document.getElementById("primary-venue-name").textContent = cfg.primaryVenue.name;
    document.getElementById("primary-venue-address").textContent = cfg.primaryVenue.address;
    document.getElementById("primary-map-link").href = cfg.primaryVenue.mapDirectUrl;
    document.getElementById("venue-map-iframe").src = cfg.primaryVenue.mapEmbedUrl;

    const params = new URLSearchParams(window.location.search);
    const customGuest = params.get("to") || params.get("tamu");
    if (customGuest && customGuest.trim()) {
      const cleanName = customGuest.trim();
      document.getElementById("guest-name-display").textContent = cleanName;
    }

    buildGoogleCalendarLink();
  }

  function buildGoogleCalendarLink() {
    const startDate = new Date(cfg.weddingDateISO);
    const endDate = new Date(startDate.getTime() + 6 * 60 * 60 * 1000);
    const fmt = (d) => d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

    const gcalParams = new URLSearchParams({
      action: "TEMPLATE",
      text: `Pemberkatan & Pesta Adat ${cfg.couple.groom.shortName} & ${cfg.couple.bride.shortName}`,
      dates: `${fmt(startDate)}/${fmt(endDate)}`,
      location: `${cfg.primaryVenue.name}, ${cfg.primaryVenue.address}`,
      details: `Gokhon dohot Jou-jou Pernikahan Adat Batak Toba ${cfg.couple.groom.fullName} & ${cfg.couple.bride.fullName}. Lokasi: ${cfg.primaryVenue.mapDirectUrl}`
    });

    const link = document.getElementById("calendar-link");
    if (link) {
      link.href = `https://calendar.google.com/calendar/render?${gcalParams.toString()}`;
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

    const placeholderMap = [
      ["rsvp-name", copy.rsvpName],
      ["rsvp-phone", copy.rsvpPhone],
      ["wish-name", copy.wishName],
      ["wish-origin", `${copy.wishOrigin} (Opsional)`],
      ["wish-message", copy.wishText]
    ];
    placeholderMap.forEach(([id, text]) => {
      const el = document.getElementById(id);
      if (el && text) el.placeholder = text;
    });

    // 1. Story Quote & Photos
    const storyQuoteEl = document.getElementById("story-quote-text");
    if (storyQuoteEl && cfg.storyQuote) {
      storyQuoteEl.textContent = isBatak ? cfg.storyQuote.batak : cfg.storyQuote.id;
    }

    const storyGalleryEl = document.getElementById("story-gallery");
    if (storyGalleryEl && Array.isArray(cfg.storyPhotos)) {
      storyGalleryEl.innerHTML = cfg.storyPhotos
        .map(
          (src, idx) => `
          <figure class="story-photo-card">
            <img src="${escapeHTML(src)}" alt="Foto kenangan ${escapeHTML(cfg.couple.groom.shortName)} dan ${escapeHTML(cfg.couple.bride.shortName)} ${idx + 1}" loading="lazy" />
          </figure>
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

    // 3. Gift Cards & Address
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
      const phonePart = addr.phone && addr.phone.trim() ? ` &bull; ${escapeHTML(addr.phone)}` : "";
      addrBox.innerHTML = `
        <strong>${isBatak ? "Alamat Kirim Kado:" : "Alamat Pengiriman Kado:"}</strong>
        ${escapeHTML(addr.recipient)}${phonePart}<br/>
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
    if (btn && cfg.audio.trackTitle) {
      btn.title = cfg.audio.trackTitle;
    }

    if (cfg.audio.customMp3Url) {
      if (!customAudioEl) {
        customAudioEl = new Audio(cfg.audio.customMp3Url);
        customAudioEl.loop = true;
        customAudioEl.volume = 0.85;
      }
      const playPromise = customAudioEl.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          stopAudio();
        });
      }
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
     RSVP & WISHES STORAGE (SUPABASE / LOCAL FALLBACK)
     ------------------------------------------------------------------------ */
  async function renderWishes() {
    const feed = document.getElementById("wishes-feed");
    if (!feed) return;
    let wishes = [];
    try {
      wishes = await db.fetchWishes();
    } catch (_) {}

    if (!wishes.length) {
      const emptyText = currentLang === "batak"
        ? "Ndang adong dope pasupasu. Surathon ma tangiang na parjolo tu pengantin."
        : "Belum ada ucapan. Jadilah yang pertama menuliskan doa & ucapan untuk kedua mempelai.";
      feed.innerHTML = `<p class="wish-empty">${emptyText}</p>`;
      return;
    }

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
    rsvpForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("rsvp-name").value.trim();
      const phone = document.getElementById("rsvp-phone").value.trim();
      const relation = document.getElementById("rsvp-relation").value;
      const count = Number(document.getElementById("rsvp-count").value || 1);
      const attendance = rsvpForm.querySelector('input[name="attendance"]:checked')?.value || "hadir";
      if (!name) return;

      const submitBtn = rsvpForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        await db.createRsvp({ name, phone, relation, count, attendance });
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
      } catch (err) {
        console.error(err);
        showToast("Gagal menyimpan RSVP, coba lagi.");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });

    // Hide floating bottom nav while typing on mobile keyboards
    document.addEventListener("focusin", (e) => {
      if (e.target && e.target.matches("input, textarea, select")) {
        document.body.classList.add("is-typing");
      }
    });
    document.addEventListener("focusout", () => {
      setTimeout(() => {
        const active = document.activeElement;
        if (!active || !active.matches("input, textarea, select")) {
          document.body.classList.remove("is-typing");
        }
      }, 120);
    });

    const wishForm = document.getElementById("wish-form");
    wishForm?.addEventListener("submit", async (e) => {
      e.preventDefault();
      const name = document.getElementById("wish-name").value.trim();
      const relation = document.getElementById("wish-origin").value.trim();
      const message = document.getElementById("wish-message").value.trim();
      if (!name) {
        document.getElementById("wish-name")?.focus();
        showToast("Mohon isi Nama terlebih dahulu.");
        return;
      }
      if (!message) {
        document.getElementById("wish-message")?.focus();
        showToast("Mohon isi Ucapan terlebih dahulu.");
        return;
      }

      const submitBtn = wishForm.querySelector('button[type="submit"]');
      if (submitBtn) submitBtn.disabled = true;

      try {
        await db.createWish({ name, relation: relation || "Tamu Undangan", message });
        await renderWishes();
        wishForm.reset();
        showToast("Mauliate! Ucapan & doa terkirim.");
      } catch (err) {
        console.error(err);
        showToast("Gagal mengirim ucapan, coba lagi.");
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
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
    renderWishes();
    startCountdown();
    bindEvents();
    initObservers();
  });
})();
