import Image from "next/image";
import type { Publication } from "@/lib/constants";

/* 2:3 portrait cover; a typeset placeholder until the cover file exists. */
export default function BookCover({
  book,
  sizes,
  priority,
}: {
  book: Publication;
  sizes: string;
  priority?: boolean;
}) {
  return (
    <div className="relative aspect-[2/3] w-full overflow-hidden rounded-lg bg-maroon shadow-[0_30px_60px_-30px_rgba(43,36,32,0.6)]">
      {book.cover ? (
        <Image
          src={book.cover}
          alt={book.coverAlt ?? `${book.title}, front cover`}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover"
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center p-6 text-center text-paper-cream">
          <p className="display text-2xl">{book.title}</p>
          <p className="mt-3 text-xs uppercase tracking-[0.2em] text-gold">
            {book.authors.map((a) => a.name).join(", ")}
          </p>
        </div>
      )}
      {book.status === "forthcoming" && (
        <span className="absolute left-3 top-3 rounded-full bg-gold px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink">
          Forthcoming
        </span>
      )}
    </div>
  );
}
