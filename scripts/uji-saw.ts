// Uji perhitungan SAW: bandingkan hasil hitungSaw dengan hitungan manual
// pada 5 laptop contoh. Jalankan: pnpm uji
import assert from "node:assert/strict";
import { bisaDiperingkat, hitungSaw, type Laptop } from "@/lib/saw";
import type { Bobot } from "@/lib/bobot";

const bobot: Bobot = {
  harga: 0.4,
  ram: 0.2,
  penyimpanan: 0.1,
  prosesor: 0.1,
  gpu: 0.1,
  resolusi: 0.1,
};

// prosesor/gpu dipilih agar skornya jelas: i3 = 2, i5 = 3, i7 = 4; GPU terintegrasi = 1
const mk = (
  id: number,
  hargaRp: number,
  ramGb: number,
  penyimpananGb: number,
  prosesor: string,
  gpu: string,
  resolusiPiksel: number,
): Laptop => ({
  id,
  nama: `L${id}`,
  hargaRp,
  ramGb,
  penyimpananGb,
  prosesor,
  gpu,
  resolusiPiksel,
});

const data = [
  mk(
    1,
    5_000_000,
    4,
    256,
    "Intel Core i3 1115G4",
    "Intel UHD Graphics",
    1_049_088,
  ),
  mk(
    2,
    8_000_000,
    8,
    512,
    "Intel Core i5 1135G7",
    "Intel UHD Graphics",
    2_073_600,
  ),
  mk(
    3,
    10_000_000,
    16,
    512,
    "Intel Core i7 1165G7",
    "Intel UHD Graphics",
    2_073_600,
  ),
  mk(
    4,
    12_000_000,
    16,
    1024,
    "Intel Core i7 1165G7",
    "Intel UHD Graphics",
    2_073_600,
  ),
  mk(
    5,
    20_000_000,
    32,
    1024,
    "Intel Core i7 1165G7",
    "Intel UHD Graphics",
    2_073_600,
  ),
];

// Anggaran 12 juta: laptop 5 tersaring. Acuan: harga min 5 juta; RAM max 16; simpan max 1024;
// prosesor max 4; gpu max 1; resolusi max 2.073.600.
const hasil = hitungSaw(data, bobot, 12_000_000);
assert.equal(hasil.length, 4);

const manual = (
  h: number,
  ram: number,
  sim: number,
  cpu: number,
  res: number,
) =>
  0.4 * (5_000_000 / h) +
  0.2 * (ram / 16) +
  0.1 * (sim / 1024) +
  0.1 * (cpu / 4) +
  0.1 * 1 +
  0.1 * (res / 2_073_600);

const harap: Record<number, number> = {
  1: manual(5_000_000, 4, 256, 2, 1_049_088),
  2: manual(8_000_000, 8, 512, 3, 2_073_600),
  3: manual(10_000_000, 16, 512, 4, 2_073_600),
  4: manual(12_000_000, 16, 1024, 4, 2_073_600),
};

for (const { laptop, v } of hasil) {
  assert.ok(
    Math.abs(v - harap[laptop.id]) < 1e-9,
    `V laptop ${laptop.id}: ${v} != ${harap[laptop.id]}`,
  );
  console.log(
    `L${laptop.id}  V program = ${v.toFixed(6)}  V manual = ${harap[laptop.id].toFixed(6)}`,
  );
}
const urut = [...hasil].sort((a, b) => b.v - a.v).map((h) => h.laptop.id);
assert.deepEqual(
  hasil.map((h) => h.laptop.id),
  urut,
);
assert.deepEqual(hitungSaw(data, bobot, 1_000_000), []);
// bisaDiperingkat harus konsisten dengan penyaringan di hitungSaw
assert.ok(data.every(bisaDiperingkat));
assert.equal(
  bisaDiperingkat(
    mk(
      9,
      5_000_000,
      8,
      256,
      "Prosesor Tak Dikenal",
      "Intel UHD Graphics",
      2_073_600,
    ),
  ),
  false,
);
console.log(
  "Semua uji lolos. Urutan:",
  hasil.map((h) => h.laptop.id).join(" > "),
);
