import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

const CONTENT_ROOT = path.join(process.cwd(), "src", "content");

export type MDXEntry<T extends Record<string, unknown> = Record<string, unknown>> = {
  slug: string;
  frontmatter: T;
  content: string;
};

function ensureDir(dir: string) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

export function listMDX<T extends Record<string, unknown>>(
  collection: string,
): MDXEntry<T>[] {
  const dir = path.join(CONTENT_ROOT, collection);
  ensureDir(dir);
  const files = fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));
  return files
    .map((file) => readMDX<T>(collection, file.replace(/\.(mdx|md)$/, "")))
    .filter((e): e is MDXEntry<T> => e !== null);
}

export function readMDX<T extends Record<string, unknown>>(
  collection: string,
  slug: string,
): MDXEntry<T> | null {
  const dir = path.join(CONTENT_ROOT, collection);
  const tryPaths = [
    path.join(dir, `${slug}.mdx`),
    path.join(dir, `${slug}.md`),
  ];
  const filepath = tryPaths.find((p) => fs.existsSync(p));
  if (!filepath) return null;
  const raw = fs.readFileSync(filepath, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    frontmatter: data as T,
    content,
  };
}

export const ARTICLE_CATEGORIES = [
  "Scripture",
  "Yoga",
  "Āyurveda",
  "Jyotiṣa",
  "Women in the Tradition",
  "Reflections",
] as const;

export type ArticleFrontmatter = {
  title: string;
  date: string;
  author?: string;
  /** e.g. "Intern, 2026" */
  authorRole?: string;
  authorBio?: string;
  authorPhoto?: string;
  category?: (typeof ARTICLE_CATEGORIES)[number];
  /** Only "published" (or no status, for older posts) appears on the site.
     Interns commit drafts; the editor or Guruji sets "published". */
  status?: "draft" | "review" | "published";
  reviewedBy?: string;
  tags?: string[];
  excerpt?: string;
  image?: string;
  imageAlt?: string;
  sanskrit?: string;
  translation?: string;
};

export type Article = MDXEntry<ArticleFrontmatter> & { readingMinutes: number };

export function listArticles(): Article[] {
  return listMDX<ArticleFrontmatter>("articles")
    .filter((a) => (a.frontmatter.status ?? "published") === "published")
    .map(withReadingTime)
    .sort(
      (a, b) =>
        new Date(b.frontmatter.date).getTime() - new Date(a.frontmatter.date).getTime(),
    );
}

export function readArticle(slug: string): Article | null {
  const a = readMDX<ArticleFrontmatter>("articles", slug);
  if (!a || (a.frontmatter.status ?? "published") !== "published") return null;
  return withReadingTime(a);
}

function withReadingTime(a: MDXEntry<ArticleFrontmatter>): Article {
  const words = a.content.split(/\s+/).filter(Boolean).length;
  return { ...a, readingMinutes: Math.max(1, Math.round(words / 200)) };
}
