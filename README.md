# Sistem Pendukung Keputusan Pemilihan Laptop (SAW)

Aplikasi web untuk skripsi "Sistem Pendukung Keputusan Pemilihan Laptop Berdasarkan Kebutuhan dan Anggaran Pengguna Menggunakan Metode SAW Berbasis Web".

Pengguna memasukkan anggaran (rupiah) dan memilih profil kebutuhan (umum, desain, gaming). Sistem menyaring laptop sesuai anggaran, lalu meranking dengan Simple Additive Weighting (SAW). Setiap hasil dapat dibuka untuk melihat nilai, normalisasi, bobot, dan nilai V.

## Teknologi

Next.js, React, TypeScript, Tailwind CSS, Drizzle ORM, Neon PostgreSQL, pnpm.

## Menjalankan

```bash
pnpm install
echo "DATABASE_URL=..." > .env.local   # isi dengan connection string Neon
pnpm db:push                 # buat tabel
pnpm db:seed                 # isi 893 data laptop dari data/laptop_bersih.csv
pnpm dev
```

## Struktur penting

- `lib/skor.ts`: aturan skor prosesor dan GPU (1-5)
- `lib/bobot.ts`: bobot kriteria per profil (saat ini sementara, belum dari pakar)
- `lib/saw.ts`: penyaringan anggaran, normalisasi, dan perhitungan nilai V
- `lib/kurs.ts`: kurs INR ke rupiah (harga data asli dalam rupee India)
- `scripts/uji-saw.ts`: uji perhitungan SAW terhadap hitungan manual (`pnpm uji`)

## Keterbatasan

- Harga dikonversi dengan satu kurs tetap, bukan harga pasar Indonesia.
- Generasi prosesor tidak dibedakan pada skor.
- Laptop dengan prosesor atau GPU yang tidak dikenali aturan skor tidak ikut dihitung.
