import { Suspense } from "react";
import type { Profil } from "@/lib/bobot";
import { ambilLaptop } from "@/lib/data";
import { Bento } from "@/components/domain/bento";
import { SLIDER } from "@/components/domain/constants";

type Params = Promise<{ [key: string]: string | string[] | undefined }>;

function bacaProfil(nilai: unknown): Profil {
  return nilai === "desain" || nilai === "gaming" ? nilai : "umum";
}

// Anggaran dari URL dipaksa masuk rentang slider dan kelipatan langkahnya.
function bacaAnggaran(nilai: unknown): number {
  const angka = typeof nilai === "string" ? Number(nilai) : NaN;
  if (!Number.isFinite(angka)) return SLIDER.awal;
  const bulat = Math.round(angka / SLIDER.step) * SLIDER.step;
  return Math.min(SLIDER.max, Math.max(SLIDER.min, bulat));
}

export default function Home({ searchParams }: { searchParams: Params }) {
  return (
    <main className="min-h-screen flex-1 bg-bento text-ink">
      <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 sm:py-10">
        <header className="mb-5">
          <h1 className="text-2xl font-medium tracking-tight">
            Rekomendasi laptop
          </h1>
          <p className="mt-1 text-sm text-sub">
            Geser anggaran dan pilih kebutuhan, peringkat berubah langsung.
          </p>
        </header>
        <Suspense fallback={<Kerangka />}>
          <Isi searchParams={searchParams} />
        </Suspense>
      </div>
    </main>
  );
}

async function Isi({ searchParams }: { searchParams: Params }) {
  const params = await searchParams;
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
    <Bento
      laptop={laptop}
      anggaranAwal={bacaAnggaran(params.anggaran)}
      profilAwal={bacaProfil(params.profil)}
    />
  );
}

function Kerangka() {
  const tile = "animate-pulse rounded-[20px] bg-white";
  return (
    <div
      aria-busy="true"
      aria-label="Memuat rekomendasi"
      className="grid grid-cols-1 gap-2.5 md:grid-cols-4"
    >
      <div className={`${tile} h-36 md:col-span-2`} />
      <div className={`${tile} h-36 md:col-span-2`} />
      <div className={`${tile} h-72 md:col-span-2 md:row-span-2`} />
      <div className={`${tile} h-32 md:col-span-2`} />
      <div className={`${tile} h-32 md:col-span-2`} />
    </div>
  );
}
