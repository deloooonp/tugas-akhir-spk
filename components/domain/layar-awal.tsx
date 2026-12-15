import { ArrowRight, Brush, GraduationCap, Gamepad2 } from "lucide-react";
import type { Profil } from "@/lib/bobot";
import { PROFIL, SLIDER, angka, rupiah } from "@/components/domain/constants";

const IKON = {
  umum: GraduationCap,
  desain: Brush,
  gaming: Gamepad2,
} satisfies Record<Profil, unknown>;

type LayarAwalProps = {
  anggaran: number;
  profil: Profil;
  jumlah: number;
  onAnggaran: (nilai: number) => void;
  onProfil: (nilai: Profil) => void;
  onLanjut: () => void;
};

export function LayarAwal({
  anggaran,
  profil,
  jumlah,
  onAnggaran,
  onProfil,
  onLanjut,
}: LayarAwalProps) {
  const isi = ((anggaran - SLIDER.min) / (SLIDER.max - SLIDER.min)) * 100;
  const juta = (anggaran / 1_000_000).toLocaleString("id-ID", {
    maximumFractionDigits: 1,
  });

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onLanjut();
      }}
      className="relative flex min-h-[calc(100dvh-3rem)] flex-col justify-between gap-10 overflow-hidden rounded-[28px] bg-peach p-6 text-cocoa sm:p-10"
    >
      <span
        aria-hidden="true"
        className="absolute -right-16 -top-16 size-56 rounded-full bg-peach-deep sm:size-72"
      />
      <span
        aria-hidden="true"
        className="absolute -bottom-14 right-24 size-32 rounded-full bg-peach-soft"
      />

      <h1 className="relative text-base font-medium">Cari laptop</h1>

      <div className="relative">
        <label htmlFor="anggaran-awal" className="text-xl text-cocoa-sub">
          Budget lu berapa?
        </label>
        <p
          className="mt-1 font-medium leading-none tracking-[-0.06em] tabular-nums"
          aria-hidden="true"
        >
          <span className="text-[5.5rem] sm:text-[7rem]">{juta}</span>
          <span className="ml-1 text-3xl font-normal tracking-normal sm:text-4xl">
            jt
          </span>
        </p>
        <input
          id="anggaran-awal"
          type="range"
          className="rentang rentang-besar mt-6 max-w-lg"
          min={SLIDER.min}
          max={SLIDER.max}
          step={SLIDER.step}
          value={anggaran}
          style={{ "--isi": `${isi}%` } as React.CSSProperties}
          aria-valuetext={rupiah.format(anggaran)}
          onChange={(e) => onAnggaran(Number(e.target.value))}
        />

        <fieldset className="mt-10">
          <legend className="text-xl text-cocoa-sub">Buat apa?</legend>
          <div className="mt-3 flex flex-wrap gap-2.5">
            {(Object.keys(PROFIL) as Profil[]).map((nilai) => {
              const Ikon = IKON[nilai];
              return (
                <label key={nilai} className="cursor-pointer">
                  <input
                    type="radio"
                    name="profil-awal"
                    value={nilai}
                    checked={profil === nilai}
                    onChange={() => onProfil(nilai)}
                    className="peer sr-only"
                  />
                  <span className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-base transition peer-checked:bg-cocoa peer-checked:text-peach peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-cocoa">
                    <Ikon className="size-5" aria-hidden="true" />
                    {PROFIL[nilai].label}
                  </span>
                </label>
              );
            })}
          </div>
          <p className="mt-3 text-sm text-cocoa-sub">{PROFIL[profil].ket}</p>
        </fieldset>
      </div>

      <div className="relative flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-cocoa-sub" aria-live="polite">
          {angka.format(jumlah)} laptop masuk anggaran ini
        </p>
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-cocoa px-8 py-3.5 text-base font-medium text-peach focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cocoa"
        >
          Lihat hasil <ArrowRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
