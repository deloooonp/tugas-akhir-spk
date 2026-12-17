import { rupiahJuta } from "@/lib/constants";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

type TileKosongProps = {
  saran: number | null;
  onNaik: (nilai: number) => void;
};

export function TileKosong({ saran, onNaik }: TileKosongProps) {
  return (
    <Card
      variant="bento"
      className="min-h-48 items-start justify-center gap-4 p-6 md:col-span-4"
    >
      <h2 className="text-xl font-medium">
        Belum ada laptop di bawah angka ini
      </h2>
      <p className="text-sm text-sub">
        Naikkan anggaran untuk melihat rekomendasi.
      </p>
      {saran !== null && (
        <Button
          type="button"
          variant="ink"
          size="pill"
          className="px-5"
          onClick={() => onNaik(saran)}
        >
          Naikkan ke {rupiahJuta(saran)}
        </Button>
      )}
    </Card>
  );
}
