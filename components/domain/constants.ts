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

export const ANGGARAN_MAKS = 1_000_000_000;
export const PRESET = [
  5_000_000, 10_000_000, 15_000_000, 20_000_000, 30_000_000,
];

export const angka = new Intl.NumberFormat("id-ID");
export const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

export const juta = (nilai: number) => `${nilai / 1_000_000} juta`;
