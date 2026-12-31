export const KRITERIA = [
  "harga",
  "ram",
  "penyimpanan",
  "prosesor",
  "gpu",
  "resolusi",
] as const;
export type Kriteria = (typeof KRITERIA)[number];
export type Bobot = Record<Kriteria, number>;
export type Profil = "umum" | "desain" | "gaming";

// Ubah ke false setelah bobot di bawah diganti dengan hasil penilaian pakar.
// Selama true, halaman menampilkan peringatan bahwa bobot masih sementara.
export const BOBOT_SEMENTARA = true;

// BOBOT SEMENTARA, hanya untuk menguji aplikasi.
// Urutan di bawah tebakan penulis, bukan hasil penelitian.
// Ganti ketiga urutan dengan peringkat dari pakar.
const ROC = [0.4083, 0.2417, 0.1583, 0.1028, 0.0611, 0.0278];

// Urutan dari kriteria terpenting ke paling tidak penting.
const dari = (urutan: Kriteria[]): Bobot =>
  Object.fromEntries(urutan.map((k, i) => [k, ROC[i]])) as Bobot;

export const BOBOT: Record<Profil, Bobot> = {
  umum: dari(["harga", "ram", "prosesor", "penyimpanan", "gpu", "resolusi"]),
  desain: dari(["prosesor", "ram", "gpu", "resolusi", "penyimpanan", "harga"]),
  gaming: dari(["gpu", "prosesor", "ram", "harga", "penyimpanan", "resolusi"]),
};
