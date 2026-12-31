import type { Bobot } from "@/lib/bobot";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatGb, rupiah, skor100 } from "@/lib/constants";
import {
  gabungNama,
  kontributorTeratas,
  namaLaptop,
  type ItemHasil,
} from "@/app/hasil/components/util";

type TileUtamaProps = {
  item: ItemHasil;
  bobot: Bobot;
  onBuka: () => void;
};

const KELILING = 2 * Math.PI * 40;

export function TileUtama({ item, bobot, onBuka }: TileUtamaProps) {
  const { laptop, normal, v } = item;
  const unggulan = kontributorTeratas(normal, bobot);

  return (
    <section className="flex min-h-72 flex-col justify-between gap-6 rounded-[20px] bg-ink p-5 text-white md:col-span-2 md:row-span-2">
      <Badge variant="neon">Paling cocok</Badge>

      <div className="flex items-center gap-5">
        <svg
          width="96"
          height="96"
          viewBox="0 0 96 96"
          role="img"
          aria-label={`Skor ${skor100(v)} dari 100`}
          className="shrink-0"
        >
          <circle
            cx="48"
            cy="48"
            r="40"
            fill="none"
            stroke="#2c2c30"
            strokeWidth="9"
          />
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
        <Button
          type="button"
          variant="neon"
          size="text"
          onClick={onBuka}
          className="mt-3 flex h-[22px] w-fit items-start"
        >
          Lihat hitungan <span aria-hidden="true">→</span>
        </Button>
      </div>
    </section>
  );
}

function Chip({ children }: { children: React.ReactNode }) {
  return (
    <Badge render={<li />} variant="chip">
      {children}
    </Badge>
  );
}
