import { KRITERIA, type Bobot, type Profil } from "@/lib/bobot";
import type { Hasil } from "@/lib/saw";
import { KontribusiBar } from "@/components/domain/kontribusi-bar";
import {
  NAMA_KRITERIA,
  PROFIL,
  WARNA_KRITERIA,
  desimal,
  formatGb,
  rupiah,
  rupiahJuta,
  skor100,
} from "@/components/domain/constants";
import {
  gabungNama,
  kontributorTeratas,
  namaLaptop,
  type LaptopTampil,
} from "@/components/domain/bento-util";

type Item = Hasil<LaptopTampil>;

type TileProps = {
  item: Item;
  bobot: Bobot;
  onBuka: () => void;
};

const KELILING = 2 * Math.PI * 40;

export function TileUtama({ item, bobot, onBuka }: TileProps) {
  const { laptop, normal, v } = item;
  const unggulan = kontributorTeratas(normal, bobot);

  return (
    <section className="flex min-h-72 flex-col justify-between gap-6 rounded-[20px] bg-ink p-5 text-white md:col-span-2 md:row-span-2">
      <p className="w-fit rounded-full bg-neon px-3 py-1 text-xs font-medium text-ink">
        Paling cocok
      </p>

      <div className="flex items-center gap-5">
        <svg
          width="96"
          height="96"
          viewBox="0 0 96 96"
          role="img"
          aria-label={`Skor ${skor100(v)} dari 100`}
          className="shrink-0"
        >
          <circle cx="48" cy="48" r="40" fill="none" stroke="#2c2c30" strokeWidth="9" />
          <circle
            cx="48"
            cy="48"
            r="40"
            fill="none"
            stroke="#b8f36b"
            strokeWidth="9"
            strokeLinecap="round"
            strokeDasharray={`${Math.min(v, 1) * KELILING} ${KELILING}`}
            transform="rotate(-90 48 48)"
          />
          <text
            x="48"
            y="56"
            textAnchor="middle"
            fontSize="24"
            fontWeight="500"
            fill="#fff"
          >
            {skor100(v)}
          </text>
        </svg>
        <div className="min-w-0">
          <h2 className="line-clamp-3 text-2xl font-medium leading-tight">
            {namaLaptop(laptop)}
          </h2>
          <p className="mt-1 text-sm text-sub-dark tabular-nums">
            {rupiah.format(laptop.hargaRp)}
          </p>
        </div>
      </div>

      <div>
        <ul className="flex flex-wrap gap-2 text-xs">
          <Chip>{formatGb(laptop.ramGb)} RAM</Chip>
          <Chip>{formatGb(laptop.penyimpananGb)}</Chip>
          {laptop.prosesor && <Chip>{laptop.prosesor}</Chip>}
        </ul>
        <p className="mt-3 text-sm text-sub-dark">
          Paling menyumbang skor: {gabungNama(unggulan)}
        </p>
        <button
          type="button"
          onClick={onBuka}
          className="mt-3 text-sm font-medium text-neon underline-offset-4 hover:underline focus-visible:underline"
        >
          Lihat hitungan <span aria-hidden="true">→</span>
        </button>
      </div>
    </section>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <li className="max-w-full truncate rounded-full bg-[#2c2c30] px-3 py-1">
      {children}
    </li>
  );
}

type TilePeringkatProps = TileProps & { peringkat: number };

export function TilePeringkat({
  item,
  bobot,
  peringkat,
  onBuka,
}: TilePeringkatProps) {
  const { laptop, normal, v } = item;

  return (
    <button
      type="button"
      onClick={onBuka}
      aria-label={`Peringkat ${peringkat}, ${namaLaptop(laptop)}, skor ${skor100(v)}. Buka hitungan.`}
      className="flex flex-col justify-between gap-4 rounded-[20px] bg-white p-5 text-left transition hover:ring-2 hover:ring-ink/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink md:col-span-2"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <p className="text-xs text-sub">{peringkat}</p>
          <p className="line-clamp-2 text-base font-medium leading-snug">
            {namaLaptop(laptop)}
          </p>
          <p className="text-sm text-sub tabular-nums">
            {rupiah.format(laptop.hargaRp)}
          </p>
        </div>
        <p className="text-3xl font-medium tabular-nums">{skor100(v)}</p>
      </div>
      <KontribusiBar normal={normal} bobot={bobot} />
    </button>
  );
}

type BarisPeringkatProps = TilePeringkatProps;

export function BarisPeringkat({
  item,
  bobot,
  peringkat,
  onBuka,
}: BarisPeringkatProps) {
  const { laptop, normal, v } = item;

  return (
    <li>
      <button
        type="button"
        onClick={onBuka}
        aria-label={`Peringkat ${peringkat}, ${namaLaptop(laptop)}, skor ${skor100(v)}. Buka hitungan.`}
        className="grid w-full grid-cols-[1.5rem_minmax(0,1fr)_2.5rem] items-center gap-x-3 gap-y-2 rounded-2xl bg-white px-4 py-3 text-left transition hover:ring-2 hover:ring-ink/15 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink sm:grid-cols-[1.5rem_minmax(0,1fr)_6rem_8rem_2.5rem]"
      >
        <span className="order-1 text-sm text-sub tabular-nums">{peringkat}</span>
        <span className="order-2 truncate text-sm font-medium">
          {namaLaptop(laptop)}
        </span>
        <span className="order-3 hidden text-xs text-sub tabular-nums sm:block">
          {rupiahJuta(laptop.hargaRp)}
        </span>
        <span className="order-4 text-right text-base font-medium tabular-nums sm:order-5">
          {skor100(v)}
        </span>
        <span className="order-5 col-span-3 sm:order-4 sm:col-span-1">
          <KontribusiBar normal={normal} bobot={bobot} />
        </span>
      </button>
    </li>
  );
}

type TileBobotProps = { bobot: Bobot; profil: Profil };

export function TileBobot({ bobot, profil }: TileBobotProps) {
  return (
    <section className="rounded-[20px] bg-white p-5 md:col-span-4">
      <h2 className="text-sm text-sub">
        Bobot kriteria profil {PROFIL[profil].label}
      </h2>
      <div className="mt-3 flex h-3 w-full gap-0.5 overflow-hidden rounded-full">
        {KRITERIA.map((k) => (
          <span
            key={k}
            style={{ width: `${bobot[k] * 100}%`, background: WARNA_KRITERIA[k] }}
          />
        ))}
      </div>
      <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 text-sm min-[480px]:grid-cols-2 md:grid-cols-3">
        {KRITERIA.map((k) => (
          <li key={k} className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="size-2.5 shrink-0 rounded-full"
              style={{ background: WARNA_KRITERIA[k] }}
            />
            <span>{NAMA_KRITERIA[k]}</span>
            <span className="ml-auto text-sub tabular-nums">
              {desimal(bobot[k] * 100, 1)}%
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

type TileKosongProps = { saran: number | null; onNaik: (nilai: number) => void };

export function TileKosong({ saran, onNaik }: TileKosongProps) {
  return (
    <section className="flex min-h-48 flex-col items-start justify-center gap-4 rounded-[20px] bg-white p-6 md:col-span-4">
      <h2 className="text-xl font-medium">Belum ada laptop di bawah angka ini</h2>
      <p className="text-sm text-sub">
        Naikkan anggaran untuk melihat rekomendasi.
      </p>
      {saran !== null && (
        <button
          type="button"
          onClick={() => onNaik(saran)}
          className="rounded-full bg-ink px-5 py-2.5 text-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
        >
          Naikkan ke {rupiahJuta(saran)}
        </button>
      )}
    </section>
  );
}
