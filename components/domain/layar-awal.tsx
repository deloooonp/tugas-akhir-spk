import { ArrowRight } from "lucide-react";
import type { Profil } from "@/lib/bobot";
import { PROFIL, angka } from "@/lib/constants";
import { PilihanProfil } from "@/components/domain/pilihan-profil";
import { SliderAnggaran } from "@/components/domain/slider-anggaran";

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
        <SliderAnggaran
          id="anggaran-awal"
          varian="besar"
          className="mt-6 max-w-lg"
          nilai={anggaran}
          onUbah={onAnggaran}
        />

        <fieldset className="mt-10">
          <legend className="text-xl text-cocoa-sub">Buat apa?</legend>
          <div className="mt-3">
            <PilihanProfil
              nama="profil-awal"
              nilai={profil}
              onUbah={onProfil}
              varian="pil"
            />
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
