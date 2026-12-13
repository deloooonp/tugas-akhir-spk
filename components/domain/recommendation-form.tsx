import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ANGGARAN_MAKS, PRESET, PROFIL, juta } from "@/components/domain/constants";
import type { Profil } from "@/lib/bobot";

type RecommendationFormProps = {
  profil: Profil;
  teksAnggaran: string;
};

export function RecommendationForm({ profil, teksAnggaran }: RecommendationFormProps) {
  return (
    <form key={`${profil}-${teksAnggaran}`} action="/" className="mt-8">
      <Card className="border-line bg-surface shadow-[0_18px_50px_rgba(25,55,50,0.08)]">
        <CardHeader className="border-b border-line">
          <CardTitle className="text-xl font-bold tracking-tight">Sesuaikan rekomendasi</CardTitle>
        </CardHeader>
        <CardContent className="space-y-7">
          <div>
            <Label htmlFor="anggaran">Anggaran maksimal</Label>
            <p className="mt-1 text-sm text-muted">Berapa anggaran yang ingin Anda gunakan?</p>
            <div className="mt-3 flex max-w-sm items-center rounded-lg border border-line-strong bg-background transition focus-within:border-ring focus-within:ring-4 focus-within:ring-ring/15">
              <span className="pl-3 text-sm font-medium text-muted">Rp</span>
              <Input
                id="anggaran"
                type="number"
                name="anggaran"
                min="1"
                max={ANGGARAN_MAKS}
                required
                inputMode="numeric"
                placeholder="10000000"
                defaultValue={teksAnggaran}
                className="h-11 border-0 px-2 shadow-none focus-visible:border-0 focus-visible:ring-0"
              />
            </div>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="text-xs font-medium text-muted">Pilihan cepat:</span>
              {PRESET.map((nilai) => (
                <Button key={nilai} asChild variant="outline" size="sm" className="rounded-full">
                  <Link href={`/?anggaran=${nilai}&profil=${profil}`}>{juta(nilai)}</Link>
                </Button>
              ))}
            </div>
          </div>

          <fieldset>
            <legend className="text-sm font-semibold">Kebutuhan utama</legend>
            <p className="mt-1 text-sm text-muted">Pilih aktivitas yang paling sering Anda lakukan.</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {(Object.keys(PROFIL) as Profil[]).map((nilai) => (
                <Label key={nilai} className="block cursor-pointer">
                  <input
                    type="radio"
                    name="profil"
                    value={nilai}
                    defaultChecked={nilai === profil}
                    className="peer sr-only"
                  />
                  <span className="block h-full rounded-xl border border-line bg-background p-4 transition hover:border-primary/60 peer-checked:border-primary peer-checked:bg-primary/[0.06] peer-checked:ring-4 peer-checked:ring-primary/10 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring">
                    <span className="block text-sm font-bold">{PROFIL[nilai].label}</span>
                    <span className="mt-1 block text-xs leading-5 text-muted">{PROFIL[nilai].ket}</span>
                  </span>
                </Label>
              ))}
            </div>
          </fieldset>

          <Button type="submit" size="lg" className="w-full sm:w-auto">
            Cari rekomendasi <span aria-hidden="true">→</span>
          </Button>
        </CardContent>
      </Card>
    </form>
  );
}
