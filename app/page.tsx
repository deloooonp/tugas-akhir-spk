import { Suspense } from "react";
import { BOBOT, type Profil } from "@/lib/bobot";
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
  const valid = Number.isFinite(anggaran) && anggaran > 0;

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
        <p className="mt-6">Anggaran harus berupa angka lebih dari 0.</p>
      )}
      {valid && <TabelHasil anggaran={anggaran} profil={profil} />}
    </>
  );
}

async function TabelHasil({ anggaran, profil }: { anggaran: number; profil: Profil }) {
  const hasil = hitungSaw(await ambilLaptop(), BOBOT[profil], anggaran);

  if (hasil.length === 0) {
    return <p className="mt-6">Tidak ada laptop dalam anggaran tersebut.</p>;
  }

  const teratas = hasil.slice(0, 10);

  return (
    <section className="mt-8">
      <p className="text-sm">
        Menampilkan {teratas.length} teratas dari {hasil.length} laptop yang sesuai anggaran.
      </p>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-400">
              {["#", "Laptop", "Harga (Rp)", "RAM", "Penyimpanan", "Prosesor", "GPU", "Resolusi (piksel)", "Nilai V"].map(
                (judul) => (
                  <th key={judul} className="px-2 py-2">
                    {judul}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {teratas.map(({ laptop, v }, i) => (
              <tr key={laptop.id} className="border-b border-zinc-300 align-top dark:border-zinc-700">
                <td className="px-2 py-2">{i + 1}</td>
                <td className="px-2 py-2 font-medium">
                  {laptop.merek} {laptop.nama}
                </td>
                <td className="px-2 py-2">{rupiah.format(laptop.hargaRp)}</td>
                <td className="px-2 py-2">{laptop.ramGb} GB</td>
                <td className="px-2 py-2">{laptop.penyimpananGb} GB</td>
                <td className="px-2 py-2">{laptop.prosesor}</td>
                <td className="px-2 py-2">{laptop.gpu}</td>
                <td className="px-2 py-2">{angka.format(laptop.resolusiPiksel)}</td>
                <td className="px-2 py-2">{v.toFixed(4)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs opacity-70">
        Harga dikonversi dari rupee India dengan kurs 1 INR = Rp {KURS_INR_KE_IDR} ({TANGGAL_KURS}),
        dibulatkan ke Rp 1.000.
      </p>
    </section>
  );
}
