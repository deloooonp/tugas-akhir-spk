import type { Kriteria, Profil } from "@/lib/bobot";

export const PROFIL: Record<Profil, { label: string; ket: string }> = {
  umum: { label: "Umum", ket: "Kuliah, kantor, internet" },
  desain: { label: "Desain", ket: "Grafis, foto, video" },
  gaming: { label: "Gaming", ket: "Gim dan beban grafis" },
};

export const LABEL_KRITERIA: Record<Kriteria, string> = {
  harga: "Harga",
  ram: "RAM",
  penyimpanan: "Penyimpanan",
  prosesor: "Prosesor (skor 1-5)",
  gpu: "GPU (skor 1-5)",
  resolusi: "Resolusi (piksel)",
};

// Nama pendek untuk legenda dan panel detail.
export const NAMA_KRITERIA: Record<Kriteria, string> = {
  harga: "Harga",
  ram: "RAM",
  penyimpanan: "Penyimpanan",
  prosesor: "Prosesor",
  gpu: "Kartu grafis",
  resolusi: "Resolusi layar",
};

// Warna tiap kriteria, dipakai sama di semua bar supaya mudah dibaca.
export const WARNA_KRITERIA: Record<Kriteria, string> = {
  harga: "#111111",
  ram: "#B8F36B",
  penyimpanan: "#7FB2FF",
  prosesor: "#FFB26B",
  gpu: "#D9A6FF",
  resolusi: "#C9C9CE",
};

// Rentang slider anggaran. Batas atas 60 juta mencakup 879 dari 893 laptop;
// median harga data sekitar 12 juta, jadi rentang lebih lebar membuat anggaran
// yang umum sulit digeser.
export const SLIDER = {
  min: 2_000_000,
  max: 60_000_000,
  step: 1_000_000,
  awal: 12_000_000,
};

export const angka = new Intl.NumberFormat("id-ID");
export const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

/** Angka desimal dengan koma, mis. 0,8421. */
export const desimal = (nilai: number, digit = 4) =>
  nilai.toLocaleString("id-ID", {
    minimumFractionDigits: digit,
    maximumFractionDigits: digit,
  });

/** Rupiah dalam juta, mis. "Rp 12 jt" atau "Rp 11,5 jt". */
export const rupiahJuta = (nilai: number) =>
  `Rp ${(nilai / 1_000_000).toLocaleString("id-ID", { maximumFractionDigits: 2 })} jt`;

/** 512 menjadi "512 GB", 1024 menjadi "1 TB". */
export const formatGb = (gb: number) =>
  gb >= 1024 && gb % 1024 === 0 ? `${gb / 1024} TB` : `${angka.format(gb)} GB`;

/** Nilai V (0 sampai 1) sebagai skor bulat 0 sampai 100 untuk tampilan ringkas. */
export const skor100 = (v: number) => Math.round(v * 100);
