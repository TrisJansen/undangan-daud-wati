/**
 * Authentic Batak Toba Gorga Ornaments (Sitolu Warna) & Minimalist Line Icons
 * Menghilangkan ilustrasi kartun dan simbol Unicode generik;
 * digantikan oleh ukiran Gorga Ipon-ipon / Simarogung-ogung serta ikon SVG presisi.
 */

window.BATAK_SVG = {
  /**
   * Pita Ukiran Gorga Batak Toba (Sitolu Warna: Merah Bata, Putih Kapur, Hitam Arang)
   * Terinspirasi langsung dari ukiran Gorga Ipon-ipon & Simarogung-ogung pada Rumah Bolon.
   */
  gorgaDivider: `
    <svg viewBox="0 0 720 38" class="art-svg art-gorga-band" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <pattern id="gorgaSitoluWarna" width="120" height="38" patternUnits="userSpaceOnUse">
          <!-- Latar kayu hitam arang -->
          <rect width="120" height="38" fill="#16100F"/>
          <!-- Garis pembatas atas & bawah (Gorga Ipon-ipon: deretan gigi segitiga) -->
          <path d="M0,4 L6,0 L12,4 L18,0 L24,4 L30,0 L36,4 L42,0 L48,4 L54,0 L60,4 L66,0 L72,4 L78,0 L84,4 L90,0 L96,4 L102,0 L108,4 L114,0 L120,4" fill="none" stroke="#EFE7D6" stroke-width="1.2"/>
          <path d="M0,34 L6,38 L12,34 L18,38 L24,34 L30,38 L36,34 L42,38 L48,34 L54,38 L60,34 L66,38 L72,34 L78,38 L84,34 L90,38 L96,34 L102,38 L108,34 L114,38 L120,34" fill="none" stroke="#EFE7D6" stroke-width="1.2"/>
          <!-- Bidang tengah merah bata Batak -->
          <rect x="0" y="6" width="120" height="26" fill="#84181C"/>
          <!-- Sulur Spiral Simarogung-ogung simetris (Putih kapur & aksen hitam) -->
          <path d="M4,19 C10,9 26,9 32,19 C38,29 52,29 58,19 C54,12 46,12 44,18 C43,22 47,24 50,21" fill="none" stroke="#EFE7D6" stroke-width="2.1" stroke-linecap="round"/>
          <path d="M116,19 C110,9 94,9 88,19 C82,29 68,29 62,19 C66,12 74,12 76,18 C77,22 73,24 70,21" fill="none" stroke="#EFE7D6" stroke-width="2.1" stroke-linecap="round"/>
          <path d="M14,21 C18,15 24,15 27,20" fill="none" stroke="#16100F" stroke-width="2" stroke-linecap="round"/>
          <path d="M106,21 C102,15 96,15 93,20" fill="none" stroke="#16100F" stroke-width="2" stroke-linecap="round"/>
          <!-- Mata Gorga / Bindu titik tengah -->
          <circle cx="60" cy="19" r="3.2" fill="#16100F" stroke="#EFE7D6" stroke-width="1.3"/>
          <circle cx="0" cy="19" r="2.6" fill="#C89D54"/>
          <circle cx="120" cy="19" r="2.6" fill="#C89D54"/>
        </pattern>
      </defs>
      <rect width="720" height="38" fill="url(#gorgaSitoluWarna)"/>
    </svg>
  `,

  /**
   * Segel Monogram Pengantin (Digunakan bila foto mempelai belum diisi)
   */
  createMonogramSeal(letter, marga) {
    return `
      <div class="monogram-seal" aria-label="Segel Monogram ${letter}">
        <img src="assets/gorga-medallion.png" alt="" class="seal-gorga-bg" aria-hidden="true" />
        <div class="seal-center">
          <span class="seal-letter">${letter}</span>
          <span class="seal-marga">${marga}</span>
        </div>
      </div>
    `;
  },

  /**
   * Kumpulan Ikon Vektor Presisi (Stroke 1.5px seragam)
   */
  icons: {
    calendar: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
    mapPin: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    copy: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
    broadcast: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="2"/><path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14"/></svg>`,
    gorgaStar: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 14.5 9.5 22 12 14.5 14.5 12 22 9.5 14.5 2 12 9.5 9.5"/></svg>`
  }
};
