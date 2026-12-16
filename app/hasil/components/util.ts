import { KRITERIA, type Bobot, type Kriteria } from "@/lib/bobot";
import type { Hasil, Laptop, Nilai } from "@/lib/saw";
import { NAMA_KRITERIA } from "@/lib/constants";

/** Laptop yang dikirim server ke komponen klien (semua field serializable). */
export type LaptopTampil = Laptop & { merek: string | null };

export const namaLaptop = (laptop: LaptopTampil) =>
  [laptop.merek, laptop.nama].filter(Boolean).join(" ");

/** Kriteria yang paling banyak menyumbang nilai V (w × r), urut dari terbesar. */
export function kontributorTeratas(
  normal: Nilai,
  bobot: Bobot,
  jumlah = 2,
): Kriteria[] {
  return [...KRITERIA]
    .sort((a, b) => bobot[b] * normal[b] - bobot[a] * normal[a])
    .slice(0, jumlah);
}

/** "Harga dan RAM" / "Harga, RAM, dan GPU". */
export function gabungNama(daftar: Kriteria[]): string {
  const nama = daftar.map((k) => NAMA_KRITERIA[k]);
  if (nama.length <= 1) return nama.join("");
  if (nama.length === 2) return `${nama[0]} dan ${nama[1]}`;
  return `${nama.slice(0, -1).join(", ")}, dan ${nama[nama.length - 1]}`;
}

/** Satu baris hasil SAW untuk laptop yang tampil di UI. */
export type ItemHasil = Hasil<LaptopTampil>;
