import { SLIDER, rupiah } from "@/lib/constants";

type SliderAnggaranProps = {
  id: string;
  /** Atribut name, supaya nilainya ikut terkirim kalau ada di dalam form. */
  nama?: string;
  nilai: number;
  onUbah: (nilai: number) => void;
  /** "tile" untuk tile bento, "besar" untuk layar pertanyaan. */
  varian?: "tile" | "besar";
  className?: string;
};

export function SliderAnggaran({
  id,
  nama,
  nilai,
  onUbah,
  varian = "tile",
  className = "",
}: SliderAnggaranProps) {
  const isi = ((nilai - SLIDER.min) / (SLIDER.max - SLIDER.min)) * 100;

  return (
    <input
      id={id}
      name={nama}
      type="range"
      className={`rentang ${varian === "besar" ? "rentang-besar" : ""} ${className}`}
      min={SLIDER.min}
      max={SLIDER.max}
      step={SLIDER.step}
      value={nilai}
      style={{ "--isi": `${isi}%` } as React.CSSProperties}
      aria-valuetext={rupiah.format(nilai)}
      onChange={(e) => onUbah(Number(e.target.value))}
    />
  );
}
