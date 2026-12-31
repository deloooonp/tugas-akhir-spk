import { rupiahJuta, skor100 } from "@/lib/constants";
import { KontribusiBar } from "@/app/hasil/components/kontribusi-bar";
import type { TilePeringkatProps } from "@/app/hasil/components/tile-peringkat";
import { namaLaptop } from "@/app/hasil/components/util";

export function BarisPeringkat({
  item,
  bobot,
  peringkat,
  onBuka,
}: TilePeringkatProps) {
  const { laptop, normal, v } = item;

  return (
    <li>
      <button
        type="button"
        onClick={onBuka}
        aria-label={`Peringkat ${peringkat}, ${namaLaptop(laptop)}, skor ${skor100(v)}. Buka hitungan.`}
        className="grid w-full grid-cols-[1.5rem_minmax(0,1fr)_2.5rem] items-center gap-x-3 gap-y-2 rounded-2xl bg-white px-4 py-3 text-left transition hover:ring-2 hover:ring-ink/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:grid-cols-[1.5rem_minmax(0,1fr)_6rem_8rem_2.5rem]"
      >
        <span className="order-1 text-sm text-sub tabular-nums">
          {peringkat}
        </span>
        <span className="order-2 truncate text-sm font-medium">
          {namaLaptop(laptop)}
        </span>
        <span className="order-3 hidden text-xs text-sub tabular-nums sm:block">
          {rupiahJuta(laptop.hargaRp)}
        </span>
        <span className="order-4 text-right text-base font-medium tabular-nums sm:order-5">
          {skor100(v)}
        </span>
        <span className="order-5 col-span-3 sm:order-4 sm:col-span-1">
          <KontribusiBar normal={normal} bobot={bobot} />
        </span>
      </button>
    </li>
  );
}
