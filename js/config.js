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
  tawkSrc: "https://embed.tawk.to/6b1aaddf7d19d843c192a57c/1k9g3ed72",
  queue: {
    // Google Sheet > File > Share > Publish to web > pilih sheet > CSV. Tempel link-nya di sini.
    // Kolom: kode, layanan, tahap, update
    sheetCsvUrl: "",
    fallbackJson: "data/queue.json",
    maxSlots: 5       // slot maksimum (sementara 5, belum ditentukan)
  }
};
