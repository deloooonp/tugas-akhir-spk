export function Kerangka() {
  const tile = "animate-pulse rounded-[20px] bg-white";
  return (
    <div
      aria-busy="true"
      aria-label="Memuat rekomendasi"
      className="grid grid-cols-1 gap-2.5 md:grid-cols-4"
    >
      <div className={`${tile} h-36 md:col-span-2`} />
      <div className={`${tile} h-36 md:col-span-2`} />
      <div className={`${tile} h-72 md:col-span-2 md:row-span-2`} />
      <div className={`${tile} h-32 md:col-span-2`} />
      <div className={`${tile} h-32 md:col-span-2`} />
    </div>
  );
}
