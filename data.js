/**
 * KONFIGURASI UNDANGAN PERNIKAHAN ADAT BATAK TOBA
 * Ubah data di bawah ini sesuai informasi mempelai, orang tua, jadwal acara, dan rekening.
 */

window.WEDDING_CONFIG = {
  // PIN khusus pemilik acara untuk mengakses halaman pembuat link tamu (buat-link.html)
  ownerPin: "141226",

  couple: {
    bride: {
      shortName: "Wati",
      fullName: "Wati Benria Sinamora, SE",
      monogram: "W",
      marga: "br. Simamora",
      childOrder: "Putri dari",
      childOrderBatak: "Boru sian",
      father: "Bapak Ganda Simamora",
      mother: "Ibu Lidia Simanullang",
      origin: "Keluarga Parboru",
      instagram: "@wa.smr",
      photoUrl: "assets/bride-wati.jpg"
    },
    groom: {
      shortName: "Daud",
      fullName: "Daud Hamonangan Simatupang, SP",
      monogram: "D",
      marga: "Simatupang",
      childOrder: "Putra dari",
      childOrderBatak: "Anak sian",
      father: "Bapak Marokker Simatupang",
      mother: "Ibu Delima Simanjuntak",
      origin: "Keluarga Paranak",
      instagram: "@daudsimatupang21",
      photoUrl: "assets/groom-daud.jpg"
    }
  },

  weddingDateISO: "2026-12-14T09:00:00+07:00",
  displayDateID: "Senin, 14 Desember 2026",
  displayDateBatak: "Ari Senin, 14 Desember 2026",

  heroPhoto: "assets/couple-hero.jpg",
  coverBgPhoto: "assets/rumah-bolon.jpg",

  scripture: {
    ref: "Kolose 3 : 14",
    id: "“Dan di atas semuanya itu: kenakanlah kasih, sebagai pengikat yang mempersatukan dan menyempurnakan.”",
    batak: "“Alai di ginjang ni saluhutna i: masihaholongan ma hamu, ai i do rahut-rahut na sun denggan.”"
  },

  events: [
    {
      key: "pamasumasuon",
      badgeID: "Pemberkatan Kudus",
      badgeBatak: "Pamasumasuon",
      titleID: "Pemberkatan Nikah",
      titleBatak: "Pamasumasuon Parbagason",
      dateID: "Senin, 14 Desember 2026",
      dateBatak: "Ari Senin, 14 Desember 2026",
      time: "08.30 – 10.30 WIB",
      venue: "GMI Pos-Pi Sei Deras",
      address: "Desa Bilah, Kec. Bilah Hilir, Kab. Labuhan Batu, Prov. Sumatera Utara",
      mapUrl: "https://maps.google.com/?q=GMI+Pos-Pi+Sei+Deras+Desa+Bilah+Bilah+Hilir+Labuhanbatu",
      dresscodeID: "Busana gereja rapi / Kebaya formal",
      dresscodeBatak: "Pakean huria / Kebaya & Ulos"
    },
    {
      key: "unjuk",
      badgeID: "Resepsi & Adat",
      badgeBatak: "Ulaon Unjuk",
      titleID: "Pesta Adat (Ulaon Unjuk)",
      titleBatak: "Pesta Adat & Mangulosi",
      dateID: "Senin, 14 Desember 2026",
      dateBatak: "Ari Senin, 14 Desember 2026",
      time: "11.30 WIB – Selesai",
      venue: "Perumahan PT Daya Labuhan Indah (PT DLI) Kebun Sei Deras",
      address: "Desa Sei Tampang, Kecamatan Bilah Hilir, Kabupaten Labuhanbatu, Provinsi Sumatera Utara",
      mapUrl: "https://maps.app.goo.gl/4TtQy79PwCuP72887",
      dresscodeID: "Batik / Kebaya dengan sentuhan Ulos",
      dresscodeBatak: "Pakean adat / Kebaya & Ulos Sadum"
    }
  ],

  primaryVenue: {
    name: "Perumahan PT Daya Labuhan Indah (PT DLI) Kebun Sei Deras",
    address: "Desa Sei Tampang, Kecamatan Bilah Hilir, Kabupaten Labuhanbatu, Provinsi Sumatera Utara",
    mapEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=100.104%2C2.346%2C100.124%2C2.362&layer=mapnik&marker=2.3541169%2C100.1143176",
    mapDirectUrl: "https://maps.app.goo.gl/4TtQy79PwCuP72887",
    liveStreamUrl: "https://youtube.com",
    liveStreamLabelID: "Live Streaming Pemberkatan",
    liveStreamLabelBatak: "Siaran Langsung Pamasumasuon"
  },

  storyQuote: {
    id: "Tidak ada yang spesial dalam cerita kami. Tapi kami sangat spesial untuk satu sama lain. Dan Kami bersyukur, dipertemukan Tuhan di waktu terbaik. Kini kami menanti hari istimewa kami.",
    batak: "Ndang adong na marimbar di barita nami. Alai mansai arga do hami sada tu sada. Jala mandok mauliate do hami, dipajumpang Tuhan di tingki na dumenggan. Nuaeng managam ari na marmulia i ma hami."
  },

  gifts: {
    accounts: [
      {
        bank: "BCA",
        accountNumber: "7402308241",
        accountHolder: "Wati Benria Simamora",
        note: "Tanda Kasih Mempelai"
      },
      {
        bank: "BNI",
        accountNumber: "2095651899",
        accountHolder: "Daud Hamonangan Simatupang",
        note: "Tumpak / Kado Pernikahan"
      }
    ],
    shippingAddress: {
      recipient: "Daud Hamonangan Simatupang & Wati Benria Simamora",
      phone: "",
      address: "Perumahan PT Daya Labuhan Indah (PT DLI) Kebun Sei Deras, Desa Sei Tampang, Kecamatan Bilah Hilir, Kabupaten Labuhanbatu, Provinsi Sumatera Utara"
    }
  },

  initialWishes: [
    {
      name: "Kel. Besar Marga Simanjuntak",
      relation: "Hula-hula • Medan",
      message: "Sahat-sahat ni solu ma tu bontean, leleng ma hamu mangolu, sahat tu parhorasan, sahat tu panggabean. Tuhan memberkati Daud dan Wati."
    },
    {
      name: "Togar Napitupulu",
      relation: "Sahabat • Jakarta",
      message: "Selamat menempuh hidup baru Daud dan Wati! Semoga selalu kompak, saling menguatkan, dan bahagia selalu sampai tua."
    },
    {
      name: "Marlina br. Simamora",
      relation: "Dongan Tubu • Bandung",
      message: "Turut bersukacita dari Bandung. Selamat menyambut hari pemberkatan dan pesta adat di bulan Desember!"
    }
  ],

  audio: {
    customMp3Url: "assets/lagu-pernikahan.m4a",
    trackTitle: "Ho Na Manampuna Au"
  }
};

