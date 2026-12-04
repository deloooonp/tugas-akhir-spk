import { cacheLife } from "next/cache";
import { db } from "@/db";
import { laptop } from "@/db/schema";

export async function ambilLaptop() {
  "use cache";
  cacheLife("hours");
  return db.select().from(laptop);
}
