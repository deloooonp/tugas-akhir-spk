"use client";

import { useState } from "react";
import Form from "next/form";
import { ArrowRight } from "lucide-react";
import type { Profil } from "@/lib/bobot";
import { PROFIL, SLIDER, angka } from "@/lib/constants";
import { PilihanProfil } from "@/components/domain/pilihan-profil";
import { SliderAnggaran } from "@/components/domain/slider-anggaran";

type FormPertanyaanProps = {
  /** Harga (rupiah) semua laptop yang bisa diperingkat. */
  harga: number[];
};

export function FormPertanyaan({ harga }: FormPertanyaanProps) {
  const [anggaran, setAnggaran] = useState<number>(SLIDER.awal);
  const [profil, setProfil] = useState<Profil>("umum");

  // Aturan sama dengan hitungSaw: laptop masuk kalau harganya tidak melebihi anggaran.
  const jumlah = harga.filter((h) => h <= anggaran).length;
  const juta = (anggaran / 1_000_000).toLocaleString("id-ID", {
    maximumFractionDigits: 1,
  });

  return (
    // Tanpa onSubmit: <Form> mengubah submit jadi navigasi GET ke /hasil, dan
    // tetap jalan tanpa JavaScript.
    <Form
      action="/hasil"
      prefetch={false}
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
        <label htmlFor="anggaran-pertanyaan" className="text-xl text-cocoa-sub">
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
          id="anggaran-pertanyaan"
          nama="anggaran"
          varian="besar"
          className="mt-6 max-w-lg"
          nilai={anggaran}
          onUbah={setAnggaran}
        />

        <fieldset className="mt-10">
          <legend className="text-xl text-cocoa-sub">Buat apa?</legend>
          <div className="mt-3">
            <PilihanProfil
              nama="profil"
              nilai={profil}
              onUbah={setProfil}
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
    </Form>
  );
}
