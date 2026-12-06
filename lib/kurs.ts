// Kurs konversi harga laptop dari rupee India (INR, mata uang data Kaggle)
// ke rupiah (IDR). Kurs ini satu nilai tetap (snapshot), bukan kurs langsung,
// supaya hasil perhitungan bisa direproduksi.
//
// Sumber : kurs tengah (mid-market) INR/IDR
//          Wise  https://wise.com/au/currency-converter/inr-to-idr-rate/history
//          currency.wiki https://currency.wiki/idr-inr
// Tanggal: 4 Desember 2026
// Catatan: kurs berfluktuasi (12 bulan terakhir sekitar 179 sampai 200 IDR per INR).
//          Tulis tanggal dan sumber yang sama di Bab III.

export const KURS_INR_KE_IDR = 198.1;
export const TANGGAL_KURS = "4 Desember 2026";

// Pembulatan harga rupiah ke kelipatan ini (harga toko memang bulat).
const PEMBULATAN_RP = 1000;

export function inrKeRupiah(inr: number): number {
  return Math.round((inr * KURS_INR_KE_IDR) / PEMBULATAN_RP) * PEMBULATAN_RP;
}
