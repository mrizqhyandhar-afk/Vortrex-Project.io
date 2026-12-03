# VOLTREX — Sistem Pakar Overheating Laptop (versi statis)

Website murni HTML + CSS + JavaScript, tanpa PHP dan tanpa database.
Riwayat diagnosis disimpan di `localStorage` browser masing-masing pengunjung.

## Struktur
```
index.html
style.css
script.js
assets/
```

## Jalankan lokal
Cukup buka `index.html` di browser (klik dua kali), atau pakai server lokal:
`python -m http.server 8000` lalu buka http://localhost:8000

## Online-kan lewat GitHub + Cloudflare Pages
1. Buat repository baru di GitHub, lalu upload seluruh isi folder ini
   (`index.html` harus berada di root repository, bukan di dalam subfolder).
2. Buka https://dash.cloudflare.com → **Workers & Pages** → **Create** → tab **Pages** → **Connect to Git**.
3. Pilih repository tadi, lalu isi:
   - Framework preset: **None**
   - Build command: *(kosongkan)*
   - Build output directory: `/` (atau kosongkan)
4. Klik **Save and Deploy**. Situs akan aktif di `https://nama-proyek.pages.dev`.
5. Setiap kali kamu `git push`, Cloudflare otomatis memperbarui situs.

## Catatan
- Riwayat hanya ada di browser & perangkat yang dipakai; tidak sinkron antar perangkat,
  dan hilang jika pengguna membersihkan data situs.
- Login (admin / admin123) hanya pembatas tampilan di sisi klien, bukan keamanan sungguhan, karena semua kode JS terlihat oleh pengunjung.
  Jika perlu membatasi akses, aktifkan **Cloudflare Access** (Zero Trust) pada situs ini.
