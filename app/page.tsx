import Link from "next/link";
import { Suspense } from "react";
import { BOBOT, BOBOT_SEMENTARA, KRITERIA, type Kriteria, type Profil } from "@/lib/bobot";
import { ambilLaptop } from "@/data/data";
import { TANGGAL_KURS, KURS_INR_KE_IDR } from "@/lib/kurs";
import { hitungSaw } from "@/lib/saw";

const PROFIL: Record<Profil, { label: string; ket: string }> = {
  umum: { label: "Umum", ket: "Kuliah, kantor, internet" },
  desain: { label: "Desain", ket: "Grafis, foto, video" },
  gaming: { label: "Gaming", ket: "Gim dan beban grafis" },
};

const LABEL_KRITERIA: Record<Kriteria, string> = {
  harga: "Harga",
  ram: "RAM",
  penyimpanan: "Penyimpanan",
  prosesor: "Prosesor (skor 1-5)",
  gpu: "GPU (skor 1-5)",
  resolusi: "Resolusi (piksel)",
};

const ANGGARAN_MAKS = 1_000_000_000;
const PRESET = [5_000_000, 10_000_000, 15_000_000, 20_000_000, 30_000_000];

type Params = Promise<{ [key: string]: string | string[] | undefined }>;

const angka = new Intl.NumberFormat("id-ID");
const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});
const juta = (x: number) => `${x / 1_000_000} juta`;

function bacaProfil(nilai: unknown): Profil {
  return nilai === "desain" || nilai === "gaming" ? nilai : "umum";
}

export default function Home({ searchParams }: { searchParams: Params }) {
  return (
    <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:py-12">
      <header>
        <p className="text-xs font-semibold uppercase tracking-widest text-accent">
          Sistem Pendukung Keputusan
        </p>
        <h1 className="mt-1 text-3xl font-bold tracking-tight">Rekomendasi Laptop</h1>
        <p className="mt-2 max-w-2xl text-sm opacity-70">
          Masukkan anggaran dan pilih kebutuhan Anda. Sistem meranking laptop dengan metode
          Simple Additive Weighting (SAW).
        </p>
      </header>
      <Suspense fallback={<p className="mt-8 text-sm opacity-70">Memuat...</p>}>
        <Rekomendasi searchParams={searchParams} />
      </Suspense>
    </main>
  );
}

async function Rekomendasi({ searchParams }: { searchParams: Params }) {
  const params = await searchParams;
  const profil = bacaProfil(params.profil);
  const teksAnggaran = typeof params.anggaran === "string" ? params.anggaran : "";
  const anggaran = Number(teksAnggaran);
  const valid = Number.isFinite(anggaran) && anggaran > 0 && anggaran <= ANGGARAN_MAKS;

  return (
    <>
      {BOBOT_SEMENTARA && (
        <p className="mt-6 rounded-lg border border-amber-500/50 bg-amber-500/10 px-4 py-3 text-sm">
          Bobot kriteria masih sementara (sama rata), sehingga ketiga kebutuhan menghasilkan
          peringkat yang sama.
        </p>
      )}

      {/* key membuat isian form mengikuti URL */}
      <form
        key={`${profil}-${teksAnggaran}`}
        action="/"
        className="mt-6 rounded-xl border border-foreground/15 bg-foreground/[0.03] p-5"
      >
        <label htmlFor="anggaran" className="text-sm font-semibold">
          Anggaran maksimal
        </label>
        <div className="mt-2 flex max-w-sm items-center rounded-lg border border-foreground/30 bg-background focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/30">
          <span className="pl-3 text-sm opacity-70">Rp</span>
          <input
            id="anggaran"
            type="number"
            name="anggaran"
            min="1"
            max={ANGGARAN_MAKS}
            required
            inputMode="numeric"
            placeholder="10000000"
            defaultValue={teksAnggaran}
            className="w-full bg-transparent px-2 py-2.5 outline-none"
          />
        </div>
        <div className="mt-2 flex flex-wrap gap-2">
          {PRESET.map((p) => (
            <Link
              key={p}
              href={`/?anggaran=${p}&profil=${profil}`}
              className="rounded-full border border-foreground/20 px-3 py-1 text-xs hover:border-accent hover:text-accent"
            >
              {juta(p)}
            </Link>
          ))}
        </div>

        <fieldset className="mt-5">
          <legend className="text-sm font-semibold">Kebutuhan</legend>
          <div className="mt-2 grid gap-2 sm:grid-cols-3">
            {(Object.keys(PROFIL) as Profil[]).map((k) => (
              <label key={k} className="cursor-pointer">
                <input
                  type="radio"
                  name="profil"
                  value={k}
                  defaultChecked={k === profil}
                  className="peer sr-only"
                />
                <div className="rounded-lg border border-foreground/20 bg-background p-3 peer-checked:border-accent peer-checked:ring-2 peer-checked:ring-accent/30 peer-focus-visible:ring-2 peer-focus-visible:ring-accent">
                  <p className="text-sm font-semibold">{PROFIL[k].label}</p>
                  <p className="text-xs opacity-70">{PROFIL[k].ket}</p>
                </div>
              </label>
            ))}
          </div>
        </fieldset>

        <button
          type="submit"
          className="mt-5 rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-background hover:opacity-90"
        >
          Cari rekomendasi
        </button>
      </form>

      {teksAnggaran !== "" && !valid && (
        <p className="mt-6 text-sm">
          Anggaran harus berupa angka lebih dari 0 dan paling besar {rupiah.format(ANGGARAN_MAKS)}.
        </p>
      )}
      {valid && <TabelHasil anggaran={anggaran} profil={profil} />}
    </>
  );
}

