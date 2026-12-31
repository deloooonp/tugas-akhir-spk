import type { Profil } from "@/lib/bobot";
import { PROFIL } from "@/lib/constants";
import { PilihanProfil } from "@/components/domain/pilihan-profil";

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
          nama="profil-tile"
          nilai={profil}
          onUbah={onUbah}
          varian="segmen"
        />
      </div>
      <p className="mt-3 text-sm text-sub">{PROFIL[profil].ket}</p>
    </fieldset>
  );
}
