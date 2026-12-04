import { Suspense } from "react";
import { BOBOT, KRITERIA, type Kriteria, type Profil } from "@/lib/bobot";
import { ambilLaptop } from "@/lib/data";
import { TANGGAL_KURS, KURS_INR_KE_IDR } from "@/lib/kurs";
import { hitungSaw } from "@/lib/saw";

const LABEL_PROFIL: Record<Profil, string> = {
  umum: "Penggunaan umum atau kuliah",
  desain: "Desain dan penyuntingan",
  gaming: "Gaming",
};

type Params = Promise<{ [key: string]: string | string[] | undefined }>;

const angka = new Intl.NumberFormat("id-ID");
const ANGGARAN_MAKS = 1_000_000_000;

const LABEL_KRITERIA: Record<Kriteria, string> = {
  harga: "Harga",
  ram: "RAM",
  penyimpanan: "Penyimpanan",
  prosesor: "Prosesor (skor 1-5)",
  gpu: "GPU (skor 1-5)",
  resolusi: "Resolusi (piksel)",
};

const rupiah = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

function bacaProfil(nilai: unknown): Profil {
  return nilai === "desain" || nilai === "gaming" ? nilai : "umum";
}

export default function Home({ searchParams }: { searchParams: Params }) {
  return (
    <main className="mx-auto w-full max-w-5xl px-4 py-10">
      <h1 className="text-2xl font-semibold">Rekomendasi Laptop</h1>
      <p className="mt-1 text-sm opacity-70">
        Sistem pendukung keputusan dengan metode Simple Additive Weighting (SAW)
      </p>
      <Suspense fallback={<p className="mt-6">Memuat...</p>}>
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
      {/* key membuat isian form mengikuti URL */}
      <form
        key={`${profil}-${teksAnggaran}`}
        action="/"
        className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-end"
      >
        <label className="flex flex-col gap-1 text-sm font-medium">
          Anggaran maksimal (Rp)
          <input
            type="number"
            name="anggaran"
            min="1"
            max={ANGGARAN_MAKS}
            required
            defaultValue={teksAnggaran}
            className="rounded border border-zinc-400 bg-transparent px-3 py-2"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium">
          Kebutuhan
          <select
            name="profil"
            defaultValue={profil}
            className="rounded border border-zinc-400 bg-background px-3 py-2"
          >
            {Object.entries(LABEL_PROFIL).map(([nilai, label]) => (
              <option key={nilai} value={nilai}>
                {label}
              </option>
            ))}
          </select>
        </label>
        <button
          type="submit"
          className="rounded bg-foreground px-5 py-2 text-sm font-medium text-background"
        >
          Cari rekomendasi
        </button>
      </form>

      {teksAnggaran !== "" && !valid && (
        <p className="mt-6">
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
      <p className="mt-6">
        Tidak ada laptop dalam anggaran tersebut. Laptop termurah pada data berharga{" "}
        {rupiah.format(termurah)}.
      </p>
    );
  }

  const teratas = hasil.slice(0, 10);

  return (
    <section className="mt-8">
      <p className="text-sm">
        Menampilkan {teratas.length} teratas dari {hasil.length} laptop yang sesuai anggaran.
      </p>
      <ol className="mt-3 flex flex-col gap-3">
        {teratas.map(({ laptop, nilai, normal, v }, i) => (
          <li key={laptop.id} className="rounded border border-zinc-400 p-3 text-sm">
            <div className="flex items-start justify-between gap-3">
              <p className="font-medium">
                {i + 1}. {laptop.merek} {laptop.nama}
              </p>
              <p className="shrink-0 font-medium">Nilai V {v.toFixed(4)}</p>
            </div>
            <dl className="mt-2 grid grid-cols-1 gap-x-6 gap-y-1 sm:grid-cols-2">
              <Spek label="Harga" nilai={rupiah.format(laptop.hargaRp)} />
              <Spek label="RAM" nilai={`${laptop.ramGb} GB`} />
              <Spek label="Penyimpanan" nilai={`${laptop.penyimpananGb} GB`} />
              <Spek label="Prosesor" nilai={laptop.prosesor ?? "-"} />
              <Spek label="GPU" nilai={laptop.gpu ?? "-"} />
              <Spek label="Resolusi" nilai={`${angka.format(laptop.resolusiPiksel)} piksel`} />
            </dl>
            <details className="mt-3">
              <summary className="cursor-pointer text-xs font-medium">Lihat perhitungan SAW</summary>
              <div className="mt-2 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-zinc-400">
                      {["Kriteria", "Nilai (x)", "Normalisasi (r)", "Bobot (w)", "w × r"].map((j) => (
                        <th key={j} className="px-2 py-1">
                          {j}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {KRITERIA.map((k) => (
                      <tr key={k} className="border-b border-zinc-300 dark:border-zinc-700">
                        <td className="px-2 py-1">{LABEL_KRITERIA[k]}</td>
                        <td className="px-2 py-1">{formatNilai(k, nilai[k])}</td>
                        <td className="px-2 py-1">{normal[k].toFixed(4)}</td>
                        <td className="px-2 py-1">{bobot[k].toFixed(4)}</td>
                        <td className="px-2 py-1">{(bobot[k] * normal[k]).toFixed(4)}</td>
                      </tr>
                    ))}
                    <tr className="font-medium">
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
      <p className="mt-3 text-xs opacity-70">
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
      <dd>{nilai}</dd>
    </div>
  );
}
