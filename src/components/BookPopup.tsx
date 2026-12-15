"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { PUBLICATIONS } from "@/lib/constants";
import RegionPrice from "./RegionPrice";
import AddToCartButton from "./AddToCartButton";

/* Sitewide announcement for the featured book. Opens once per visit, after
   a short delay or once the reader is a third of the way down the page.
   "Not now" keeps it away for a few days. Never shown on the book's own
   pages or in sign-in, basket, checkout and dashboard flows. */

const SNOOZE_KEY = "mm_book_popup_snooze_until";
const SEEN_KEY = "mm_book_popup_seen";
const SNOOZE_DAYS = 3;
const DELAY_MS = 6000;
const SKIP = ["/publications", "/cart", "/checkout", "/sign-in", "/sign-up", "/dashboard", "/book/"];

export default function BookPopup() {
  const book = PUBLICATIONS.find((b) => b.featured && b.status === "published" && b.priceINR);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const closeBtn = useRef<HTMLButtonElement>(null);

  const skipped = !book || SKIP.some((p) => pathname.startsWith(p));

  useEffect(() => {
    if (skipped) return;
    if (sessionStorage.getItem(SEEN_KEY)) return;
    if (Number(localStorage.getItem(SNOOZE_KEY) ?? 0) > Date.now()) return;

    const show = () => {
      sessionStorage.setItem(SEEN_KEY, "1");
      setOpen(true);
      cleanup();
    };
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (max > 0 && window.scrollY / max > 0.33) show();
    };
    const timer = window.setTimeout(show, DELAY_MS);
    window.addEventListener("scroll", onScroll, { passive: true });
    function cleanup() {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll);
    }
    return cleanup;
  }, [skipped]);

  const close = useCallback((snooze: boolean) => {
    if (snooze) localStorage.setItem(SNOOZE_KEY, String(Date.now() + SNOOZE_DAYS * 864e5));
    setOpen(false);
  }, []);

  useEffect(() => {
    if (!open) return;
    closeBtn.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, close]);

  if (skipped || !book) return null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center p-3 sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div aria-hidden className="absolute inset-0 bg-ink/35 backdrop-blur-sm" onClick={() => close(false)} />

          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="book-popup-title"
            initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 16 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-3xl overflow-hidden rounded-3xl bg-paper text-ink shadow-[0_40px_120px_-30px_rgba(192,83,31,0.45)]"
          >
            {/* Gold light behind the cover, and a fine border glow */}
            <div
              aria-hidden
              className="pointer-events-none absolute -left-24 top-1/2 size-[460px] -translate-y-1/2 rounded-full opacity-60 blur-3xl"
              style={{ background: "radial-gradient(circle, rgba(232,213,160,0.9) 0%, rgba(201,162,39,0.25) 45%, transparent 70%)" }}
            />
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0"
              style={{ background: "linear-gradient(135deg, rgba(232,213,160,0.18) 0%, transparent 45%, rgba(192,83,31,0.06) 100%)" }}
            />
            {/* Lotus watermark */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/mind-mirage-symbol-gold.svg"
              alt=""
              aria-hidden
              className="pointer-events-none absolute -bottom-10 -right-10 size-56 opacity-[0.08]"
            />
            <div aria-hidden className="pointer-events-none absolute inset-0 rounded-3xl ring-1 ring-inset ring-gold/40" />

            <button
              ref={closeBtn}
              type="button"
              onClick={() => close(false)}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 flex size-9 items-center justify-center rounded-full bg-ink/5 text-ink-soft transition-colors hover:bg-ink/10 hover:text-ink"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                <path d="M1 1l12 12M13 1L1 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
              </svg>
            </button>

            <div className="relative grid items-center gap-6 px-6 pb-6 pt-12 sm:grid-cols-[220px_1fr] sm:gap-10 sm:p-10 sm:pt-10">
              {/* Cover */}
              <motion.div
                className="mx-auto w-32 sm:w-full"
                initial={reduce ? false : { rotate: -6, y: 10 }}
                animate={reduce ? undefined : { rotate: -3, y: [0, -6, 0] }}
                transition={{ rotate: { duration: 0.8 }, y: { duration: 5, repeat: Infinity, ease: "easeInOut" } }}
              >
                <div className="relative aspect-[2/3] overflow-hidden rounded-md shadow-[0_30px_60px_-20px_rgba(70,45,20,0.55),0_0_0_1px_rgba(0,0,0,0.05)]">
                  {book.cover && (
                    <Image src={book.cover} alt={book.coverAlt ?? book.title} fill sizes="220px" className="object-cover" />
                  )}
                  {/* moving sheen */}
                  {!reduce && (
                    <motion.div
                      aria-hidden
                      className="absolute inset-y-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                      initial={{ x: "-150%" }}
                      animate={{ x: "350%" }}
                      transition={{ duration: 1.6, delay: 0.6, repeat: Infinity, repeatDelay: 4 }}
                    />
                  )}
                </div>
              </motion.div>

              {/* Copy */}
              <div className="text-center sm:text-left">
                <p className="deva text-lg text-gold">॥ प्रकाशन ॥</p>
                <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-gold/50 bg-gold-soft/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.22em] text-clay">
                  <span className="size-1.5 animate-pulse rounded-full bg-saffron" aria-hidden />
                  New · Mind Mirage Publications
                </p>
                <h2
                  id="book-popup-title"
                  className="display mt-4 text-4xl leading-[0.95] sm:text-5xl"
                  style={{ letterSpacing: "-0.02em" }}
                >
                  {book.title}
                </h2>
                {book.subtitle && <p className="sanskrit-italic mt-2 text-lg text-saffron">{book.subtitle}</p>}
                <p className="mt-1 text-sm text-ink-soft">by {book.authors.map((a) => a.name).join(", ")}</p>
                <p className="mt-4 text-base leading-relaxed text-ink sm:text-lg">
                  “{book.cardLine}”
                </p>

                <div className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-3 sm:justify-start">
                  <span className="display text-4xl text-ink">
                    <RegionPrice inr={book.priceINR!} foreignInr={book.priceForeignINR} />
                  </span>
                  {book.shippingNote && <span className="text-xs text-ink-faint">{book.shippingNote}</span>}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                  <span onClick={() => setOpen(false)}>
                    <AddToCartButton slug={`book-${book.slug}`} label="Order your copy →" />
                  </span>
                  <Link
                    href={`/publications/${book.slug}`}
                    onClick={() => setOpen(false)}
                    className="rounded-xl border border-ink/15 bg-paper/70 px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-saffron hover:text-saffron"
                  >
                    Read about the book
                  </Link>
                </div>

                <button
                  type="button"
                  onClick={() => close(true)}
                  className="mt-5 text-xs text-ink-faint underline-offset-4 hover:text-ink hover:underline"
                >
                  Not now
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
