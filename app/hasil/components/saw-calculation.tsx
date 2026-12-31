import { LABEL_KRITERIA, rupiah, angka, desimal } from "@/lib/constants";
import { KRITERIA, type Kriteria, type Bobot } from "@/lib/bobot";
import type { Nilai } from "@/lib/saw";
import { ChevronRight } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

type SawCalculationProps = {
  nilai: Nilai;
  normal: Nilai;
  bobot: Bobot;
  v: number;
};

function formatNilai(kriteria: Kriteria, nilai: number) {
  if (kriteria === "harga") return rupiah.format(nilai);
  if (kriteria === "ram" || kriteria === "penyimpanan")
    return `${angka.format(nilai)} GB`;
  return angka.format(nilai);
}

export function SawCalculation({
  nilai,
  normal,
  bobot,
  v,
}: SawCalculationProps) {
  return (
    <Collapsible className="mt-4">
      <CollapsibleTrigger className="group flex cursor-pointer items-center gap-1 text-xs font-semibold text-primary outline-none focus-visible:underline">
        <ChevronRight
          aria-hidden="true"
          className="size-3.5 transition-transform group-data-[panel-open]:rotate-90"
        />
        Tabel lengkap
      </CollapsibleTrigger>
      <CollapsibleContent>
        <div className="mt-3 rounded-lg border border-line">
          <Table className="min-w-xl text-xs">
            <TableHeader className="bg-foreground/[0.04]">
              <TableRow className="border-line hover:bg-transparent">
                {[
                  "Kriteria",
                  "Nilai (x)",
                  "Normalisasi (r)",
                  "Bobot (w)",
                  "w × r",
                ].map((judul) => (
                  <TableHead
                    key={judul}
                    className="h-auto px-3 py-2 font-semibold"
                  >
                    {judul}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody className="tabular-nums">
              {KRITERIA.map((kriteria) => (
                <TableRow
                  key={kriteria}
                  className="border-line hover:bg-transparent"
                >
                  <TableCell className="px-3 py-2">
                    {LABEL_KRITERIA[kriteria]}
                  </TableCell>
                  <TableCell className="px-3 py-2">
                    {formatNilai(kriteria, nilai[kriteria])}
                  </TableCell>
                  <TableCell className="px-3 py-2">
                    {desimal(normal[kriteria])}
                  </TableCell>
                  <TableCell className="px-3 py-2">
                    {desimal(bobot[kriteria])}
                  </TableCell>
                  <TableCell className="px-3 py-2">
                    {desimal(bobot[kriteria] * normal[kriteria])}
                  </TableCell>
                </TableRow>
              ))}
              <TableRow className="bg-foreground/[0.04] font-semibold hover:bg-foreground/[0.04]">
                <TableCell className="px-3 py-2" colSpan={4}>
                  V = jumlah (w × r)
                </TableCell>
                <TableCell className="px-3 py-2">{desimal(v)}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </CollapsibleContent>
    </Collapsible>
  );
}
