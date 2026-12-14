import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import BookCover from "@/components/BookCover";
import RegionPrice from "@/components/RegionPrice";
import { PUBLICATIONS, type Publication } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Publications · प्रकाशन | Mind Mirage Publications",
  description:
    "Mind Mirage Publications brings out stories, commentaries and studies rooted in the wisdom of Bhārata, written for the sincere reader.",
  alternates: { canonical: "https://mindmirageindia.com/publications" },
};

const CATEGORIES = ["Fiction", "Scripture & Commentary", "Translation", "Yoga & Āyurveda"] as const;

export default async function PublicationsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const featured = PUBLICATIONS.find((b) => b.featured) ?? PUBLICATIONS[0];
  const showFilters = PUBLICATIONS.length >= 6;
  const rest = PUBLICATIONS.filter(
    (b) => b !== featured && (!showFilters || !category || b.category === category),
  );

  return (
    <main className="bg-paper">
      <Navbar variant="solid" />
      <PageHero
        eyebrow="Mind Mirage Publications"
        deva="प्रकाशन"
        title={
          <>
            Publications <span className="italic text-ink-soft">· प्रकाशन</span>
          </>
        }
        description="The written word is one more way this knowledge is carried forward. Mind Mirage Publications brings out stories, commentaries and studies rooted in the wisdom of Bhārata, written for the sincere reader."
      />

      <section className="px-6 pb-16">
        <div className="mx-auto max-w-6xl">
          {featured && (
            <Link
              href={`/publications/${featured.slug}`}
              className="group grid items-center gap-8 rounded-3xl border border-ink/[0.06] bg-paper-warm p-6 sm:p-10 md:grid-cols-[minmax(0,280px)_1fr]"
            >
              <div className="mx-auto w-full max-w-[280px] transition-transform duration-500 group-hover:-translate-y-1">
                <BookCover book={featured} sizes="280px" priority />
              </div>
              <div>
                <p className="eyebrow">{featured.status === "forthcoming" ? "Forthcoming" : "Featured · New"}</p>
                <h2 className="display mt-3 text-4xl text-ink sm:text-5xl">{featured.title}</h2>
                {featured.subtitle && (
                  <p className="sanskrit-italic mt-2 text-lg text-ink-soft">{featured.subtitle}</p>
                )}
                <p className="mt-2 text-sm text-ink-faint">by {featured.authors.map((a) => a.name).join(", ")}</p>
                <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-soft">{featured.cardLine}</p>
                <Details book={featured} />
                <span className="mt-6 inline-block rounded-full bg-saffron px-6 py-2.5 text-sm font-semibold text-paper">
                  {featured.priceINR ? "Order your copy →" : "Notify me →"}
                </span>
              </div>
            </Link>
          )}

          {showFilters && (
            <nav aria-label="Filter books" className="mt-10 flex flex-wrap gap-2">
              {[undefined, ...CATEGORIES].map((c) => (
                <Link
                  key={c ?? "all"}
                  href={c ? `/publications?category=${encodeURIComponent(c)}` : "/publications"}
                  className={`rounded-full border px-4 py-1.5 text-xs font-semibold ${
                    category === c ? "border-saffron bg-saffron text-paper" : "border-ink/15 text-ink-soft hover:text-saffron"
                  }`}
                >
                  {c ?? "All"}
                </Link>
              ))}
            </nav>
          )}

          {rest.length > 0 && (
            <ul className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {rest.map((b) => (
                <li key={b.slug}>
                  <Link href={`/publications/${b.slug}`} className="group block">
                    <div className="mx-auto max-w-[240px] transition-transform duration-500 group-hover:-translate-y-1">
                      <BookCover book={b} sizes="240px" />
                    </div>
                    <h3 className="display mt-5 text-xl text-ink group-hover:text-saffron">{b.title}</h3>
                    {b.subtitle && <p className="text-sm text-ink-soft">{b.subtitle}</p>}
                    <p className="mt-1 text-xs text-ink-faint">{b.authors.map((a) => a.name).join(", ")}</p>
                    <Details book={b} />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}

function Details({ book }: { book: Publication }) {
  return (
    <div className="mt-4 flex flex-wrap items-center gap-2">
      {book.formats.map((f) => (
        <span key={f} className="rounded-full border border-gold/40 bg-gold/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-ink">
          {f}
        </span>
      ))}
      {book.priceINR && (
        <span className="display ml-1 text-lg text-ink">
          <RegionPrice inr={book.priceINR} foreignInr={book.priceForeignINR} />
        </span>
      )}
    </div>
  );
}
