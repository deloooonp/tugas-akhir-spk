"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button, buttonVariants } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { BOBOT, BOBOT_SEMENTARA, type Profil } from "@/lib/bobot";
import { KURS_INR_KE_IDR, TANGGAL_KURS } from "@/lib/kurs";
import { hitungSaw } from "@/lib/saw";
import { SLIDER, angka } from "@/lib/constants";
import { BarisPeringkat } from "@/app/hasil/components/baris-peringkat";
import { DetailHitungan } from "@/app/hasil/components/detail-hitungan";
import { TileAnggaran } from "@/app/hasil/components/tile-anggaran";
import { TileBobot } from "@/app/hasil/components/tile-bobot";
import { TileKosong } from "@/app/hasil/components/tile-kosong";
import { TilePeringkat } from "@/app/hasil/components/tile-peringkat";
import { TileProfil } from "@/app/hasil/components/tile-profil";
import { TileUtama } from "@/app/hasil/components/tile-utama";
import type { LaptopTampil } from "@/app/hasil/components/util";

type HasilBentoProps = {
  laptop: LaptopTampil[];
  anggaranAwal: number;
  profilAwal: Profil;
};

export function HasilBento({
  laptop,
  anggaranAwal,
  profilAwal,
}: HasilBentoProps) {
  // Yang tampil di tile (draft) dipisah dari yang dipakai menghitung (diterapkan),
  // supaya geseran slider yang tidak sengaja tidak langsung mengubah peringkat.
  const [diterapkan, setDiterapkan] = useState({
    anggaran: anggaranAwal,
    profil: profilAwal,
  });
  const [anggaran, setAnggaran] = useState(anggaranAwal);
  const [profil, setProfil] = useState<Profil>(profilAwal);
  const [sepuluh, setSepuluh] = useState(false);
  const [dipilih, setDipilih] = useState<number | null>(null);

  const belumDiterapkan =
    anggaran !== diterapkan.anggaran || profil !== diterapkan.profil;
  const bobot = BOBOT[diterapkan.profil];
  // SAW dihitung ulang hanya saat hasil diperbarui. Normalisasi memakai laptop
  // yang lolos anggaran (aturan di lib/saw.ts), jadi nilai V ikut bergeser.
  const hasil = useMemo(
    () => hitungSaw(laptop, bobot, diterapkan.anggaran),
    [laptop, bobot, diterapkan.anggaran],
  );

  function perbarui() {
    setDiterapkan({ anggaran, profil });
    setDipilih(null);
    // Simpan pilihan di URL supaya bisa dibagikan, tanpa memicu render ulang server.
    const query = new URLSearchParams({ anggaran: String(anggaran), profil });
    window.history.replaceState(null, "", `?${query}`);
  }

  function naikkanKe(nilai: number) {
    setAnggaran(nilai);
    setDiterapkan({ anggaran: nilai, profil });
    const query = new URLSearchParams({ anggaran: String(nilai), profil });
    window.history.replaceState(null, "", `?${query}`);
  }

  const termurah = useMemo(
    () => Math.min(...laptop.map((l) => l.hargaRp)),
    [laptop],
  );
  const saranNaik = Math.min(
    SLIDER.max,
    Math.ceil(termurah / SLIDER.step) * SLIDER.step,
  );

  const terpilih = hasil.find((h) => h.laptop.id === dipilih) ?? null;
  const [utama, kedua, ketiga, ...sisa] = hasil;
  const lima = sisa.slice(0, 7);

  return (
    <div>
      <header className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-medium tracking-tight">
            Rekomendasi laptop
          </h1>
          <p className="mt-1 text-sm text-sub">
            Ubah anggaran atau kebutuhan, lalu tekan Perbarui hasil.
          </p>
        </div>
        <Link
          href="/"
          className={buttonVariants({
            variant: "sub",
            size: "text",
            className: "shrink-0 px-3 py-1.5",
          })}
        >
          Mulai ulang
        </Link>
      </header>

      {BOBOT_SEMENTARA && (
        <Alert
          role="status"
          className="mb-3 rounded-2xl border-0 bg-amber-100 px-4 py-3 text-amber-950"
        >
          <AlertDescription className="text-wrap text-amber-950 md:text-wrap">
            Bobot kriteria masih sementara (sama rata), sehingga ketiga
            kebutuhan menghasilkan peringkat yang sama.
          </AlertDescription>
        </Alert>
      )}

      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-4">
        <TileAnggaran
          anggaran={anggaran}
          jumlah={hasil.length}
          onUbah={setAnggaran}
        />
        <TileProfil profil={profil} onUbah={setProfil} />

        <Card
          variant="bento"
          className="flex-row flex-wrap items-center justify-between gap-3 px-5 py-3 md:col-span-4"
        >
          <p className="text-sm text-sub" aria-live="polite">
            {belumDiterapkan
              ? "Perubahan belum diterapkan"
              : "Hasil sesuai pilihan di atas"}
          </p>
          <Button
            type="button"
            variant="ink"
            size="pill"
            disabled={!belumDiterapkan}
            onClick={perbarui}
          >
            Perbarui hasil
          </Button>
        </Card>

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
          <TileKosong saran={saranNaik} onNaik={naikkanKe} />
        )}

        <TileBobot bobot={bobot} profil={diterapkan.profil} />
      </div>

      {lima.length > 0 && (
        <Collapsible open={sepuluh} onOpenChange={setSepuluh}>
          <div className="mt-5 text-center">
            <CollapsibleTrigger
              render={<Button type="button" variant="ink" size="pill" />}
            >
              {sepuluh ? "Sembunyikan" : "Lihat 10 teratas"}
            </CollapsibleTrigger>
          </div>
          <CollapsibleContent
            render={<ol className="mt-4 flex flex-col gap-1.5" start={4} />}
          >
            {lima.map((item, i) => (
              <BarisPeringkat
                key={item.laptop.id}
                item={item}
                bobot={bobot}
                peringkat={i + 4}
                onBuka={() => setDipilih(item.laptop.id)}
              />
            ))}
          </CollapsibleContent>
        </Collapsible>
      )}

      {hasil.length > 0 && hasil.length < 10 && (
        <p className="mt-4 text-center text-sm text-sub">
          Hanya {angka.format(hasil.length)} laptop yang cocok dengan anggaran
          ini.
        </p>
      )}

      <p className="mt-8 text-xs leading-5 text-sub">
        Harga dikonversi dari rupee India dengan kurs 1 INR = Rp{" "}
        {KURS_INR_KE_IDR} ({TANGGAL_KURS}), dibulatkan ke Rp 1.000. Peringkat
        membandingkan spesifikasi, bukan harga pasar.
      </p>

      <DetailHitungan
        item={terpilih}
        bobot={bobot}
        onTutup={() => setDipilih(null)}
      />
    </div>
  );
}
