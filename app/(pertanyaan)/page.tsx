import type { Metadata } from "next";
import { ambilLaptop } from "@/lib/data";
import { bisaDiperingkat } from "@/lib/saw";
import { FormPertanyaan } from "./components/form-pertanyaan";

export const metadata: Metadata = { title: "Cari laptop" };

export default async function Pertanyaan() {
  const semua = await ambilLaptop();

  // Klien hanya butuh harga laptop yang ikut peringkat, untuk penghitung di bawah slider.
  const harga = semua.filter(bisaDiperingkat).map((l) => l.hargaRp);

  return (
    <main className="min-h-dvh flex-1 bg-peach">
      <FormPertanyaan harga={harga} />
    </main>
  );
}
