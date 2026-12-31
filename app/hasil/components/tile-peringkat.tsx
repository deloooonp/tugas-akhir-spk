import type { Bobot } from "@/lib/bobot";
import { rupiah, skor100 } from "@/lib/constants";
import { KontribusiBar } from "@/app/hasil/components/kontribusi-bar";
import { namaLaptop, type ItemHasil } from "@/app/hasil/components/util";

export type TilePeringkatProps = {
  item: ItemHasil;
  bobot: Bobot;
  peringkat: number;
  onBuka: () => void;
};

export function TilePeringkat({
  item,
  bobot,
  peringkat,
  onBuka,
}: TilePeringkatProps) {
  const { laptop, normal, v } = item;

  return (
    <button
      type="button"
      onClick={onBuka}
      aria-label={`Peringkat ${peringkat}, ${namaLaptop(laptop)}, skor ${skor100(v)}. Buka hitungan.`}
      className="flex flex-col justify-between gap-4 rounded-[20px] bg-white p-5 text-left transition hover:ring-2 hover:ring-ink/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:col-span-2"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs text-sub">{peringkat}</p>
          <p className="line-clamp-2 text-base font-medium leading-snug">
            {namaLaptop(laptop)}
          </p>
          <p className="text-sm text-sub tabular-nums">
            {rupiah.format(laptop.hargaRp)}
          </p>
        </div>
        <p className="text-3xl font-medium tabular-nums">{skor100(v)}</p>
      </div>
      <KontribusiBar normal={normal} bobot={bobot} />
    </button>
  );
}
