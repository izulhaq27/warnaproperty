# Paket Tahap 8: Halaman Publik - Beranda

Salin folder `app/`, `routes/`, `resources/` ke root project (Replace jika diminta).
File yang tertimpa (disengaja): routes/web.php (route "/" kini menampilkan Beranda).

Lalu:
1. php artisan route:list --name=home   (dan --path=faq, --path=halaman)
2. npm run build
3. npm run dev + php artisan serve, buka http://127.0.0.1:8000

Yang tampil di Beranda (semua isi diambil dari admin):
- Hero (Pengaturan Situs > Beranda)         - Keunggulan (Konten Beranda > Keunggulan)
- Proyek Unggulan (Proyek yang dicentang "unggulan")
- Tentang Kami + Statistik + Visi/Misi       - Properti Kami (4 tipe rumah termurah yang tayang)
- KPR & Subsidi (Langkah KPR)                - Artikel Terbaru (3 artikel tayang)
- Ajakan Konsultasi + tombol WhatsApp        - Footer (Media Sosial, FAQ, Halaman Statis)

Catatan:
- Gambar kosong tampil sebagai placeholder gradasi sampai foto diunggah di admin.
- Ikon media sosial di footer baru tampil setelah link "#" contoh diganti alamat asli.
- Menu Tentang Kami / Properti / KPR / Artikel / Kontak sementara menuju bagian di Beranda (anchor).
  Saat halaman terpisahnya dibuat, cukup ubah nilai di resources/js/Components/Site/links.js.
- Halaman tambahan: /faq dan /halaman/{slug} (mis. /halaman/syarat-ketentuan, /halaman/kebijakan-privasi).
