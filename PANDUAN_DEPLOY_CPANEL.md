# Panduan Deploy Warna Property ke cPanel melalui GitHub

Dokumen ini menjelaskan deployment Laravel 10 + React/Inertia ke hosting cPanel dengan GitHub sebagai sumber kode.

## 1. Persyaratan hosting

Pastikan hosting menyediakan:

- PHP **8.1 atau lebih baru** dengan ekstensinya: `mbstring`, `bcmath`, `openssl`, `pdo_mysql`, `fileinfo`, `gd`, `curl`.
- MySQL atau MariaDB.
- SSH/Terminal cPanel.
- Git.
- Node.js 18 atau lebih baru jika build frontend dijalankan di server.
- Composer tersedia sebagai `composer` atau `composer.phar`.

Untuk upload gambar, atur minimum:

- `upload_max_filesize = 10M`
- `post_max_size = 12M`
- `memory_limit = 256M`
- `max_execution_time = 300`

Aturan tersebut diubah melalui cPanel **MultiPHP INI Editor** atau `php.ini`.

## 2. Persiapkan repository GitHub

Jangan commit file rahasia atau hasil build lokal:

- `.env`
- `vendor/`
- `node_modules/`
- `storage/*.key`
- `public/hot`
- `public/storage`
- `public/build/`

Proyek sudah mengabaikan file tersebut melalui `.gitignore`.

Push branch yang akan dipakai sebagai production, misalnya `main`.

## 3. Buat database produksi

Di cPanel:

1. Buka **MySQL Databases**.
2. Buat database, misalnya `namaakun_warnaproperty`.
3. Buat database user dengan password kuat.
4. Tambahkan user tersebut ke database.
5. Berikan hak `ALL PRIVILEGES`.
6. Catat hostname database. Biasanya `localhost`, tetapi bisa berbeda sesuai hosting.

## 4. Kloning repository dari GitHub

### Cara A: cPanel Git Version Control

1. Buka cPanel, lalu **Git Version Control**.
2. Klik **Create**.
3. Masukkan repository URL GitHub dengan format HTTPS atau SSH.
4. Isi **Repository Path** di luar `public_html`, misalnya:
   ` /home/namaakun/apps/warnaproperty`
5. Pilih branch `main`.
6. Klik **Create**.

Repository wajib berada di luar `public_html` agar `.env`, log, dan framework tidak dapat diakses browser.

Untuk update berikutnya, buka repository tersebut lalu klik **Pull** atau gunakan tombol deploy cPanel. cPanel tidak otomatis menghapus symlink storage atau media.

### Cara B: SSH

```bash
cd ~/apps
git clone https://github.com/USERNAME/REPOSITORY.git warnaproperty
cd warnaproperty
```

Jika SSH GitHub memakai kunci pribadi:

```bash
git clone git@github.com:USERNAME/REPOSITORY.git warnaproperty
```

## 5. Atur document root domain

Pilihan paling aman untuk domain utama:

1. Buka cPanel **Domains**.
2. Pilih domain.
3. Ubah **Document Root** menjadi:
   `/home/namaakun/apps/warnaproperty/public`

Jika cPanel tidak mengizinkan document root di luar `public_html`, buat symlink dari public_html ke folder public:

```bash
mv ~/public_html ~/public_html_backup
ln -s ~/apps/warnaproperty/public ~/public_html
```

Lakukan hanya jika domain utama belum digunakan dan tidak ada data lama. Cadangkan dahulu semua file dan database lama.

Untuk subdomain/addon domain, document root dapat langsung diarahkan ke folder `public/` proyek.

Jangan jadikan root repository sebagai document root. Folder yang benar selalu `public/`.

## 6. Buat file `.env`

Masuk ke terminal/cPanel lalu:

```bash
cd ~/apps/warnaproperty
cp .env.example .env
php artisan key:generate
```

Edit `.env` dengan Editor cPanel atau Nano:

