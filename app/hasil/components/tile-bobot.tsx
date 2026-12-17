import { KRITERIA, type Bobot, type Profil } from "@/lib/bobot";
import {
  NAMA_KRITERIA,
  PROFIL,
  WARNA_KRITERIA,
  desimal,
} from "@/lib/constants";
import { Card } from "@/components/ui/card";

type TileBobotProps = { bobot: Bobot; profil: Profil };

export function TileBobot({ bobot, profil }: TileBobotProps) {
  return (
    <Card variant="bento" className="block md:col-span-4">
      <h2 className="text-sm text-sub">
        Bobot kriteria profil {PROFIL[profil].label}
      </h2>
      <div className="mt-3 flex h-3 w-full gap-0.5 overflow-hidden rounded-full">
        {KRITERIA.map((k) => (
          <span
            key={k}
            style={{
              width: `${bobot[k] * 100}%`,
              background: WARNA_KRITERIA[k],
            }}
          />
        ))}
      </div>
      <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 text-sm min-[480px]:grid-cols-2 md:grid-cols-3">
        {KRITERIA.map((k) => (
          <li key={k} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-2.5 shrink-0 rounded-full"
              style={{ background: WARNA_KRITERIA[k] }}
            />
            <span>{NAMA_KRITERIA[k]}</span>
            <span className="ml-auto text-sub tabular-nums">
              {desimal(bobot[k] * 100, 1)}%
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}
