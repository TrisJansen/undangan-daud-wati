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
      instagram: "@watisinamora",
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
      instagram: "@daudsimatupang",
      photoUrl: "assets/groom-daud.jpg"
    }
  },

  weddingDateISO: "2026-12-14T09:00:00+07:00",
  displayDateID: "Senin, 14 Desember 2026",
  displayDateBatak: "Ari Senin, 14 Desember 2026",

  heroPhoto: "assets/rumah-gorga.jpg",
  coverBgPhoto: "assets/rumah-bolon.jpg",
  gorgaMedallion: "assets/gorga-medallion.png",

  scripture: {
    ref: "Kolose 3 : 14",
    id: "“Dan di atas semuanya itu: kenakanlah kasih, sebagai pengikat yang mempersatukan dan menyempurnakan.”",
    batak: "“Alai di ginjang ni saluhutna i: masihaholongan ma hamu, ai i do rahut-rahut na sun denggan.”"
  },

  events: [
    {
      key: "martumpol",
      badgeID: "Ikat Janji Nikah",
      badgeBatak: "Ulaon Marpadan",
      titleID: "Martumpol",
      titleBatak: "Martumpol",
      dateID: "Sabtu, 5 Desember 2026",
      dateBatak: "Ari Sabtu, 5 Desember 2026",
      time: "10.00 WIB – Selesai",
      venue: "Gereja HKBP Sudirman",
      address: "Jl. Jend. Sudirman Kav. 45, Jakarta Pusat",
      mapUrl: "https://maps.google.com/?q=HKBP+Sudirman+Jakarta",
      dresscodeID: "Kemeja putih / Kebaya & selendang Ulos",
      dresscodeBatak: "Baju nabontar / Kebaya & Ulos"
    },
    {
      key: "pamasumasuon",
      badgeID: "Pemberkatan Kudus",
      badgeBatak: "Pamasumasuon",
      titleID: "Pemberkatan Nikah",
      titleBatak: "Pamasumasuon Parbagason",
      dateID: "Senin, 14 Desember 2026",
      dateBatak: "Ari Senin, 14 Desember 2026",
      time: "08.30 – 10.30 WIB",
      venue: "Gereja HKBP Menteng",
      address: "Jl. Taman Cut Mutia No. 12, Menteng, Jakarta Pusat",
      mapUrl: "https://maps.google.com/?q=Menteng+Jakarta+Pusat",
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
      venue: "Sopo Godang Mulia Raja",
      address: "Jl. Letjen MT Haryono Kav. 28, Cawang, Jakarta Selatan",
      mapUrl: "https://maps.google.com/?q=Cawang+Jakarta+Selatan",
      dresscodeID: "Batik / Kebaya dengan sentuhan Ulos",
      dresscodeBatak: "Pakean adat / Kebaya & Ulos Sadum"
    }
  ],

  primaryVenue: {
    name: "Sopo Godang Mulia Raja",
    address: "Jl. Letjen MT Haryono Kav. 28, Cawang, Jakarta Selatan",
    mapEmbedUrl: "https://www.openstreetmap.org/export/embed.html?bbox=106.854%2C-6.249%2C106.876%2C-6.235&layer=mapnik&marker=-6.242%2C106.865",
    mapDirectUrl: "https://maps.google.com/?q=Cawang+Jakarta+Selatan",
    liveStreamUrl: "https://youtube.com",
    liveStreamLabelID: "Live Streaming Pemberkatan",
    liveStreamLabelBatak: "Siaran Langsung Pamasumasuon"
  },

  loveStory: [
    {
      step: "01",
      year: "2022",
      titleID: "Pertemuan Pertama",
      titleBatak: "Parmulaan Pajumpang",
      descID: "Berawal dari perjumpaan sederhana di kegiatan persekutuan pemuda. Percakapan hangat tentang keluarga dan kampung halaman perlahan menumbuhkan rasa saling peduli.",
      descBatak: "Pajumpang di ulaon Naposobulung. Sian manghatai taringot tu bona pasogit dohot keluarga, lam tubu ma holong ni roha."
    },
    {
      step: "02",
      year: "2024",
      titleID: "Saling Mengenal Lebih Dekat",
      titleBatak: "Marsitandaan di Bagasan Roha",
      descID: "Melangkah bersama mengajarkan kami arti kesabaran, saling menguatkan dalam doa, dan mengenal kedua keluarga besar dengan penuh kehangatan.",
      descBatak: "Mardalan rap mangajari hami marbenget ni roha, marsiurupan di tangiang, jala mananda keluarga sian dua pihak."
    },
    {
      step: "03",
      year: "2026",
      titleID: "Marhusip & Marhata Sinamot",
      titleBatak: "Marhusip & Marhata Sinamot",
      descID: "Keluarga besar Paranak (Simatupang) dan Parboru (Simamora) duduk bersama dalam musyawarah adat, menyepakati langkah menuju pemberkatan kudus.",
      descBatak: "Pungu ma keluarga besar Paranak (Simatupang) dohot Parboru (Simamora) di bagasan hasadaon ni Dalihan Na Tolu."
    },
    {
      step: "04",
      year: "Des 2026",
      titleID: "Pemberkatan & Ulaon Unjuk",
      titleBatak: "Pamasumasuon & Ulaon Unjuk",
      descID: "Dengan rendah hati kami memohon doa restu dan ulos kasih dari orang tua, Hula-hula, Tulang, Dongan Tubu, Boru, serta seluruh sahabat.",
      descBatak: "Dibagasan serep ni roha, mangido tangiang pasupasu dohot Ulos holong sian natua-tua, Hula-hula, Tulang, dohot sude sisolhot."
    }
  ],

  dalihanNaTolu: [
    {
      pillar: "Hula-hula & Tulang",
      meaningID: "Pihak pemberi berkat dari garis ibu & istri",
      meaningBatak: "Mata ni ari binsar sipasahat pasupasu",
      groups: [
        "Raja ni Hula-hula: Kel. Besar Marga Simanjuntak",
        "Raja ni Hula-hula: Kel. Besar Marga Simanullang",
        "Tulang & Bona Tulang Keluarga Paranak & Parboru"
      ]
    },
    {
      pillar: "Dongan Tubu & Sabutuha",
      meaningID: "Saudara semarga & punguan se-asal",
      meaningBatak: "Haha anggi na marsihaholongan",
      groups: [
        "Punguan Pomparan Ompu Raja Simatupang",
        "Punguan Pomparan Raja Simamora & Boruna",
        "Keluarga Besar Paranak & Parboru"
      ]
    },
    {
      pillar: "Boru, Bere & Ale-ale",
      meaningID: "Saudara pihak menantu, keponakan & sahabat",
      meaningBatak: "Boru hasian, bere, ibebere dohot dongan sahuta",
      groups: [
        "Raja ni Boru & Bere Simatupang / Simamora",
        "Naposobulung HKBP & Rekan Seperjuangan",
        "Sahabat Kerja & Tetangga Sahuta"
      ]
    }
  ],

  gifts: {
    accounts: [
      {
        bank: "BCA",
        accountNumber: "5210 8842 9103",
        accountHolder: "Daud Hamonangan Simatupang",
        note: "Tumpak / Kado Pernikahan"
      },
      {
        bank: "Bank Mandiri",
        accountNumber: "1240 0093 4812 7",
        accountHolder: "Wati Benria Sinamora",
        note: "Tanda Kasih Mempelai"
      }
    ],
    shippingAddress: {
      recipient: "Daud Hamonangan Simatupang & Wati Benria Sinamora",
      phone: "+62 812-8800-1927",
      address: "Jl. Cempaka Putih Tengah XVII No. 18, Jakarta Pusat 10510"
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
    customMp3Url: "",
    trackTitle: "Hasapi Toba"
  }
};

