# BRIEF: Video Promo Flux "Jam 2 Pagi"

- **Produk:** Flux, PT Nocola IoT Solution
- **Penonton:** manajer pabrik, tim maintenance, engineer
- **Pesan utama:** Masalah mesin ketahuan sebelum jadi kerusakan besar.
- **Format:** sekitar 30 detik, 1080x1920, 30 fps, untuk Reels/TikTok/Status WA
- **Gaya:** model 3D dengan kamera isometrik, bersih, modern, tetap jelas tanpa suara
- **Status:** storyboard disetujui, animasi 3D versi pertama selesai, menunggu logo, rekaman, dan musik

## Arah visual

- **Benang merah:** satu garis suhu yang tersambung dari scene 1 sampai 7.
- **Warna bercerita:** biru gelap untuk malam, merah untuk bahaya, warna merek Flux untuk solusi. Warna merek diambil dari logo; sebelum logo ada, dipakai warna sementara.
- **Posisi teks:** jauh dari tepi atas, bawah, dan kanan yang tertutup tombol aplikasi.

## Storyboard

Detik masih perkiraan. Durasi final mengikuti rekaman narator.

| # | Detik | Visual | Teks di layar | Transisi ke scene berikutnya | Suara |
|---|---|---|---|---|---|
| 1 | 0-3 | Pabrik isometrik gelap, jam 02:00. Satu mesin mulai memerah. | Jam 2 pagi. Mesin mulai panas. | Kamera mendekat ke mesin | Dengung mesin pelan, musik tegang tipis |
| 2 | 3-7 | Garis suhu keluar dari mesin dan terus naik. Lampu berkedip, pabrik kosong. | Tidak ada yang tahu. | Garis mentok, layar gelap sesaat | Dengung makin tinggi, detak jam |
| 3 | 7-10 | Matahari terbit. Mesin mati, lini produksi diam. | Paginya, produksi berhenti. | Gerakan diputar mundur cepat | Mesin melambat lalu mati, musik berhenti |
| 4 | 10-12,5 | Waktu mundur ke 02:00. fluxBox muncul dan menyala di samping mesin. | Putar ulang. Kali ini ada Flux. | Titik data keluar dari sensor, kamera mengikutinya | Efek mundur, bunyi alat menyala, musik jadi optimis |
| 5a | 12,5-14,5 | Titik data masuk dari sensor ke fluxBox. | fluxBox membaca data mesin | Kamera terus mengikuti titik data | Bunyi "blip" data |
| 5b | 14,5-16,5 | Data naik lewat 4G. Sinyal putus, jalurnya pindah ke WiFi. | Dikirim lewat 4G, cadangannya WiFi | Titik data masuk ke cloud lalu turun ke layar | Bunyi sinyal putus, lalu tersambung |
| 5c | 16,5-18,5 | Data menjadi grafik di dashboard. Ada label "ilustrasi". | Terpantau di satu layar | Kamera mendekat ke garis suhu | Bunyi grafik muncul |
| 6 | 18,5-22,5 | Garis suhu menyentuh batas. HP bergetar, muncul notifikasi generik "Suhu mesin melewati batas". | Lewat batas? Alarm masuk ke HP. | Layar HP mengecil, kembali ke pabrik | Bunyi notifikasi dan getar |
| 7 | 22,5-26 | Teknisi datang. Garis suhu turun, mesin kembali normal. | Masalah ketahuan sebelum jadi kerusakan besar. | Garis suhu mendatar dan membentuk garis di bawah logo | Dengung kembali stabil, musik naik |
| 8 | 26-30 | Logo Flux, tagline "We Talk Internet of Things", tombol CTA, flux.id. | Konsultasi Sekarang | Selesai | Musik penutup |

## Naskah narator

Nada: tenang dan yakin, seperti bercerita. Scene 1-3 agak serius, mulai scene 4 lebih lega.

| File | Naskah | Target durasi |
|---|---|---|
| `vo-01` | Jam dua pagi. Satu mesin mulai panas. | sekitar 3 detik |
| `vo-02` | Suhunya terus naik, tapi tidak ada yang tahu. | sekitar 3 detik |
| `vo-03` | Paginya, produksi berhenti. | sekitar 2 detik |
| `vo-04` | Sekarang, putar ulang dengan Flux. | sekitar 2 detik |
| `vo-05` | fluxBox membaca data mesin, mengirimnya ke cloud, dan menampilkannya di satu layar. | sekitar 6 detik |
| `vo-06` | Begitu lewat batas, alarm masuk ke HP Anda. | sekitar 3 detik |
| `vo-07` | Masalah ketahuan, sebelum jadi kerusakan besar. | sekitar 3 detik |
| `vo-08` | Flux. Konsultasi sekarang. | sekitar 2,5 detik |

### Panduan rekaman

- Buat satu file per baris, dengan nama sesuai tabel. Format WAV, MP3, atau M4A.
- Rekam di ruangan sepi yang tidak bergema. Jarak mulut ke mikrofon sekitar satu jengkal.
- Beri hening sekitar setengah detik di awal dan akhir. Jangan tambahkan musik.
- Pakai jarak dan volume yang sama untuk semua file.
- Taruh hasilnya di `D:\Animasi AI\#1 animati untuk nocola\public\audio`. Durasi scene langsung menyesuaikan.

## Aturan isi

- Semua klaim mengacu ke https://nocola.co.id/product-flux.
- Tidak ada angka, testimoni, nama klien, atau sertifikasi karangan.
- Angka contoh di dashboard diberi label "ilustrasi".
- Maksimal 8 kata per teks di layar.
- Logo tidak digambar ulang, dan logo WhatsApp tidak dipakai.
- LoRaWAN, ERP/SCADA/MES, dan IP67 tidak masuk video; bisa ditulis di caption.

## Bahan yang masih ditunggu

- [ ] Logo Flux PNG transparan, disimpan sebagai `public/logo-flux.png`
- [ ] Foto fluxBox (opsional)
- [ ] Screenshot fluxDashboard tanpa data rahasia (opsional)
- [ ] 8 rekaman narator
- [ ] Musik dengan lisensi untuk pemakaian komersial, disimpan sebagai `public/audio/music.mp3`
- [ ] Kepastian lisensi Remotion dari Nocola (gratis hanya untuk organisasi sampai 3 orang)

## Perintah

Jalankan dari folder `D:\Animasi AI\#1 animati untuk nocola`:

- `npm run dev`: buka preview di browser
- `npm run render`: render video ke `out/flux-promo.mp4`

Teks, warna, durasi, dan volume diubah di `src/config.ts`.
