"use client";

import { KRITERIA, type Bobot, type Kriteria } from "@/lib/bobot";
import type { Hasil } from "@/lib/saw";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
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
  return (
    <Dialog
      open={item !== null}
      onOpenChange={(buka) => {
        if (!buka) onTutup();
      }}
    >
      <DialogContent className="max-h-[90dvh] w-[min(34rem,calc(100vw-2rem))] max-w-none gap-0 overflow-y-auto rounded-[20px] bg-white p-6 text-ink ring-0 sm:max-w-none">
        {item && (
          <>
            <DialogHeader className="min-w-0 gap-0 pr-8">
              <p className="text-sm text-sub">Kenapa skornya</p>
              <DialogTitle className="text-xl leading-snug">
                {namaLaptop(item.laptop)}
              </DialogTitle>
              <p className="mt-1 text-3xl font-medium tabular-nums">
                V = {desimal(item.v)}
              </p>
            </DialogHeader>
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
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