window.I18N_COPY = {
  id: {
    coverKicker: "GOKHON DOHOT JOU-JOU",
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
    storySub: "Dari perjumpaan sederhana menuju ikatan suci di hadapan Tuhan dan keluarga",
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
    dalihanHeading: "Turut Mengundang • Dalihan Na Tolu",
    dalihanSub: "Somba Marhula-hula, Elek Marboru, Manat Mardongan Tubu",
    rsvpHeading: "Konfirmasi Kehadiran (RSVP)",
    rsvpSub: "Mohon kesediaan Bapak/Ibu/Saudara/i mengisi konfirmasi kehadiran untuk kelancaran penyambutan dan acara adat.",
    rsvpName: "Nama Lengkap & Marga/Boru",
    rsvpPhone: "Nomor WhatsApp",
    rsvpRelation: "Partuturon / Kekerabatan",
    rsvpGuests: "Jumlah Hadir",
    rsvpStatusYes: "Hadir langsung di Sopo Godang",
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
    coverKicker: "GOKHON DOHOT JOU-JOU",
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
    storyHeading: "Pardalanan Holong",
    storySub: "Barita pardalanan sian pajumpang sahat tu bagas joro ni Debata",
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
    dalihanHeading: "Dohot Manggokhon • Dalihan Na Tolu",
    dalihanSub: "Somba Marhula-hula, Elek Marboru, Manat Mardongan Tubu",
    rsvpHeading: "Paboa Haroro (RSVP)",
    rsvpSub: "Dipangido roha nami asa dipaboa hamu haroro muna laho paradehon inganan dohot sipanganon.",
    rsvpName: "Goar Gok dohot Marga/Boru",
    rsvpPhone: "Nomor WhatsApp",
    rsvpRelation: "Partuturon (Dalihan Na Tolu)",
    rsvpGuests: "Bilangan ni na Ro",
    rsvpStatusYes: "Ro do Hami tu Sopo Godang",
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
