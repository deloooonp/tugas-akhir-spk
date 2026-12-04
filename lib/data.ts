import { cacheLife } from "next/cache";
import { db } from "@/db";
import { laptop } from "@/db/schema";
import { inrKeRupiah } from "./kurs";

export async function ambilLaptop() {
  "use cache";
  cacheLife("hours");
  const baris = await db.select().from(laptop);
  // Kolom di database tetap INR; harga rupiah dihitung di sini.
  return baris.map((l) => ({ ...l, hargaRp: inrKeRupiah(l.hargaInr) }));
}
