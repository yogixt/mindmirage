import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Divider from "@/components/Divider";
import ShareLinks from "@/components/ShareLinks";
import { listArticles, readArticle } from "@/lib/mdx";
import { SITE } from "@/lib/constants";

export function generateStaticParams() {
  return listArticles().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  { params }: { params: Promise<{ slug: string }> },
): Promise<Metadata> {
  const { slug } = await params;
  const a = readArticle(slug);
  if (!a) return { title: "Article" };
  const url = `${SITE.url}/articles/${slug}`;
  return {
    title: a.frontmatter.title,
    description: a.frontmatter.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: a.frontmatter.title,
      description: a.frontmatter.excerpt,
      publishedTime: a.frontmatter.date,
      authors: a.frontmatter.author ? [a.frontmatter.author] : undefined,
      images: a.frontmatter.image ? [{ url: a.frontmatter.image }] : undefined,
    },
  };
}

const fmtDate = (d: string) =>
  new Date(d).toLocaleDateString("en-IN", { year: "numeric", month: "long", day: "numeric" });

export default async function ArticlePage(
  { params }: { params: Promise<{ slug: string }> },
) {
  const { slug } = await params;
  const a = readArticle(slug);
  if (!a) notFound();
  const f = a.frontmatter;
  const url = `${SITE.url}/articles/${slug}`;

  const others = listArticles().filter((o) => o.slug !== slug);
  const related = [
    ...others.filter((o) => o.frontmatter.category === f.category),
    ...others.filter((o) => o.frontmatter.category !== f.category),
  ].slice(0, 3);
  const byAuthor = f.author ? others.filter((o) => o.frontmatter.author === f.author).length : 0;

  const schema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: f.title,
    description: f.excerpt,
    datePublished: f.date,
    image: f.image ? [new URL(f.image, SITE.url).toString()] : undefined,
    author: f.author ? { "@type": "Person", name: f.author } : undefined,
    publisher: { "@type": "Organization", name: SITE.name, url: SITE.url },
    mainEntityOfPage: url,
  };

  return (
    <main className="bg-paper">
      <Navbar variant="solid" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <article className="px-6 pt-24 pb-4">
        {f.image && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={f.image}
            alt={f.imageAlt ?? ""}
            className="mx-auto mb-10 aspect-[16/9] w-full max-w-6xl rounded-2xl object-cover"
          />
        )}
        <div className="mx-auto max-w-[680px]">
          <Link
            href="/articles"
            className="text-xs uppercase tracking-[0.2em] text-ink-soft hover:text-ink"
          >
            ← Articles
          </Link>
          <p className="eyebrow mt-4">
            {f.category ?? "Article"} · {fmtDate(f.date)} · {a.readingMinutes} min read
          </p>
          <h1
            className="display mt-4 text-4xl text-ink sm:text-6xl"
            style={{ lineHeight: "1.0", letterSpacing: "-0.025em" }}
          >
            {f.title}
          </h1>
          {f.author && (
            <div className="mt-5 flex items-center gap-3">
              {f.authorPhoto && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={f.authorPhoto} alt="" className="size-10 rounded-full object-cover" />
              )}
              <p className="text-sm text-ink-soft">
                <span className="font-semibold text-ink">{f.author}</span>
                {f.authorRole && <> · {f.authorRole}</>}
              </p>
            </div>
          )}

          {f.sanskrit && (
            <blockquote className="mt-8 rounded-2xl border-l-2 border-gold bg-paper-warm px-6 py-5">
              <p className="deva text-2xl text-ink">{f.sanskrit}</p>
              {f.translation && (
                <p className="sanskrit-italic mt-2 text-base text-ink-soft">{f.translation}</p>
              )}
            </blockquote>
          )}

          <Divider />

          <div className="prose-mm font-serif">
            <MDXRemote source={a.content} />
          </div>

          <div className="mt-10">
            <ShareLinks title={f.title} url={url} />
          </div>

          {f.author && (
            <aside className="mt-10 rounded-2xl border border-ink/[0.06] bg-paper-warm p-6">
              <p className="eyebrow">About the author</p>
              <p className="display mt-2 text-xl text-ink">{f.author}</p>
              {f.authorRole && <p className="text-sm text-ink-faint">{f.authorRole}</p>}
              {f.authorBio && <p className="mt-3 text-sm leading-relaxed text-ink-soft">{f.authorBio}</p>}
              {byAuthor > 0 && (
                <Link
                  href={`/articles?author=${encodeURIComponent(f.author)}`}
                  className="mt-3 inline-block text-sm font-semibold text-saffron hover:underline"
                >
                  More by {f.author} →
                </Link>
              )}
            </aside>
          )}
        </div>

        {related.length > 0 && (
          <section className="mx-auto mt-16 max-w-6xl">
            <p className="eyebrow">Continue reading</p>
            <ul className="mt-4 grid gap-6 sm:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link
                    href={`/articles/${r.slug}`}
                    className="group block rounded-2xl border border-ink/[0.06] p-5 transition-colors hover:border-saffron/20"
                  >
                    <p className="eyebrow">{r.frontmatter.category ?? "Article"}</p>
                    <p className="display mt-2 text-lg text-ink group-hover:text-saffron">
                      {r.frontmatter.title}
                    </p>
                    <p className="mt-2 text-xs text-ink-faint">{r.readingMinutes} min read</p>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>

      <Footer />
    </main>
  );
}
