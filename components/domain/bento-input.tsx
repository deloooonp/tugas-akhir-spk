import type { Profil } from "@/lib/bobot";
import {
  PROFIL,
  SLIDER,
  angka,
  rupiah,
  rupiahJuta,
} from "@/components/domain/constants";

type TileAnggaranProps = {
  anggaran: number;
  jumlah: number;
  onUbah: (nilai: number) => void;
};

export function TileAnggaran({ anggaran, jumlah, onUbah }: TileAnggaranProps) {
  const isi = ((anggaran - SLIDER.min) / (SLIDER.max - SLIDER.min)) * 100;

  return (
    <section className="rounded-[20px] bg-white p-5 md:col-span-2">
      <div className="flex items-baseline justify-between gap-3">
        <label htmlFor="anggaran" className="text-sm text-sub">
          Anggaran
        </label>
        <p className="text-sm text-sub" aria-live="polite">
          {angka.format(jumlah)} laptop lolos
        </p>
      </div>
      <p className="mt-1 text-4xl font-medium tracking-tight tabular-nums">
        {rupiahJuta(anggaran)}
      </p>
      <input
        id="anggaran"
        type="range"
        className="rentang mt-4"
        min={SLIDER.min}
        max={SLIDER.max}
        step={SLIDER.step}
        value={anggaran}
        style={{ "--isi": `${isi}%` } as React.CSSProperties}
        aria-valuetext={rupiah.format(anggaran)}
        onChange={(e) => onUbah(Number(e.target.value))}
      />
      <div className="mt-2 flex justify-between text-xs text-sub">
        <span>{rupiahJuta(SLIDER.min)}</span>
        <span>{rupiahJuta(SLIDER.max)}</span>
      </div>
    </section>
  );
}

type TileProfilProps = {
  profil: Profil;
  onUbah: (nilai: Profil) => void;
};

export function TileProfil({ profil, onUbah }: TileProfilProps) {
  return (
    <fieldset className="rounded-[20px] bg-white p-5 md:col-span-2">
      <legend className="float-left text-sm text-sub">Untuk</legend>
      <div className="clear-both flex rounded-2xl bg-bento p-1">
        {(Object.keys(PROFIL) as Profil[]).map((nilai) => (
          <label key={nilai} className="flex-1 cursor-pointer">
            <input
              type="radio"
              name="profil"
              value={nilai}
              checked={profil === nilai}
              onChange={() => onUbah(nilai)}
              className="peer sr-only"
            />
            <span className="block rounded-xl px-3 py-2.5 text-center text-sm font-medium text-sub transition peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink">
              {PROFIL[nilai].label}
            </span>
          </label>
        ))}
      </div>
      <p className="mt-3 text-sm text-sub">{PROFIL[profil].ket}</p>
    </fieldset>
  );
}
