import { KRITERIA, type Bobot } from "@/lib/bobot";
import type { Nilai } from "@/lib/saw";
import {
  NAMA_KRITERIA,
  WARNA_KRITERIA,
  desimal,
} from "@/components/domain/constants";

type KontribusiBarProps = {
  normal: Nilai;
  bobot: Bobot;
  className?: string;
};

/**
 * Satu bar bertumpuk: lebar tiap segmen = w × r kriteria itu, jadi panjang
 * seluruh bar sama dengan nilai V (0 sampai 1 dari lebar trek).
 */
export function KontribusiBar({
  normal,
  bobot,
  className = "h-1.5",
}: KontribusiBarProps) {
  const label = KRITERIA.map(
    (k) => `${NAMA_KRITERIA[k]} ${desimal(bobot[k] * normal[k], 2)}`,
  ).join(", ");

  return (
    <div
      role="img"
      aria-label={`Kontribusi per kriteria: ${label}`}
      className={`flex w-full overflow-hidden rounded-full bg-track ${className}`}
    >
      {KRITERIA.map((k) => (
        <span
          key={k}
          style={{
            width: `${bobot[k] * normal[k] * 100}%`,
            background: WARNA_KRITERIA[k],
          }}
        />
      ))}
    </div>
  );
}