```dotenv
APP_NAME="Warna Property"
APP_ENV=production
APP_KEY=
APP_DEBUG=false
APP_URL=https://domainanda.com

DB_CONNECTION=mysql
DB_HOST=localhost
DB_PORT=3306
DB_DATABASE=namaakun_warnaproperty
DB_USERNAME=namaakun_warnaproperty
DB_PASSWORD="password_database"

FILESYSTEM_DISK=public
CACHE_DRIVER=file
SESSION_DRIVER=file
QUEUE_CONNECTION=sync
LOG_CHANNEL=daily
LOG_LEVEL=error
```

Gunakan domain/SSL yang final pada `APP_URL`, misalnya `https://warnaproperty.com`, tanpa `/public` dan tanpa `/` di akhir.

Pastikan HTTPS aktif di cPanel **SSL/TLS Status**.

## 7. Install dependency dan build frontend

Di terminal cPanel:

```bash
cd ~/apps/warnaproperty
composer install --no-dev --optimize-autoloader
npm ci
npm run build
```

Jika `npm ci` gagal karena Node.js belum dipilih:

1. Buka cPanel **Setup Node.js App**.
2. Pilih Node.js `18` atau lebih baru.
3. Aktifkan virtual environment.
4. Jalankan kembali `npm ci && npm run build`.

Jika hosting tidak menyediakan Node.js dan terminal tidak memiliki npm:

1. Jalankan `npm ci && npm run build` di komputer lokal.
2. Hapus `public/build/` dan `public/hot/` dari `.gitignore` hanya jika asset memang ingin disimpan di Git.
3. Commit folder `public/build/`.
4. Pul ulang repository dari cPanel.

Cara memakai Git untuk asset build tidak mengubah kode upload/media.

## 8. Migrasi database dan seed awal

Untuk deployment awal:

```bash
php artisan migrate --force
php artisan db:seed --force
```

Hanya gunakan `db:seed` saat database pertama kali dibuat atau saat sengaja ingin mereset data default. Setelah deployment berikutnya cukup:

```bash
php artisan migrate --force
```

Jika seeder membuat akun admin, catat dan segera ganti password melalui halaman admin setelah login pertama.

## 9. Aktifkan storage media agar upload langsung tampil

Perintah wajib:

```bash
php artisan storage:link
```

Perintah tersebut membuat:

```text
public/storage -> storage/app/public
```

Semua upload admin melalui `Media::store(..., 'public')` disimpan di `storage/app/public` dan URL-nya akan menjadi:

```text
https://domainanda.com/storage/NAMA-FOLDER/NAMA-FILE.ext
```

Verifikasi symlink dan folder:

```bash
ls -la public/storage
ls -la storage/app/public
```

Jika `public/storage` sudah menjadi folder biasa yang salah, hapus folder tersebut secara spesifik melalui terminal, lalu buat ulang:

```bash
rm -rf ~/apps/warnaproperty/public/storage
php artisan storage:link
```

Jangan hapus `storage/app/public` karena semua media upload berada di sana.

Atur izin folder:

```bash
chmod -R 775 storage bootstrap/cache
```

Jika owner PHP tidak cocok, ikuti anjuran hosting; izin `755` untuk folder dan `644` untuk file juga dapat digunakan bila hosting tidak mengizinkan `775`.

## 10. Bersihkan dan cache konfigurasi

```bash
php artisan optimize:clear
php artisan config:cache
php artisan route:cache
php artisan view:cache
php artisan optimize
```

Jangan jalankan `php artisan optimize:clear` setelah mengubah `.env` jika cache tidak mau diperbarui. Setelah edit `.env`, ulangi semua perintah cache.

## 11. Tes media upload

1. Login ke `/login`.
2. Buka halaman admin.
3. Upload gambar di Pengaturan Situs, Proyek, Tipe Rumah, atau Artikel.
4. Simpan.
5. Buka URL halaman publik.
6. Klik kanan gambar dan buka URL-nya.

URL harus mengandung `/storage/`, misalnya:

```text
https://domainanda.com/storage/projects/nama-gambar.jpg
```

