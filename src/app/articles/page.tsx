import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import { ARTICLE_CATEGORIES, listArticles, type Article } from "@/lib/mdx";

export const metadata: Metadata = {
  title: "Articles · लेख",
  description:
    "Essays, studies and reflections on the scriptures and practices of Bhārata, written by the interns and contributors of Mind Mirage.",
  alternates: { canonical: "https://mindmirageindia.com/articles" },
};

const PER_PAGE = 9;

type Search = { category?: string; author?: string; page?: string };

const fmtDate = (d: string) =>
  new Date(d).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });

function href(q: Search) {
  const p = new URLSearchParams(Object.entries(q).filter(([, v]) => v) as [string, string][]);
  const s = p.toString();
  return `/articles${s ? `?${s}` : ""}`;
}

export default async function ArticlesPage({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const q = await searchParams;
  const all = listArticles();
  const authors = [...new Set(all.map((a) => a.frontmatter.author).filter(Boolean))] as string[];
  const filtered = all.filter(
    (a) =>
      (!q.category || a.frontmatter.category === q.category) &&
      (!q.author || a.frontmatter.author === q.author),
  );
  const pages = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
  const page = Math.min(pages, Math.max(1, Number(q.page) || 1));
  const slice = filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE);
  const showFeatured = page === 1 && !q.category && !q.author && slice.length > 0;
  const [featured, ...rest] = showFeatured ? slice : [undefined, ...slice];

  return (
    <main className="bg-paper">
      <Navbar variant="solid" />
      <PageHero
        eyebrow="Articles"
        deva="लेख"
        title={
          <>
            Articles <span className="italic text-ink-soft">· लेख</span>
          </>
        }
        description="Essays, studies and reflections on the scriptures and practices of Bhārata, written by the interns and contributors of Mind Mirage."
      />

      <section className="px-6 pb-16">
        <div className="mx-auto max-w-6xl">
          {all.length === 0 ? (
            <p className="py-10 text-center text-sm text-ink-soft">
              The first articles are being written. Return soon, or join the mailing list to
              receive them as they are published.
            </p>
          ) : (
            <>
              {/* Filters */}
              <nav aria-label="Filter articles" className="flex flex-wrap items-center gap-2">
                <Chip active={!q.category} to={href({ author: q.author })}>All</Chip>
                {ARTICLE_CATEGORIES.map((c) => (
                  <Chip key={c} active={q.category === c} to={href({ category: c, author: q.author })}>
                    {c}
                  </Chip>
                ))}
                {authors.length > 1 && (
                  <span className="ml-auto flex flex-wrap gap-2">
                    {authors.map((a) => (
                      <Chip
                        key={a}
                        active={q.author === a}
                        to={href({ category: q.category, author: q.author === a ? undefined : a })}
                      >
                        {a}
                      </Chip>
                    ))}
                  </span>
                )}
              </nav>

              {featured && (
                <Link
                  href={`/articles/${featured.slug}`}
                  className="group mt-8 grid overflow-hidden rounded-2xl border border-ink/[0.06] bg-paper-warm md:grid-cols-2"
                >
                  <Cover a={featured} className="aspect-[16/9] md:aspect-auto md:h-full" />
                  <div className="p-6 sm:p-10">
                    <Meta a={featured} />
                    <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">
                      {featured.frontmatter.title}
                    </h2>
                    <p className="mt-4 text-base leading-relaxed text-ink-soft">
                      {featured.frontmatter.excerpt}
                    </p>
                    <Byline a={featured} />
                  </div>
                </Link>
              )}

              {filtered.length === 0 ? (
                <p className="py-10 text-center text-sm text-ink-soft">
                  No articles here yet. <Link className="underline" href="/articles">See all articles</Link>.
                </p>
              ) : (
                <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {rest.map((a) =>
                    a ? (
                      <li key={a.slug}>
                        <Link
                          href={`/articles/${a.slug}`}
                          className="group flex h-full flex-col overflow-hidden rounded-2xl border border-ink/[0.06] bg-paper transition-all duration-500 hover:border-saffron/20"
                        >
                          <Cover a={a} className="aspect-[16/9]" />
                          <div className="flex flex-1 flex-col p-5">
                            <Meta a={a} />
                            <h3 className="display mt-2 text-xl text-ink">{a.frontmatter.title}</h3>
                            <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-ink-soft">
                              {a.frontmatter.excerpt}
                            </p>
                            <Byline a={a} />
                          </div>
                        </Link>
                      </li>
                    ) : null,
                  )}
                </ul>
              )}

              {pages > 1 && (
                <nav aria-label="Pages" className="mt-10 flex justify-center gap-2">
                  {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                    <Chip key={n} active={n === page} to={href({ ...q, page: String(n) })}>
                      {n}
                    </Chip>
                  ))}
                </nav>
              )}
            </>
          )}
        </div>
      </section>
      <Footer />
    </main>
  );
}

function Chip({ active, to, children }: { active: boolean; to: string; children: React.ReactNode }) {
  return (
    <Link
      href={to}
      aria-current={active ? "page" : undefined}
      className={`rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors ${
        active ? "border-saffron bg-saffron text-paper" : "border-ink/15 text-ink-soft hover:border-saffron hover:text-saffron"
      }`}
    >
      {children}
    </Link>
  );
}

function Cover({ a, className }: { a: Article; className: string }) {
  return a.frontmatter.image ? (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={a.frontmatter.image}
      alt={a.frontmatter.imageAlt ?? ""}
      loading="lazy"
      className={`w-full object-cover ${className}`}
    />
  ) : (
    <div className={`flex items-center justify-center bg-paper-deep ${className}`}>
      <span className="deva px-6 text-center text-2xl text-saffron/70">
        {a.frontmatter.sanskrit ?? "लेख"}
      </span>
    </div>
  );
}

function Meta({ a }: { a: Article }) {
  return (
    <p className="eyebrow">
      {a.frontmatter.category ?? "Article"} · {a.readingMinutes} min read
    </p>
  );
}

function Byline({ a }: { a: Article }) {
  return (
    <p className="mt-4 text-xs text-ink-faint">
      {a.frontmatter.author && <>{a.frontmatter.author} · </>}
      {fmtDate(a.frontmatter.date)}
    </p>
  );
}
