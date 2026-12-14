"use client";

import { useRef, useState } from "react";
import type { GalleryTile } from "@/lib/constants";

/* Bento grid; a tile opens in a native <dialog> lightbox. Loops play muted
   in the grid and with sound in the lightbox. */
export default function KutirGallery({ tiles }: { tiles: GalleryTile[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<GalleryTile | null>(null);

  const show = (t: GalleryTile) => {
    setOpen(t);
    dialog.current?.showModal();
  };

  return (
    <>
      <ul className="grid auto-rows-[220px] grid-cols-2 gap-3 md:grid-cols-4">
        {tiles.map((t) => (
          <li key={t.src} className={t.wide ? "col-span-2" : ""}>
            <button
              type="button"
              onClick={() => show(t)}
              aria-label={`Open: ${t.alt}`}
              className="group relative block h-full w-full overflow-hidden rounded-xl"
            >
              {t.type === "photo" ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={t.src}
                  alt={t.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              ) : (
                <video
                  src={t.src}
                  poster={t.poster}
                  muted
                  loop
                  autoPlay
                  playsInline
                  preload="none"
                  aria-label={t.alt}
                  className="h-full w-full object-cover"
                />
              )}
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto max-h-[90vh] max-w-[min(92vw,1200px)] bg-transparent p-0 backdrop:bg-ink/80"
      >
        {open?.type === "photo" && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={open.src} alt={open.alt} className="max-h-[90vh] w-auto rounded-lg" />
        )}
        {open?.type === "video" && (
          <video src={open.src} poster={open.poster} controls autoPlay className="max-h-[90vh] rounded-lg" />
        )}
        <form method="dialog" className="absolute right-2 top-2">
          <button className="rounded-full bg-paper/90 px-3 py-1 text-sm text-ink" aria-label="Close">
            Close
          </button>
        </form>
      </dialog>
    </>
  );
}
