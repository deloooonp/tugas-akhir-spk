import { Suspense } from "react";
import { BOBOT_SEMENTARA, type Profil } from "@/lib/bobot";
import { RecommendationForm } from "@/components/domain/recommendation-form";
import { ANGGARAN_MAKS, PROFIL, rupiah } from "@/components/domain/constants";
import { RecommendationResults } from "@/components/domain/recommendation-results";

type Params = Promise<{ [key: string]: string | string[] | undefined }>;

function bacaProfil(nilai: unknown): Profil {
  return nilai === "desain" || nilai === "gaming" ? nilai : "umum";
}

export default function Home({ searchParams }: { searchParams: Params }) {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <header className="max-w-3xl">
        <h1 className="text-4xl font-bold tracking-[-0.04em] sm:text-5xl">
          Temukan laptop yang tepat.
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-7 text-muted">
          Masukkan anggaran dan pilih kebutuhan Anda. Sistem meranking laptop
          dengan metode Simple Additive Weighting (SAW).
        </p>
      </header>
      <Suspense fallback={<p className="mt-8 text-sm text-muted">Memuat...</p>}>
        <Recommendation searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Recommendation({ searchParams }: { searchParams: Params }) {
  const params = await searchParams;
  const profil = bacaProfil(params.profil);
  const teksAnggaran =
    typeof params.anggaran === "string" ? params.anggaran : "";
  const anggaran = Number(teksAnggaran);
  const valid =
    Number.isFinite(anggaran) && anggaran > 0 && anggaran <= ANGGARAN_MAKS;

  return (
    <>
      {BOBOT_SEMENTARA && (
        <p className="mt-6 rounded-lg border border-amber-500/50 bg-amber-500/10 px-4 py-3 text-sm text-amber-950 dark:text-amber-100">
          Bobot kriteria masih sementara (sama rata), sehingga ketiga kebutuhan
          menghasilkan peringkat yang sama.
        </p>
      )}

      <RecommendationForm profil={profil} teksAnggaran={teksAnggaran} />

      {teksAnggaran !== "" && !valid && (
        <p
          role="alert"
          className="mt-6 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm"
        >
          Anggaran harus berupa angka lebih dari 0 dan paling besar{" "}
          {rupiah.format(ANGGARAN_MAKS)}.
        </p>
      )}
      {valid && <RecommendationResults anggaran={anggaran} profil={profil} />}
    </>
  );
}

export { PROFIL };
