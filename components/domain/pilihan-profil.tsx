import { Brush, Gamepad2, GraduationCap } from "lucide-react";
import type { Profil } from "@/lib/bobot";
import { PROFIL } from "@/lib/constants";

const IKON = {
  umum: GraduationCap,
  desain: Brush,
  gaming: Gamepad2,
} satisfies Record<Profil, unknown>;

type PilihanProfilProps = {
  /** Atribut name radio, supaya nilainya ikut terkirim kalau ada di dalam form. */
  nama: string;
  nilai: Profil;
  onUbah: (nilai: Profil) => void;
  /** "pil" (dengan ikon) untuk layar pertanyaan, "segmen" untuk tile bento. */
  varian: "pil" | "segmen";
};

const FOKUS =
  "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2";

/**
 * Grup radio native yang disembunyikan secara visual. Pembungkus fieldset dan
 * legend ada di halaman yang memakainya, karena teksnya berbeda.
 */
export function PilihanProfil({
  nama,
  nilai,
  onUbah,
  varian,
}: PilihanProfilProps) {
  const daftar = Object.keys(PROFIL) as Profil[];

  return (
    <div
      className={
        varian === "segmen"
          ? "flex rounded-2xl bg-bento p-1"
          : "flex flex-wrap gap-2.5"
      }
    >
      {daftar.map((item) => {
        const Ikon = IKON[item];
        return (
          <label
            key={item}
            className={`cursor-pointer ${varian === "segmen" ? "flex-1" : ""}`}
          >
            <input
              type="radio"
              name={nama}
              value={item}
              checked={nilai === item}
              onChange={() => onUbah(item)}
              className="peer sr-only"
            />
            {varian === "segmen" ? (
              <span
                className={`block rounded-xl px-3 py-2.5 text-center text-sm font-medium text-sub transition peer-checked:bg-ink peer-checked:text-white peer-focus-visible:outline-ink ${FOKUS}`}
              >
                {PROFIL[item].label}
              </span>
            ) : (
              <span
                className={`inline-flex items-center gap-2 rounded-full bg-white px-5 py-3 text-base transition peer-checked:bg-cocoa peer-checked:text-peach peer-focus-visible:outline-cocoa ${FOKUS}`}
              >
                <Ikon className="size-5" aria-hidden="true" />
                {PROFIL[item].label}
              </span>
            )}
          </label>
        );
      })}
    </div>
  );
}
