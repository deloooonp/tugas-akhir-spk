import { Card, CardContent } from "@/components/ui/card";
import { LaptopCard } from "@/components/domain/laptop-card";
import { LABEL_KRITERIA, PROFIL, rupiah } from "@/components/domain/constants";
import { ambilLaptop } from "@/data/data";
import { BOBOT, KRITERIA, type Profil } from "@/lib/bobot";
import { TANGGAL_KURS, KURS_INR_KE_IDR } from "@/lib/kurs";
import { hitungSaw } from "@/lib/saw";

type RecommendationResultsProps = {
  anggaran: number;
  profil: Profil;
};

export async function RecommendationResults({ anggaran, profil }: RecommendationResultsProps) {
  const semua = await ambilLaptop();
  const bobot = BOBOT[profil];
  const hasil = hitungSaw(semua, bobot, anggaran);

  if (hasil.length === 0) {
    const termurah = Math.min(...semua.map((laptop) => laptop.hargaRp));
    return (
      <Card className="mt-10 border-line bg-surface">
        <CardContent>
          <h2 className="font-bold">Belum ada laptop yang sesuai</h2>
          <p className="mt-1 text-sm text-muted">
            Tidak ada laptop dalam anggaran tersebut. Laptop termurah pada data berharga {rupiah.format(termurah)}.
          </p>
        </CardContent>
      </Card>
    );
  }

  const teratas = hasil.slice(0, 10);

  return (
    <section className="mt-12">
      <div className="border-b border-line pb-5">
        <p className="text-sm font-semibold text-primary">Hasil rekomendasi</p>
        <h2 className="mt-1 text-2xl font-bold tracking-tight">
          {PROFIL[profil].label} sampai {rupiah.format(anggaran)}
        </h2>
        <p className="mt-2 text-sm text-muted">
          Menampilkan {teratas.length} teratas dari {hasil.length} laptop yang sesuai anggaran.
        </p>
      </div>

      <details className="mt-5 rounded-lg border border-line bg-surface px-4 py-3 text-sm">
        <summary className="cursor-pointer font-semibold outline-none focus-visible:text-primary">Bobot kriteria profil ini</summary>
        <ul className="mt-2 grid gap-x-6 gap-y-1 sm:grid-cols-2">
          {KRITERIA.map((kriteria) => (
            <li key={kriteria} className="flex justify-between">
              <span>{LABEL_KRITERIA[kriteria]}</span>
              <span className="tabular-nums">{bobot[kriteria].toFixed(4)}</span>
            </li>
          ))}
        </ul>
      </details>

      <ol className="mt-4 flex flex-col gap-4">
        {teratas.map((item, index) => (
          <li key={item.laptop.id}>
            <LaptopCard hasil={item} rank={index + 1} bobot={bobot} />
          </li>
        ))}
      </ol>

      <p className="mt-4 text-xs text-muted">
        Harga dikonversi dari rupee India dengan kurs 1 INR = Rp {KURS_INR_KE_IDR} ({TANGGAL_KURS}), dibulatkan ke Rp 1.000.
      </p>
    </section>
  );
}
