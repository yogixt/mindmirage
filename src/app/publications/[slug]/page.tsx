import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BookCover from "@/components/BookCover";
import RegionPrice from "@/components/RegionPrice";
import AddToCartButton from "@/components/AddToCartButton";
import IndianAbroadNote from "@/components/IndianAbroadNote";
import { COURSES, PUBLICATIONS, SITE, whatsappLink } from "@/lib/constants";

export function generateStaticParams() {
  return PUBLICATIONS.map((b) => ({ slug: b.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params;
  const b = PUBLICATIONS.find((x) => x.slug === slug);
  if (!b) return { title: "Publication" };
  const url = `${SITE.url}/publications/${slug}`;
  return {
    title: `${b.title}${b.subtitle ? `: ${b.subtitle}` : ""} | Mind Mirage Publications`,
    description: b.cardLine,
    alternates: { canonical: url },
    openGraph: {
      type: "book",
      url,
      title: b.title,
      description: b.cardLine,
      images: b.cover ? [{ url: b.cover }] : undefined,
    },
  };
}

export default async function PublicationPage(
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const b = PUBLICATIONS.find((x) => x.slug === slug);
  if (!b) notFound();

  const related = b.relatedCourse ? COURSES.find((c) => c.slug === b.relatedCourse) : undefined;
  const others = PUBLICATIONS.filter((x) => x.slug !== slug).slice(0, 3);
  const author = b.authors.map((a) => a.name).join(", ");

  const facts: [string, string | number | undefined][] = [
    ["Sanskrit title", b.sanskritTitle],
    ...b.authors.map((a) => [a.role, a.name] as [string, string]),
    ["Publisher", b.publisher],
    ["Year", b.year],
    ["Edition", b.edition],
    ["Language", b.language],
    ["Pages", b.pages],
    ["ISBN", b.isbn],
    ["Format", b.formats.join(" · ")],
  ];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Book",
    name: b.title,
    alternativeHeadline: b.subtitle,
    author: b.authors.map((a) => ({ "@type": "Person", name: a.name })),
    isbn: b.isbn,
    datePublished: b.year ? String(b.year) : undefined,
    inLanguage: b.language,
    numberOfPages: b.pages,
    bookFormat: b.formats.includes("Paperback") ? "https://schema.org/Paperback" : undefined,
    image: b.cover ? new URL(b.cover, SITE.url).toString() : undefined,
    publisher: { "@type": "Organization", name: b.publisher },
    offers: b.priceINR
      ? { "@type": "Offer", price: b.priceINR, priceCurrency: "INR", availability: "https://schema.org/InStock" }
      : undefined,
  };

  return (
    <main className="bg-paper">
      <Navbar variant="solid" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <section className="px-6 pt-28 pb-12">
        <div className="mx-auto max-w-6xl">
          <Link href="/publications" className="text-xs uppercase tracking-[0.2em] text-ink-soft hover:text-ink">
            ← Publications
          </Link>

          <div className="mt-8 grid gap-10 md:grid-cols-[minmax(0,380px)_1fr] md:gap-16">
            <div className="mx-auto w-full max-w-[380px] md:sticky md:top-28 md:self-start">
              <BookCover book={b} sizes="(min-width: 768px) 380px, 90vw" priority />
            </div>

            <div>
              <p className="eyebrow">{b.category}</p>
              <h1 className="display mt-3 text-5xl text-ink sm:text-6xl" style={{ lineHeight: 1, letterSpacing: "-0.025em" }}>
                {b.title}
              </h1>
              {b.subtitle && <p className="sanskrit-italic mt-3 text-xl text-ink-soft">{b.subtitle}</p>}
              <p className="mt-2 text-base text-ink-soft">by {author}</p>

              {/* Buy box */}
              <div className="mt-8 rounded-2xl border border-gold/30 bg-paper-warm p-6">
                {b.status === "forthcoming" || !b.priceINR ? (
                  <>
                    <p className="display text-xl text-ink">Forthcoming</p>
                    <a
                      href={whatsappLink(`Namaste. Please let me know when "${b.title}" is available.`)}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="mt-4 inline-block rounded-xl bg-saffron px-7 py-3 text-sm font-semibold text-paper"
                    >
                      Notify me →
                    </a>
                  </>
                ) : (
                  <>
                    <p className="display text-4xl text-ink">
                      <RegionPrice inr={b.priceINR} foreignInr={b.priceForeignINR} />
                    </p>
                    {b.shippingNote && <p className="mt-1 text-xs text-ink-faint">{b.shippingNote}</p>}
                    <div className="mt-5 flex flex-wrap gap-3">
                      <AddToCartButton slug={`book-${b.slug}`} label="Order your copy →" />
                      {b.buyLinks?.map((l) => (
                        <a
                          key={l.href}
                          href={l.href}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="rounded-xl border border-ink/10 px-6 py-3 text-sm font-semibold text-ink hover:border-saffron/30 hover:text-saffron"
                        >
                          {l.label}
                        </a>
                      ))}
                    </div>
                    <IndianAbroadNote context={b.title} />
                  </>
                )}
              </div>

              <h2 className="eyebrow mt-12">About the book</h2>
              <div className="mt-4 space-y-4 font-serif text-lg leading-relaxed text-ink">
                {b.description.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>

              {b.contents && (
                <>
                  <h2 className="eyebrow mt-12">What&apos;s inside</h2>
                  <ul className="mt-4 list-disc space-y-1.5 pl-5 text-base text-ink-soft">
                    {b.contents.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </>
              )}

              {b.excerpt && (
                <>
                  <h2 className="eyebrow mt-12">From the book</h2>
                  <blockquote className="mt-4 rounded-2xl border-l-2 border-gold bg-paper-warm px-6 py-5">
                    {b.excerpt.deva && <p className="deva text-2xl text-ink">{b.excerpt.deva}</p>}
                    {b.excerpt.iast && <p className="sanskrit-italic mt-2 text-ink-soft">{b.excerpt.iast}</p>}
                    <p className="mt-2 text-base text-ink">{b.excerpt.en}</p>
                  </blockquote>
                </>
              )}

              <dl className="mt-12 grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 border-t border-ink/10 pt-6 text-sm">
                {facts
                  .filter(([, v]) => v)
                  .map(([k, v]) => (
                    <div key={k} className="contents">
                      <dt className="text-ink-faint">{k}</dt>
                      <dd className="text-ink">{v}</dd>
                    </div>
                  ))}
              </dl>

              {b.authorBio && (
                <>
                  <h2 className="eyebrow mt-12">About the author</h2>
                  <p className="mt-3 text-base leading-relaxed text-ink-soft">{b.authorBio}</p>
                </>
              )}

              {related && (
                <Link
                  href={`/programs/${related.slug}`}
                  className="mt-12 block rounded-2xl border border-ink/[0.06] p-5 hover:border-saffron/20"
                >
                  <p className="eyebrow">Study the text</p>
                  <p className="display mt-1 text-xl text-ink">{related.title} →</p>
                </Link>
              )}
            </div>
          </div>

          {others.length > 0 && (
            <div className="mt-20">
              <p className="eyebrow">More from Mind Mirage Publications</p>
              <ul className="mt-6 grid gap-8 sm:grid-cols-3">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link href={`/publications/${o.slug}`} className="group block">
                      <div className="max-w-[200px]">
                        <BookCover book={o} sizes="200px" />
                      </div>
                      <p className="display mt-4 text-lg text-ink group-hover:text-saffron">{o.title}</p>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}
