import type { Profil } from "@/lib/bobot";
import { SLIDER } from "@/lib/constants";

export function bacaProfil(nilai: unknown): Profil {
  return nilai === "desain" || nilai === "gaming" ? nilai : "umum";
}

// Anggaran dari URL dipaksa masuk rentang slider dan kelipatan langkahnya.
export function bacaAnggaran(nilai: unknown): number {
  const angka = typeof nilai === "string" ? Number(nilai) : NaN;
  if (!Number.isFinite(angka)) return SLIDER.awal;
  const bulat = Math.round(angka / SLIDER.step) * SLIDER.step;
  return Math.min(SLIDER.max, Math.max(SLIDER.min, bulat));
}
