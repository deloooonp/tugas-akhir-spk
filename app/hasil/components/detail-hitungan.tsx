"use client";

import { useEffect, useRef } from "react";
import { KRITERIA, type Bobot, type Kriteria } from "@/lib/bobot";
import type { Hasil } from "@/lib/saw";
import { SawCalculation } from "@/app/hasil/components/saw-calculation";
import {
  NAMA_KRITERIA,
  WARNA_KRITERIA,
  angka,
  desimal,
  formatGb,
  rupiah,
} from "@/lib/constants";
import { namaLaptop, type LaptopTampil } from "@/app/hasil/components/util";

type Item = Hasil<LaptopTampil>;

type DetailHitunganProps = {
  item: Item | null;
  bobot: Bobot;
  onTutup: () => void;
};

function spesifikasi(kriteria: Kriteria, item: Item): string {
  const { laptop, nilai } = item;
  switch (kriteria) {
    case "harga":
      return rupiah.format(laptop.hargaRp);
    case "ram":
      return formatGb(laptop.ramGb);
    case "penyimpanan":
      return formatGb(laptop.penyimpananGb);
    case "prosesor":
      return `${laptop.prosesor ?? "-"} (skor ${nilai.prosesor} dari 5)`;
    case "gpu":
      return `${laptop.gpu ?? "-"} (skor ${nilai.gpu} dari 5)`;
    case "resolusi":
      return `${angka.format(laptop.resolusiPiksel)} piksel`;
  }
}

export function DetailHitungan({ item, bobot, onTutup }: DetailHitunganProps) {
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (item && !el.open) el.showModal();
    if (!item && el.open) el.close();
  }, [item]);

  return (
    <dialog
      ref={dialog}
      onClose={onTutup}
      // Dialog tidak punya padding sendiri, jadi klik yang mengenai dialog itu
      // sendiri pasti klik di backdrop.
      onClick={(e) => {
        if (e.target === e.currentTarget) onTutup();
      }}
      aria-labelledby="judul-detail"
      className="m-auto max-h-[90dvh] w-[min(34rem,calc(100vw-2rem))] overflow-y-auto rounded-[20px] bg-white p-0 text-ink backdrop:bg-black/40"
    >
      {item && (
        <div className="p-6">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="text-sm text-sub">Kenapa skornya</p>
              <h2
                id="judul-detail"
                className="text-xl font-medium leading-snug"
              >
                {namaLaptop(item.laptop)}
              </h2>
              <p className="mt-1 text-3xl font-medium tabular-nums">
                V = {desimal(item.v)}
              </p>
            </div>
            <button
              type="button"
              onClick={onTutup}
              aria-label="Tutup"
              className="-m-2 shrink-0 rounded-full p-2 text-2xl leading-none text-sub hover:text-ink focus-visible:outline-2 focus-visible:outline-ink"
            >
              <span aria-hidden="true">×</span>
            </button>
          </div>

          <ul className="mt-5 flex flex-col gap-4">
            {KRITERIA.map((k) => (
              <li key={k}>
                <div className="flex items-baseline justify-between gap-3 text-sm">
                  <span className="font-medium">{NAMA_KRITERIA[k]}</span>
                  <span className="tabular-nums">
                    {desimal(bobot[k] * item.normal[k])}
                  </span>
                </div>
                <p className="truncate text-xs text-sub">
                  {spesifikasi(k, item)}
                </p>
                <div
                  role="img"
                  aria-label={`Nilai normalisasi ${desimal(item.normal[k])}`}
                  className="mt-1.5 h-2 overflow-hidden rounded-full bg-track"
                >
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${item.normal[k] * 100}%`,
                      background: WARNA_KRITERIA[k],
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>

          <p className="mt-4 text-xs text-sub">
            Panjang bar adalah nilai normalisasi (r). Angka di kanan adalah
            kontribusinya ke V, yaitu bobot (w) × r.
          </p>

          <SawCalculation
            nilai={item.nilai}
            normal={item.normal}
            bobot={bobot}
            v={item.v}
          />
        </div>
      )}
    </dialog>
  );
}
