import { LABEL_KRITERIA, rupiah, angka, desimal } from "@/lib/constants";
import { KRITERIA, type Kriteria, type Bobot } from "@/lib/bobot";
import type { Nilai } from "@/lib/saw";

type SawCalculationProps = {
  nilai: Nilai;
  normal: Nilai;
  bobot: Bobot;
  v: number;
};

function formatNilai(kriteria: Kriteria, nilai: number) {
  if (kriteria === "harga") return rupiah.format(nilai);
  if (kriteria === "ram" || kriteria === "penyimpanan")
    return `${angka.format(nilai)} GB`;
  return angka.format(nilai);
}

export function SawCalculation({
  nilai,
  normal,
  bobot,
  v,
}: SawCalculationProps) {
  return (
    <details className="mt-4">
      <summary className="cursor-pointer text-xs font-semibold text-primary outline-none focus-visible:underline">
        Tabel lengkap
      </summary>
      <div className="mt-3 overflow-x-auto rounded-lg border border-line">
        <table className="w-full min-w-xl text-left text-xs">
          <thead className="bg-foreground/[0.04]">
            <tr className="border-b border-line">
              {[
                "Kriteria",
                "Nilai (x)",
                "Normalisasi (r)",
                "Bobot (w)",
                "w × r",
              ].map((judul) => (
                <th
                  key={judul}
                  className="whitespace-nowrap px-3 py-2 font-semibold"
                >
                  {judul}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="tabular-nums">
            {KRITERIA.map((kriteria) => (
              <tr key={kriteria} className="border-b border-line last:border-0">
                <td className="px-3 py-2">{LABEL_KRITERIA[kriteria]}</td>
                <td className="px-3 py-2">
                  {formatNilai(kriteria, nilai[kriteria])}
                </td>
                <td className="px-3 py-2">{desimal(normal[kriteria])}</td>
                <td className="px-3 py-2">{desimal(bobot[kriteria])}</td>
                <td className="px-3 py-2">
                  {desimal(bobot[kriteria] * normal[kriteria])}
                </td>
              </tr>
            ))}
            <tr className="bg-foreground/[0.04] font-semibold">
              <td className="px-3 py-2" colSpan={4}>
                V = jumlah (w × r)
              </td>
              <td className="px-3 py-2">{desimal(v)}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </details>
  );
}
