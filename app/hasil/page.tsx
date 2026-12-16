import { Suspense } from "react";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { ambilLaptop } from "@/lib/data";
import { HasilBento } from "./components/hasil-bento";
import { Kerangka } from "./components/kerangka";
import { bacaAnggaran, bacaProfil } from "./params";

export const metadata: Metadata = { title: "Rekomendasi laptop" };

type Params = Promise<{ [key: string]: string | string[] | undefined }>;

export default function Hasil({ searchParams }: { searchParams: Params }) {
  return (
    <main className="min-h-screen flex-1 bg-bento text-ink">
      <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6">
        <Suspense fallback={<Kerangka />}>
          <Isi searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

async function Isi({ searchParams }: { searchParams: Params }) {
  const params = await searchParams;

  // Tanpa pilihan sama sekali di URL, halaman ini tidak punya konteks: balik ke pertanyaan.
  // Kalau hanya salah satu yang ada, yang lain memakai nilai bawaan.
  if (params.anggaran === undefined && params.profil === undefined) {
    redirect("/");
  }

  const semua = await ambilLaptop();

  // Kirim hanya field yang dipakai UI supaya muatan ke klien tetap kecil.
  const laptop = semua.map((l) => ({
    id: l.id,
    nama: l.nama,
    merek: l.merek,
    hargaRp: l.hargaRp,
    ramGb: l.ramGb,
    penyimpananGb: l.penyimpananGb,
    resolusiPiksel: l.resolusiPiksel,
    prosesor: l.prosesor,
    gpu: l.gpu,
  }));

  return (
    <HasilBento
      laptop={laptop}
      anggaranAwal={bacaAnggaran(params.anggaran)}
      profilAwal={bacaProfil(params.profil)}
    />
  );
}
