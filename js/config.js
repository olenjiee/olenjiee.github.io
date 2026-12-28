/* Isi link & pengaturan di sini (sumber: brand.json + bahan/teks/link.md).
   Selama masih "" (belum ada), tombolnya tampil tapi memunculkan pesan "link coming soon". */
window.OLJ_CONFIG = {
  links: {
    fiverr: "https://www.fiverr.com/olenjiee",     // profil Fiverr
    paypal: "",     // link PayPal (paypal.me/...)
    kofi: "https://ko-fi.com/olenjiee",
    x: "https://x.com/olenjiee",
    instagram: "https://www.instagram.com/olenjiees_/",
    discord: "https://discord.com/users/844037821018144828",    // profil Discord (bisa diganti link undangan server)
    discordUsername: "olenjiee"   // dipakai selama belum ada link: tombol menyalin username
  },
  // Live chat Tawk.to: tempel link dari Administration > Channels > Chat Widget (https://embed.tawk.to/.../...).
  // Selama kosong, tombol "Ask me" buka profil Discord.
  // Link order per service (kartu di bagian Services). Kosong = pakai link umum di atas.
  services: {
    pfp:          { name: "PFP",          fiverr: "https://www.fiverr.com/olenjiee/make-custom-chibi-twitch-emotes-for-your-stream", kofi: "https://ko-fi.com/olenjiee/commissions" },
    illustration: { name: "Illustration", fiverr: "https://www.fiverr.com/olenjiee/draw-anime-illustration-original-character-fanart-or-portrait", kofi: "https://ko-fi.com/olenjiee/commissions" },
    ych:          { name: "YCH",          fiverr: "", kofi: "https://ko-fi.com/olenjiee/commissions" },
    charsheet:    { name: "Char Sheet",   fiverr: "https://www.fiverr.com/olenjiee/draw-anime-character-design-and-character-sheet-for-your-oc-or-vtuber", kofi: "https://ko-fi.com/c/cfe1953400" },
    emotes:       { name: "Emotes",       fiverr: "https://www.fiverr.com/olenjiee/draw-custom-cute-chibi-emotes-for-twitch-stream-sticker", kofi: "https://ko-fi.com/c/d9314c2eab" }
  },
  tawkSrc: "https://embed.tawk.to/6b1aaddf7d19d843c192a57c/1k9g3ed72",
  queue: {
    // Google Sheet > File > Share > Publish to web > pilih sheet > CSV. Tempel link-nya di sini.
    // Kolom: klien, layanan, tahap, update
    sheetCsvUrl: "https://docs.google.com/spreadsheets/d/e/2PACX-1vStBxTTaWd09xmEqNYcOVaGm3mr2pNZ-x8omNildnWazwiYGvZ2V-Pk8hLTrW-16uex9p3kjXiKHQSa/pub?gid=101&single=true&output=csv",
    fallbackJson: "data/queue.json",
    maxSlots: 8       // slot maksimum (ditentukan Olenjiee 2026-12-28)
  }
};
