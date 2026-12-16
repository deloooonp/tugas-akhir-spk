import type { Profil } from "@/lib/bobot";
import { PROFIL, SLIDER, angka, rupiahJuta } from "@/lib/constants";
import { PilihanProfil } from "@/components/domain/pilihan-profil";
import { SliderAnggaran } from "@/components/domain/slider-anggaran";

type TileAnggaranProps = {
  anggaran: number;
  jumlah: number;
  onUbah: (nilai: number) => void;
};

export function TileAnggaran({ anggaran, jumlah, onUbah }: TileAnggaranProps) {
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
      <SliderAnggaran
        id="anggaran"
        className="mt-4"
        nilai={anggaran}
        onUbah={onUbah}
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
      <div className="clear-both">
        <PilihanProfil
          nama="profil"
          nilai={profil}
          onUbah={onUbah}
          varian="segmen"
        />
      </div>
      <p className="mt-3 text-sm text-sub">{PROFIL[profil].ket}</p>
    </fieldset>
  );
}
