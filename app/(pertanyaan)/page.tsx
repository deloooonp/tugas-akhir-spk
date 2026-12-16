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
    <main className="min-h-screen flex-1 bg-bento text-ink">
      <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6">
        <FormPertanyaan harga={harga} />
      </div>
    </main>
  );
}
