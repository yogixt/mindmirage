import Link from "next/link";

/* Lotus-and-म symbol with the wordmark beside it (symbol only on mobile,
   unless `full`). Do not recolour or stretch: brand files live in /public/brand. */
export default function Logo({
  full = false,
  onClick,
  className = "",
}: {
  full?: boolean;
  onClick?: () => void;
  className?: string;
}) {
  return (
    <Link href="/" onClick={onClick} aria-label="Mind Mirage, home" className={`flex items-center gap-2.5 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/mind-mirage-symbol.svg" alt="" width={44} height={44} className="size-10 sm:size-11" />
      <span
        className={`display text-xl tracking-tight text-[#7C1C2A] sm:text-2xl ${full ? "" : "hidden sm:inline"}`}
      >
        Mind Mirage
      </span>
    </Link>
  );
}
