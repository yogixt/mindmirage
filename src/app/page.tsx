import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";
import VideoHero from "@/components/VideoHero";
import FooterHero from "@/components/FooterHero";
import GurujiFrame from "@/components/GurujiFrame";
import KutirGallery from "@/components/KutirGallery";
import Divider from "@/components/Divider";

import EditorialHeader from "@/components/EditorialHeader";
import { SANSKRIT, THREE_PATHS, UPCOMING, GALLERY } from "@/lib/constants";
import { JsonLd } from "@/components/JsonLd";

export const metadata = {
  title: "Mind Mirage, Advaita Vedanta, Yoga & Indian Philosophy Courses | Rishikesh",
  description:
    "Study Advaita Vedanta, Yoga Sutras, Bhagavad Gita, Meditation & Sanskrit with Acharya Bhagyashree Joshi Ji at Advaita Sadhana Kutir, Rishikesh. Self paced & live Zoom courses in the gurukulam tradition.",
  keywords: [
    "Advaita Vedanta courses",
    "Yoga Sutras online course",
    "Bhagavad Gita classes",
    "Meditation course Rishikesh",
    "Sanskrit learning online",
    "Indian philosophy courses",
    "Adi Shankaracharya lineage",
    "Vedanta teacher Rishikesh",
    "spiritual courses India",
    "Guru Shishya Parampara",
    "Self realization course",
    "Jnana Yoga",
    "Karma Yoga",
    "Bhakti Yoga",
    "Jyotish course",
    "Lalita Sahasranama",
    "Buddhism course online",
    "Sankhya philosophy",
    "Yoga teacher training India",
    "ashram courses Rishikesh",
  ],
  alternates: { canonical: "https://mindmirageindia.com" },
  openGraph: {
    title: "Mind Mirage, Step out of the Mind Matrix",
    description:
      "Advaita Vedanta, Yoga Sutras, Bhagavad Gita & Meditation courses from Rishikesh, taught in the living Guru Shishya tradition.",
    url: "https://mindmirageindia.com",
    siteName: "Mind Mirage",
    locale: "en_IN",
    type: "website",
    images: [{ url: "https://mindmirageindia.com/og-home.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mind Mirage, Advaita Vedanta & Yoga Courses | Rishikesh",
    description: "Study Indian philosophy in the Guru Shishya tradition. Self paced & live courses.",
    images: ["https://mindmirageindia.com/og-home.jpg"],
  },
};

export default function HomePage() {
  const upcoming = UPCOMING.filter((u) => u.active);
  return (
    <>
      <JsonLd />
      <main className="overflow-hidden">
        <Navbar />

        {/* ──────────  1. CINEMATIC HERO  ────────── */}
        <section className="relative min-h-screen w-full overflow-hidden bg-paper">
          <VideoHero fullBleed poster="/hero-poster.jpg" />
          <div
            className="relative z-10 flex min-h-screen flex-col items-center justify-center px-6 text-center"
            style={{ paddingTop: "8rem", paddingBottom: "6rem" }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/brand/mind-mirage-symbol.svg"
              alt=""
              width={56}
              height={56}
              className="animate-fade-rise mx-auto size-14"
            />
            <p className="eyebrow animate-fade-rise mt-4">
              Mind Mirage · Rishikesh · est. {new Date().getFullYear() - 4}
            </p>

            <p className="deva animate-fade-rise mt-6 text-3xl text-ink sm:text-4xl">
              {SANSKRIT.mahavakya.deva}
            </p>

            <h1
              className="display animate-fade-rise-delay mt-6 max-w-7xl text-5xl text-ink sm:text-7xl md:text-8xl"
              style={{ lineHeight: "0.95", letterSpacing: "-2.46px" }}
            >
              Beyond the mind,
              <br />
              <span className="italic text-saffron">the seer</span> remains.
            </h1>

            <div className="animate-fade-rise-delay-2 mt-6 mb-2">
              <Divider />
            </div>

            <div className="animate-fade-rise-delay-3 mt-5">
              <Link
                href="#paths"
                className="text-xs uppercase tracking-[0.25em] text-ink-faint transition-colors hover:text-ink"
              >
                ↓ scroll
              </Link>
            </div>
          </div>
        </section>

        {/* ──────────  2. UPCOMING AT THE KUṬĪR  ────────── */}
        {upcoming.length > 0 && (
          <section className="bg-paper px-6 py-12 sm:py-16">
            <div className="mx-auto max-w-6xl">
              <p className="deva text-lg text-gold">आगामी</p>
              <h2 className="display mt-1 text-3xl text-ink sm:text-4xl">Upcoming at the Kuṭīr</h2>
              <ul
                className={`mt-8 grid gap-6 ${
                  upcoming.length > 1
                    ? "snap-x snap-mandatory auto-cols-[min(88%,640px)] grid-flow-col overflow-x-auto pb-4"
                    : ""
                }`}
              >
                {upcoming.map((u) => (
                  <li
                    key={u.title}
                    className="grid snap-start overflow-hidden rounded-3xl border border-ink/[0.06] bg-paper-warm md:grid-cols-[minmax(0,320px)_1fr]"
                  >
                    <div className="relative aspect-[4/5] md:aspect-auto">
                      <Image src={u.poster} alt={u.posterAlt} fill sizes="(min-width: 768px) 320px, 90vw" className="object-cover" />
                    </div>
                    <div className="flex flex-col justify-center p-6 sm:p-10">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full border border-saffron/25 bg-saffron/[0.06] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-saffron">
                          {u.mode}
                        </span>
                        <span className="eyebrow">{u.startDate}</span>
                      </div>
                      {u.deva && <p className="deva mt-5 text-2xl text-ink">{u.deva}</p>}
                      <h3 className="display mt-1 text-3xl text-ink">{u.title}</h3>
                      <p className="mt-3 text-base leading-relaxed text-ink-soft">{u.description}</p>
                      <Link
                        href={u.href}
                        className="mt-6 w-fit rounded-full bg-saffron px-7 py-3 text-sm font-semibold text-paper transition-transform hover:scale-[1.03]"
                      >
                        {u.cta ?? "Reserve your place →"}
                      </Link>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        )}

        {/* ──────────  3. THREE PATHS  ────────── */}
        <section id="paths" className="relative overflow-hidden bg-paper py-12 px-6 sm:py-16">
          <div className="mx-auto max-w-6xl">
            <EditorialHeader
              eyebrow="Three paths · one journey"
              title={
                <>
                  Choose the rhythm{" "}
                  <span className="italic text-saffron">that finds you.</span>
                </>
              }
              subtitle="Each path, Yoga, Vedānta, Sanskrit, is held in the gurukulam rhythm: one lesson at a time, an assignment by hand."
            />

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {THREE_PATHS.map((p, i) => (
                <Link
                  key={p.iast}
                  href={p.href}
                  className="group relative flex flex-col overflow-hidden rounded-2xl border border-ink/[0.06] bg-paper p-6 transition-all duration-500 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_24px_80px_-32px_rgba(100,22,28,0.18)]"
                >
                  <div className="flex items-center justify-between">
                    <span className="display text-4xl text-ink/[0.08] transition-colors duration-500 group-hover:text-gold/40">
                      0{i + 1}
                    </span>
                    <span className="rounded-full border border-saffron/25 bg-saffron/[0.06] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-saffron">
                      {p.mode}
                    </span>
                  </div>

                  <h3 className="display mt-6 text-2xl text-ink">{p.en}</h3>
                  <p className="mt-1 text-base text-ink-soft">
                    <span className="deva">{p.deva}</span>
                    <span className="sanskrit-italic"> · {p.iast}</span>
                  </p>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-soft">
                    {p.description}
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-saffron transition-transform duration-500 group-hover:translate-x-1">
                    Begin this path →
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ──────────  4. ABOUT MIND MIRAGE  ────────── */}
        <section className="relative overflow-hidden bg-paper-warm px-6 py-16 sm:py-24">
          <Image
            src="/hero-poster.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-[0.07]"
          />
          <div className="relative mx-auto max-w-3xl text-center">
            <p className="eyebrow">
              <span className="deva normal-case tracking-normal">मन का दर्पण</span> · Mind Mirage
            </p>
            <h2 className="display mt-4 text-4xl text-ink sm:text-5xl" style={{ letterSpacing: "-0.02em" }}>
              A mirror held up <span className="italic text-saffron">to the mind.</span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-ink-soft sm:text-xl">
              Mind Mirage is an initiative by women, for women — a space where the scriptural wisdom
              of Bhārata is studied, contemplated and lived. Rooted in Guru-Śiṣya Paramparā and
              grounded in the classical texts, we exist so that every woman who seeks this knowledge
              may find a teacher, a community, and a path home to herself.
            </p>
            <Link
              href="/about-us"
              className="mt-8 inline-block text-sm font-semibold text-saffron underline-offset-4 hover:underline"
            >
              Read our story →
            </Link>
          </div>
        </section>

        {/* ──────────  5. GURUJI  ────────── */}
        <section className="bg-paper px-6 py-16 sm:py-20">
          <div className="mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-[260px_1fr]">
            <GurujiFrame />
            <div>
              <p className="eyebrow">
                Our Guru · <span className="deva normal-case tracking-normal">गुरु</span>
              </p>
              <h2 className="display mt-3 text-4xl text-ink sm:text-5xl" style={{ letterSpacing: "-0.02em" }}>
                Acharya Dr. Bhagyashree <span className="italic text-saffron">Joshi Ji</span>
              </h2>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
                A teacher in the Advaita lineage of Adi Shankarācārya, weaving Yoga, Vedānta, and
                Sanskrit into the contemporary sādhak&apos;s life, in the warmth of the Guru-Śiṣya
                Paramparā.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link
                  href="/about-us#guruji"
                  className="rounded-full bg-saffron px-7 py-3 text-sm font-semibold text-paper transition-transform hover:scale-[1.03]"
                >
                  Know more →
                </Link>
                <Link
                  href="/sit-with-guruji"
                  className="rounded-full border border-ink/20 px-7 py-3 text-sm text-ink transition-colors hover:border-saffron hover:text-saffron"
                >
                  Sit with her →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* ──────────  6. LIFE AT THE KUṬĪR  ────────── */}
        {GALLERY.length >= 3 && (
          <section className="bg-paper-warm px-6 py-16 sm:py-20">
            <div className="mx-auto max-w-6xl">
              <h2 className="display text-3xl text-ink sm:text-4xl">Life at the Kuṭīr</h2>
              <p className="mt-2 text-base text-ink-soft">
                Moments of study, practice and satsaṅga from Advaita Sādhanā Kuṭīr, Rishikesh.
              </p>
              <div className="mt-8">
                <KutirGallery tiles={GALLERY} />
              </div>
            </div>
          </section>
        )}

        {/* ──────────  7. VIDEO-BG FOOTER  ────────── */}
        <FooterHero />
      </main>
    </>
  );
}