function formatNilai(k: Kriteria, x: number) {
  if (k === "harga") return rupiah.format(x);
  if (k === "ram" || k === "penyimpanan") return `${angka.format(x)} GB`;
  return angka.format(x);
}

async function TabelHasil({ anggaran, profil }: { anggaran: number; profil: Profil }) {
  const semua = await ambilLaptop();
  const bobot = BOBOT[profil];
  const hasil = hitungSaw(semua, bobot, anggaran);

  if (hasil.length === 0) {
    const termurah = Math.min(...semua.map((l) => l.hargaRp));
    return (
      <p className="mt-8 text-sm">
        Tidak ada laptop dalam anggaran tersebut. Laptop termurah pada data berharga{" "}
        {rupiah.format(termurah)}.
      </p>
    );
  }

  const teratas = hasil.slice(0, 10);

  return (
    <section className="mt-10">
      <h2 className="text-lg font-semibold">
        Rekomendasi {PROFIL[profil].label} sampai {rupiah.format(anggaran)}
      </h2>
      <p className="mt-1 text-sm opacity-70">
        {teratas.length} teratas dari {hasil.length} laptop yang sesuai anggaran.
      </p>

      <details className="mt-3 rounded-lg border border-foreground/15 px-4 py-2 text-sm">
        <summary className="cursor-pointer font-medium">Bobot kriteria profil ini</summary>
        <ul className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-2">
          {KRITERIA.map((k) => (
            <li key={k} className="flex justify-between">
              <span>{LABEL_KRITERIA[k]}</span>
              <span className="tabular-nums">{bobot[k].toFixed(4)}</span>
            </li>
          ))}
        </ul>
      </details>

      <ol className="mt-4 flex flex-col gap-4">
        {teratas.map(({ laptop, nilai, normal, v }, i) => (
          <li key={laptop.id} className="rounded-xl border border-foreground/15 p-4">
            <div className="flex items-start gap-3">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-bold text-background">
                {i + 1}
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-semibold leading-snug">
                  {laptop.merek} {laptop.nama}
                </p>
                <p className="mt-0.5 text-lg font-bold text-accent">{rupiah.format(laptop.hargaRp)}</p>
              </div>
            </div>

            <div className="mt-3 flex items-center gap-3">
              <div
                className="h-2 flex-1 overflow-hidden rounded-full bg-foreground/10"
                role="img"
                aria-label={`Nilai V ${v.toFixed(4)}`}
              >
                <div className="h-full rounded-full bg-accent" style={{ width: `${Math.min(v, 1) * 100}%` }} />
              </div>
              <span className="text-xs font-medium tabular-nums">V = {v.toFixed(4)}</span>
            </div>

            <dl className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
              <Spek label="RAM" nilai={`${laptop.ramGb} GB`} />
              <Spek label="Penyimpanan" nilai={`${laptop.penyimpananGb} GB`} />
              <Spek label="Prosesor" nilai={laptop.prosesor ?? "-"} />
              <Spek label="GPU" nilai={laptop.gpu ?? "-"} />
              <Spek label="Resolusi" nilai={`${angka.format(laptop.resolusiPiksel)} piksel`} />
            </dl>

            <details className="mt-3 border-t border-foreground/10 pt-2">
              <summary className="cursor-pointer text-xs font-medium text-accent">
                Lihat perhitungan SAW
              </summary>
              <div className="mt-2 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-foreground/20">
                      {["Kriteria", "Nilai (x)", "Normalisasi (r)", "Bobot (w)", "w × r"].map((j) => (
                        <th key={j} className="px-2 py-1 font-semibold">
                          {j}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="tabular-nums">
                    {KRITERIA.map((k) => (
                      <tr key={k} className="border-b border-foreground/10">
                        <td className="px-2 py-1">{LABEL_KRITERIA[k]}</td>
                        <td className="px-2 py-1">{formatNilai(k, nilai[k])}</td>
                        <td className="px-2 py-1">{normal[k].toFixed(4)}</td>
                        <td className="px-2 py-1">{bobot[k].toFixed(4)}</td>
                        <td className="px-2 py-1">{(bobot[k] * normal[k]).toFixed(4)}</td>
                      </tr>
                    ))}
                    <tr className="font-semibold">
                      <td className="px-2 py-1" colSpan={4}>
                        V = jumlah (w × r)
                      </td>
                      <td className="px-2 py-1">{v.toFixed(4)}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </details>
          </li>
        ))}
      </ol>

      <p className="mt-4 text-xs opacity-70">
        Harga dikonversi dari rupee India dengan kurs 1 INR = Rp {KURS_INR_KE_IDR} ({TANGGAL_KURS}),
        dibulatkan ke Rp 1.000.
      </p>
    </section>
  );
}

function Spek({ label, nilai }: { label: string; nilai: string }) {
  return (
    <div className="flex gap-2">
      <dt className="w-24 shrink-0 opacity-70">{label}</dt>
      <dd className="min-w-0">{nilai}</dd>
    </div>
  );
}