window.I18N_COPY = {
  id: {
    coverKicker: "Gokhon dohot Jou-jou",
    coverGuestPrefix: "Kepada Yth. Bapak/Ibu/Saudara/i",
    coverGuestDefault: "Keluarga Besar & Sahabat Terkasih",
    openBtn: "Buka Undangan",
    openHint: "Tersingkapnya selendang Ulos doa restu",
    heroGreeting: "Horas di Bagasan Holong",
    heroIntro: "Dengan mengucap syukur kepada Tuhan Yang Maha Kasih, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memberikan doa restu pada pemberkatan serta pesta adat pernikahan putra-putri kami.",
    coupleHeading: "Kedua Mempelai",
    coupleSub: "Dipadukan dalam kasih Tuhan dan ikatan adat Batak Toba",
    brideTag: "Parboru • Mempelai Wanita",
    groomTag: "Paranak • Mempelai Pria",
    storyHeading: "Jejak Perjalanan",
    countdownHeading: "Menuju Hari Bahagia",
    days: "Hari",
    hours: "Jam",
    minutes: "Menit",
    seconds: "Detik",
    saveDate: "Simpan ke Kalender",
    eventsHeading: "Jadwal Pemberkatan & Pesta Adat",
    eventsSub: "Kehadiran serta doa restu Bapak/Ibu/Saudara/i merupakan kehormatan dan sukacita terbesar bagi kami",
    seeLocation: "Buka Peta",
    dresscodeLabel: "Busana:",
    venueHeading: "Lokasi Pesta Adat",
    rsvpHeading: "Konfirmasi Kehadiran (RSVP)",
    rsvpSub: "Mohon kesediaan Bapak/Ibu/Saudara/i mengisi konfirmasi kehadiran untuk kelancaran penyambutan dan acara adat.",
    rsvpName: "Nama Lengkap & Marga/Boru",
    rsvpPhone: "Nomor WhatsApp",
    rsvpRelation: "Partuturon / Kekerabatan",
    rsvpGuests: "Jumlah Hadir",
    rsvpStatusYes: "Hadir langsung di lokasi acara",
    rsvpStatusVirtual: "Mengikuti secara daring (Live Streaming)",
    rsvpStatusNo: "Berhalangan hadir — mengirim doa restu",
    rsvpStatAttending: "Hadir",
    rsvpStatVirtual: "Daring",
    rsvpStatTotal: "Total Tamu",
    rsvpSubmit: "Kirim Konfirmasi",
    giftHeading: "Tumpak & Tanda Kasih",
    giftSub: "Doa restu dan kehadiran Anda adalah sukacita terbesar bagi kami. Bagi kerabat yang berhalangan hadir dan ingin mengirimkan tanda kasih, dapat melalui rekening berikut.",
    copyAccount: "Salin Rekening",
    copied: "Nomor rekening disalin",
    wishesHeading: "Doa Restu & Ucapan",
    wishesSub: "Tuliskan doa atau ucapan terbaik untuk kedua mempelai",
    wishName: "Nama & Marga/Boru",
    wishOrigin: "Asal / Kekerabatan",
    wishText: "Tulis ucapan atau doa restu...",
    wishSubmit: "Kirim Ucapan",
    footerQuote: "“Sada songon daion mual, unang mardua songon daion tuak.”",
    footerMeaning: "Sehati sejiwa bagai jernihnya air mata air, teguh dalam kasih sepanjang masa.",
    navCouple: "Mempelai",
    navStory: "Kisah",
    navEvents: "Acara",
    navRsvp: "RSVP",
    navWishes: "Ucapan"
  },
  batak: {
    coverKicker: "Gokhon dohot Jou-jou",
    coverGuestPrefix: "Mandapothon Na Pinarsangapan",
    coverGuestDefault: "Raja ni Hula-hula, Dongan Tubu & Boru",
    openBtn: "Buka Gokhon",
    openHint: "Tungkap ma Ulos Pasupasu",
    heroGreeting: "Horas di Bagasan Holong",
    heroIntro: "Dibagasan asi dohot holong na sian Tuhanta, ro do hami manggokhon huhut manjou hamu angka napinarsangapan asa marneang ni langka hamu ro mangadopi Pesta Pamasumasuon dohot Ulaon Unjuk nami.",
    coupleHeading: "Pangoli dohot Oroan",
    coupleSub: "Pinadomu di bagasan holong ni Tuhan dohot ruhut ni adat Batak Toba",
    brideTag: "Boru Hasian • Oroan (Parboru)",
    groomTag: "Anak Pangoli • Pangoli (Paranak)",
    storyHeading: "Barita Nami",
    countdownHeading: "Managam Ari Pesta",
    days: "Ari",
    hours: "Jom",
    minutes: "Menit",
    seconds: "Detik",
    saveDate: "Simpan tu Kalender",
    eventsHeading: "Ruhut ni Ulaon Huria & Adat",
    eventsSub: "Haroro dohot tangiang pasupasu muna do hasangapon na umbalga di hami",
    seeLocation: "Ida Peta",
    dresscodeLabel: "Pakean:",
    venueHeading: "Inganan ni Ulaon Unjuk",
    rsvpHeading: "Paboa Haroro (RSVP)",
    rsvpSub: "Dipangido roha nami asa dipaboa hamu haroro muna laho paradehon inganan dohot sipanganon.",
    rsvpName: "Goar Gok dohot Marga/Boru",
    rsvpPhone: "Nomor WhatsApp",
    rsvpRelation: "Partuturon (Dalihan Na Tolu)",
    rsvpGuests: "Bilangan ni na Ro",
    rsvpStatusYes: "Ro do Hami tu inganan ulaon",
    rsvpStatusVirtual: "Mandohoti sian Daring (Streaming)",
    rsvpStatusNo: "Ndang Tarbahen Ro — Pasahathon Tangiang",
    rsvpStatAttending: "Ro",
    rsvpStatVirtual: "Daring",
    rsvpStatTotal: "Toropna",
    rsvpSubmit: "Tongos Paboa Haroro",
    giftHeading: "Tumpak & Silehon-lehon Holong",
    giftSub: "Haroro dohot tangiang muna do tumpak na ummarga. Alai molo adong roha muna pasahathon tumpak digital, boi ma marhite rekening on.",
    copyAccount: "Salin Rekening",
    copied: "Nomor rekening nunga disalin",
    wishesHeading: "Pasupasu & Tangiang",
    wishesSub: "Surathon ma tangiang pasupasu tu pangoli dohot oroan",
    wishName: "Goar & Marga/Boru",
    wishOrigin: "Huta / Partuturon",
    wishText: "Surathon pasupasu manang tangiang...",
    wishSubmit: "Tongos Pasupasu",
    footerQuote: "“Sada songon daion mual, unang mardua songon daion tuak.”",
    footerMeaning: "Marsada ni roha di bagasan dame dohot holong saleleng ni lelengna.",
    navCouple: "Pangoli",
    navStory: "Barita",
    navEvents: "Ulaon",
    navRsvp: "Haroro",
    navWishes: "Ucapan"
  }
};
