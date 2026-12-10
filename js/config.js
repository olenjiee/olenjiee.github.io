/* Isi link & pengaturan di sini (sumber: brand.json + bahan/teks/link.md).
   Selama masih "" (belum ada), tombolnya tampil tapi memunculkan pesan "link coming soon". */
window.OLJ_CONFIG = {
  links: {
    fiverr: "https://www.fiverr.com/olenjiee",     // profil Fiverr
    paypal: "",     // link PayPal (paypal.me/...)
    kofi: "https://ko-fi.com/olenjiee",
    x: "https://x.com/olenjiee",
    instagram: "https://www.instagram.com/olenjiees_/",
    discord: "",    // link undangan server Discord (kalau nanti ada, ini yang dipakai)
    discordUsername: "olenjiee"   // dipakai selama belum ada link: tombol menyalin username
  },
  queue: {
    // Google Sheet > File > Share > Publish to web > pilih sheet > CSV. Tempel link-nya di sini.
    // Kolom: kode, layanan, tahap, update
    sheetCsvUrl: "",
    fallbackJson: "data/queue.json",
    maxSlots: 5       // slot maksimum (sementara 5, belum ditentukan)
  }
};
