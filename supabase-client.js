/**
 * Shared Supabase REST Client (Tanpa library eksternal / build step)
 * Otomatis menggunakan Supabase jika url & anonKey diisi di data.js,
 * dan fallback ke localStorage jika belum dikoneksikan.
 */
(function () {
  "use strict";

  const STORAGE_KEYS = {
    rsvp: "batak_wedding_rsvp_v3",
    wishes: "batak_wedding_wishes_v3"
  };

  function getConfig() {
    const sb = (window.WEDDING_CONFIG && window.WEDDING_CONFIG.supabase) || {};
    const url = String(sb.url || "").trim().replace(/\/+$/, "");
    const anonKey = String(sb.anonKey || "").trim();
    return { url, anonKey };
  }

  function isConfigured() {
    const { url, anonKey } = getConfig();
    return Boolean(url && anonKey);
  }

  async function sbFetch(path, options = {}) {
    const { url, anonKey } = getConfig();
    const baseHeaders = {
      apikey: anonKey,
      "Content-Type": "application/json"
    };
    if (anonKey.startsWith("eyJ")) {
      baseHeaders.Authorization = `Bearer ${anonKey}`;
    }
    const headers = Object.assign(baseHeaders, options.headers || {});

    const res = await fetch(`${url}/rest/v1/${path}`, Object.assign({}, options, { headers }));
    if (!res.ok) {
      const errText = await res.text().catch(() => res.statusText);
      throw new Error(`Supabase error (${res.status}): ${errText}`);
    }
    if (res.status === 204) return null;
    const text = await res.text();
    return text ? JSON.parse(text) : null;
  }

  function readLocal(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return fallback;
  }

  function writeLocal(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  function mapRsvpFromDb(row) {
    return {
      id: row.id,
      name: row.name,
      phone: row.phone || "",
      relation: row.relation || "",
      count: Number(row.guest_count || 1),
      attendance: row.attendance || "hadir",
      ts: row.created_at ? new Date(row.created_at).getTime() : Date.now()
    };
  }

  window.WeddingDB = {
    STORAGE_KEYS,
    isConfigured,

    async fetchRsvps() {
      if (!isConfigured()) {
        return readLocal(STORAGE_KEYS.rsvp, []);
      }
      const rows = await sbFetch("rsvps?select=*&order=created_at.desc");
      return Array.isArray(rows) ? rows.map(mapRsvpFromDb) : [];
    },

    async createRsvp(entry) {
      if (!isConfigured()) {
        const list = readLocal(STORAGE_KEYS.rsvp, []);
        const item = Object.assign({ ts: Date.now() }, entry);
        list.unshift(item);
        writeLocal(STORAGE_KEYS.rsvp, list);
        return item;
      }

      const payload = {
        name: entry.name,
        phone: entry.phone || "",
        relation: entry.relation || "",
        guest_count: Number(entry.count || 1),
        attendance: entry.attendance || "hadir"
      };
      const rows = await sbFetch("rsvps", {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify(payload)
      });
      return Array.isArray(rows) && rows[0] ? mapRsvpFromDb(rows[0]) : payload;
    },

    async deleteRsvp(id, fallbackIndex) {
      if (!isConfigured()) {
        const list = readLocal(STORAGE_KEYS.rsvp, []);
        if (fallbackIndex >= 0 && fallbackIndex < list.length) {
          list.splice(fallbackIndex, 1);
          writeLocal(STORAGE_KEYS.rsvp, list);
        }
        return;
      }
      await sbFetch(`rsvps?id=eq.${encodeURIComponent(id)}`, { method: "DELETE" });
    },

    async fetchWishes() {
      const defaults = (window.WEDDING_CONFIG && window.WEDDING_CONFIG.initialWishes) || [];
      if (!isConfigured()) {
        return readLocal(STORAGE_KEYS.wishes, defaults);
      }
      const rows = await sbFetch("wishes?select=*&order=created_at.desc");
      if (!Array.isArray(rows) || rows.length === 0) {
        return defaults;
      }
      return rows.map((r) => ({
        id: r.id,
        name: r.name,
        relation: r.relation || "Tamu Undangan",
        message: r.message
      }));
    },

    async createWish(entry) {
      if (!isConfigured()) {
        const defaults = (window.WEDDING_CONFIG && window.WEDDING_CONFIG.initialWishes) || [];
        const list = readLocal(STORAGE_KEYS.wishes, defaults);
        list.unshift(entry);
        writeLocal(STORAGE_KEYS.wishes, list);
        return entry;
      }
      const rows = await sbFetch("wishes", {
        method: "POST",
        headers: { Prefer: "return=representation" },
        body: JSON.stringify({
          name: entry.name,
          relation: entry.relation || "Tamu Undangan",
          message: entry.message
        })
      });
      return Array.isArray(rows) && rows[0] ? rows[0] : entry;
    }
  };
})();
