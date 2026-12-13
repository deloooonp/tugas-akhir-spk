import { Card, CardContent } from "@/components/ui/card";
import { SawCalculation } from "@/components/domain/saw-calculation";
import { angka, rupiah } from "@/components/domain/constants";
import type { Bobot } from "@/lib/bobot";
import type { Hasil, Laptop } from "@/lib/saw";

type LaptopCardProps = {
  hasil: Hasil<Laptop>;
  rank: number;
  bobot: Bobot;
};

export function LaptopCard({ hasil, rank, bobot }: LaptopCardProps) {
  const { laptop, nilai, normal, v } = hasil;

  return (
    <Card className="border-line bg-surface transition hover:ring-foreground/20">
      <CardContent>
        <div className="flex items-start gap-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-primary text-sm font-bold text-primary-foreground">
            {rank}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-bold leading-snug">
              {laptop.merek} {laptop.nama}
            </p>
            <p className="mt-1 text-xl font-bold tracking-tight text-primary">{rupiah.format(laptop.hargaRp)}</p>
          </div>
          <span className="shrink-0 text-xs font-semibold tabular-nums text-muted">V {v.toFixed(4)}</span>
        </div>

        <div className="mt-5 flex items-center gap-3">
          <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-line" role="img" aria-label={`Nilai V ${v.toFixed(4)}`}>
            <div className="h-full rounded-full bg-primary" style={{ width: `${Math.min(v, 1) * 100}%` }} />
          </div>
          <span className="text-xs font-medium text-muted">Skor SAW</span>
        </div>

        <dl className="mt-5 grid grid-cols-1 gap-x-8 gap-y-2 border-y border-line py-4 text-sm sm:grid-cols-2">
          <Spec label="RAM" nilai={`${laptop.ramGb} GB`} />
          <Spec label="Penyimpanan" nilai={`${laptop.penyimpananGb} GB`} />
          <Spec label="Prosesor" nilai={laptop.prosesor ?? "-"} />
          <Spec label="GPU" nilai={laptop.gpu ?? "-"} />
          <Spec label="Resolusi" nilai={`${angka.format(laptop.resolusiPiksel)} piksel`} />
        </dl>

        <SawCalculation nilai={nilai} normal={normal} bobot={bobot} v={v} />
      </CardContent>
    </Card>
  );
}

function Spec({ label, nilai }: { label: string; nilai: string }) {
  return (
    <div className="flex gap-2">
      <dt className="w-24 shrink-0 text-muted">{label}</dt>
      <dd className="min-w-0">{nilai}</dd>
    </div>
  );
}