Jika gambar gagal tampil:

1. Pastikan `public/storage` benar-benar symlink.
2. Pastikan APP_URL memakai domain HTTPS, bukan `localhost`.
3. Pastikan folder `storage/app/public` dapat ditulis user PHP.
4. Jalankan `php artisan storage:link --force`.
5. Jalankan `php artisan optimize:clear`.
6. Kosongkan cache browser sekali.

## 12. Script deploy manual

Script `deploy/cpanel-deploy.sh` tersedia di repository.

Pertama beri izin eksekusi:

```bash
chmod +x deploy/cpanel-deploy.sh
```

Deploy branch default `main`:

```bash
DEPLOY_BRANCH=main ./deploy/cpanel-deploy.sh
```

Deploy branch lain:

```bash
DEPLOY_BRANCH=production ./deploy/cpanel-deploy.sh
```

Script melakukan:

- `git pull`
- `composer install --no-dev`
- `npm ci`
- `npm run build`
- persiapan folder storage
- `php artisan storage:link`
- migrasi database
- cache Laravel

Script tidak menjalankan seeder agar data produksi tidak ditimpa atau diduplikasi.

## 13. Deploy otomatis dari GitHub ke cPanel

### Opsi paling sederhana: cPanel Pull

1. Push perubahan ke branch `main`.
2. Buka cPanel **Git Version Control**.
3. Buka repository proyek.
4. Klik **Pull**.
5. Jalankan terminal:

```bash
cd ~/apps/warnaproperty
DEPLOY_BRANCH=main ./deploy/cpanel-deploy.sh
```

Namun script akan melakukan `git pull` lagi. Ini normal jika branch sudah sama.

### Opsi GitHub webhook

Jika cPanel menyediakan deploy webhook:

1. Buka repository GitHub.
2. Masuk **Settings > Webhooks > Add webhook**.
3. Masukkan URL webhook cPanel deployment.
4. Pilih **application/json**.
5. Pilih trigger push.
6. Pastikan webhook mendapatkan HTTP `2xx`.

Setelah webhook berhasil pull, tambahkan post-deployment command cPanel atau jalankan script deploy secara manual pada terminal.

## 14. Checklist setelah deploy

- Buka halaman utama.
- Buka `/properti`.
- Buka `/tentang-kami`.
- Buka `/faq`.
- Buka `/login`.
- Login sebagai admin.
- Upload satu gambar.
- Periksa URL gambar mengandung `/storage/`.
- Pastikan gambar langsung tampil setelah save.
- Periksa menu, map, dan Google Maps.
- Periksa HTTPS dan redirect.
- Periksa log:

```bash
tail -n 100 storage/logs/laravel.log
```

## 15. Masalah umum

### 404 untuk semua halaman selain `/`

- Pastikan document root mengarah ke `public/`.
- Pastikan `public/.htaccess` ada.
- Pastikan Apache `mod_rewrite` aktif.

### CSS atau JavaScript tidak muncul

- Jalankan `npm run build`.
- Pastikan `public/hot` tidak ada saat production.
- Jalankan `php artisan optimize:clear`.
- Refresh browser dengan `Ctrl+F5`.

### Gambar tidak muncul

- Jalankan `php artisan storage:link --force`.
- Pastikan `FILESYSTEM_DISK=public`.
- Pastikan symlink `public/storage` mengarah ke `storage/app/public`.
- Pastikan permission folder storage dapat ditulis PHP.
- Pastikan `APP_URL=https://domainanda.com`.

### Error 500

```bash
tail -n 100 storage/logs/laravel.log
```

Periksa `.env`, `APP_KEY`, database, dan versi PHP.

### PHP berbeda saat terminal

Gunakan PHP versi hosting yang sesuai. Contoh pada CloudLinux/cPanel:

```bash
/usr/local/bin/php artisan migrate --force
```

atau pilih versi PHP cPanel melalui **Terminal**/Select PHP Version, lalu jalankan `php`.
