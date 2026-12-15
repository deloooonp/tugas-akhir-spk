"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { BOBOT, BOBOT_SEMENTARA, type Profil } from "@/lib/bobot";
import { KURS_INR_KE_IDR, TANGGAL_KURS } from "@/lib/kurs";
import { hitungSaw } from "@/lib/saw";
import { SLIDER, angka } from "@/components/domain/constants";
import { TileAnggaran, TileProfil } from "@/components/domain/bento-input";
import {
  BarisPeringkat,
  TileBobot,
  TileKosong,
  TilePeringkat,
  TileUtama,
} from "@/components/domain/bento-hasil";
import { DetailHitungan } from "@/components/domain/detail-hitungan";
import { LayarAwal } from "@/components/domain/layar-awal";
import type { LaptopTampil } from "@/components/domain/bento-util";

type BentoProps = {
  laptop: LaptopTampil[];
  anggaranAwal: number;
  profilAwal: Profil;
  /** True kalau URL sudah membawa pilihan, jadi layar pembuka dilewati. */
  mulaiDiHasil: boolean;
};

export function Bento({
  laptop,
  anggaranAwal,
  profilAwal,
  mulaiDiHasil,
}: BentoProps) {
  const [tahap, setTahap] = useState<"awal" | "hasil">(
    mulaiDiHasil ? "hasil" : "awal",
  );
  const [anggaran, setAnggaran] = useState(anggaranAwal);
  const [profil, setProfil] = useState<Profil>(profilAwal);
  const [sepuluh, setSepuluh] = useState(false);
  const [dipilih, setDipilih] = useState<number | null>(null);

  const bobot = BOBOT[profil];
  // SAW dihitung ulang tiap anggaran atau profil berubah. Normalisasi memakai
  // laptop yang lolos anggaran (aturan di lib/saw.ts), jadi nilai V ikut bergeser.
  const hasil = useMemo(
    () => hitungSaw(laptop, bobot, anggaran),
    [laptop, bobot, anggaran],
  );

  const termurah = useMemo(
    () => Math.min(...laptop.map((l) => l.hargaRp)),
    [laptop],
  );
  const saranNaik = Math.min(
    SLIDER.max,
    Math.ceil(termurah / SLIDER.step) * SLIDER.step,
  );

  // Simpan pilihan di URL supaya bisa dibagikan, tanpa memicu render ulang server.
  // Hanya di tahap hasil: geser slider di layar pembuka tidak boleh mengubah alamat.
  const awal = useRef(true);
  useEffect(() => {
    if (awal.current) {
      awal.current = false;
      return;
    }
    if (tahap !== "hasil") return;
    const query = new URLSearchParams({ anggaran: String(anggaran), profil });
    window.history.replaceState(null, "", `?${query}`);
  }, [anggaran, profil, tahap]);

  // Pindah dari layar pembuka ke hasil: kembali ke atas dan fokus ke judul.
  const judul = useRef<HTMLHeadingElement>(null);
  const tahapSebelumnya = useRef(tahap);
  useEffect(() => {
    if (tahapSebelumnya.current === "awal" && tahap === "hasil") {
      window.scrollTo({ top: 0 });
      judul.current?.focus();
    }
    tahapSebelumnya.current = tahap;
  }, [tahap]);

  const terpilih = hasil.find((h) => h.laptop.id === dipilih) ?? null;
  const [utama, kedua, ketiga, ...sisa] = hasil;
  const lima = sisa.slice(0, 7);

  if (tahap === "awal") {
    return (
      <LayarAwal
        anggaran={anggaran}
        profil={profil}
        jumlah={hasil.length}
        onAnggaran={setAnggaran}
        onProfil={setProfil}
        onLanjut={() => setTahap("hasil")}
      />
    );
  }

  return (
    <div>
      <header className="mb-5">
        <h1
          ref={judul}
          tabIndex={-1}
          className="text-2xl font-medium tracking-tight outline-none"
        >
          Rekomendasi laptop
        </h1>
        <p className="mt-1 text-sm text-sub">
          Geser anggaran dan pilih kebutuhan, peringkat berubah langsung.
        </p>
      </header>

      {BOBOT_SEMENTARA && (
        <p className="mb-3 rounded-2xl bg-amber-100 px-4 py-3 text-sm text-amber-950">
          Bobot kriteria masih sementara (sama rata), sehingga ketiga kebutuhan
          menghasilkan peringkat yang sama.
        </p>
      )}

      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-4">
        <TileAnggaran
          anggaran={anggaran}
          jumlah={hasil.length}
          onUbah={setAnggaran}
        />
        <TileProfil profil={profil} onUbah={setProfil} />

        {utama ? (
          <>
            <TileUtama
              item={utama}
              bobot={bobot}
              onBuka={() => setDipilih(utama.laptop.id)}
            />
            {kedua && (
              <TilePeringkat
                item={kedua}
                bobot={bobot}
                peringkat={2}
                onBuka={() => setDipilih(kedua.laptop.id)}
              />
            )}
            {ketiga && (
              <TilePeringkat
                item={ketiga}
                bobot={bobot}
                peringkat={3}
                onBuka={() => setDipilih(ketiga.laptop.id)}
              />
            )}
          </>
        ) : (
          <TileKosong saran={saranNaik} onNaik={setAnggaran} />
        )}

        <TileBobot bobot={bobot} profil={profil} />
      </div>

      {lima.length > 0 && (
        <div className="mt-5 text-center">
          <button
            type="button"
            aria-expanded={sepuluh}
            aria-controls="top-10"
            onClick={() => setSepuluh((buka) => !buka)}
            className="rounded-full bg-ink px-6 py-2.5 text-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
          >
            {sepuluh ? "Sembunyikan" : "Lihat 10 teratas"}
          </button>
        </div>
      )}

      <ol
        id="top-10"
        hidden={!sepuluh}
        className="mt-4 flex flex-col gap-1.5"
        start={4}
      >
        {sepuluh &&
          lima.map((item, i) => (
            <BarisPeringkat
              key={item.laptop.id}
              item={item}
              bobot={bobot}
              peringkat={i + 4}
              onBuka={() => setDipilih(item.laptop.id)}
            />
          ))}
      </ol>

      {hasil.length > 0 && hasil.length < 10 && (
        <p className="mt-4 text-center text-sm text-sub">
          Hanya {angka.format(hasil.length)} laptop yang cocok dengan anggaran ini.
        </p>
      )}

      <p className="mt-8 text-xs leading-5 text-sub">
        Harga dikonversi dari rupee India dengan kurs 1 INR = Rp {KURS_INR_KE_IDR}{" "}
        ({TANGGAL_KURS}), dibulatkan ke Rp 1.000. Peringkat membandingkan
        spesifikasi, bukan harga pasar.
      </p>

      <DetailHitungan
        item={terpilih}
        bobot={bobot}
        onTutup={() => setDipilih(null)}
      />
    </div>
  );
}
