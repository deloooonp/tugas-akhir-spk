import { rupiahJuta } from "@/lib/constants";

type TileKosongProps = {
  saran: number | null;
  onNaik: (nilai: number) => void;
};

export function TileKosong({ saran, onNaik }: TileKosongProps) {
  return (
    <section className="flex min-h-48 flex-col items-start justify-center gap-4 rounded-[20px] bg-white p-6 md:col-span-4">
      <h2 className="text-xl font-medium">
        Belum ada laptop di bawah angka ini
      </h2>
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
