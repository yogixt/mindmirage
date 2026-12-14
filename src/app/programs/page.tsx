import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CourseCard from "@/components/CourseCard";
import EditorialHeader from "@/components/EditorialHeader";
import { COURSES, SESSION_COURSES, BOOK_SETS, CONSULTATION_PRODUCTS, WORKSHOPS, type Course } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Indian Philosophy & Yoga Courses Online, Mind Mirage | Rishikesh",
  description:
    "Online courses in Advaita Vedanta, Yoga Sutras, Bhagavad Gita, Meditation, Sanskrit, Buddhism, Jyotish & more. Self paced & live Zoom classes with Acharya Bhagyashree Joshi Ji at Advaita Sadhana Kutir, Rishikesh.",
  keywords: [
    "Advaita Vedanta course online",
    "Yoga Sutras online course India",
    "Bhagavad Gita classes Rishikesh",
    "Meditation course online",
    "Sanskrit learning online",
    "Indian philosophy courses",
    "Vedanta teacher online",
    "spiritual courses India",
    "Jyotish course online",
    "Lalita Sahasranama classes",
    "Buddhism philosophy course",
    "Sankhya Darshan course",
    "Yoga teacher training Rishikesh",
    "ashram courses India",
    "Guru Shishya Parampara courses",
  ],
  alternates: { canonical: "https://mindmirageindia.com/programs" },
  openGraph: {
    title: "Indian Philosophy & Yoga Courses, Mind Mirage | Rishikesh",
    description:
      "Study Advaita Vedanta, Yoga Sutras, Bhagavad Gita & more, self paced & live Zoom courses in the Guru Shishya tradition.",
    url: "https://mindmirageindia.com/programs",
    siteName: "Mind Mirage",
    type: "website",
    images: [{ url: "https://mindmirageindia.com/og-programs.jpg", width: 1200, height: 630 }],
  },
};

const TABS = [
  { href: "#top", label: "All" },
  { href: "#live", label: "Live Courses" },
  { href: "#recorded", label: "Recorded Courses" },
  { href: "#personal", label: "Personal Classes" },
  { href: "#workshops", label: "Workshops" },
  { href: "#consultations", label: "Consultations" },
];

const bySlug = (slug: string) => COURSES.find((c) => c.slug === slug)!;

const LIVE = ["bhagavad-gita", "advaita-vedanta", "lalita-for-women", "jyotisha"].map(bySlug);

/* Sānkhya + Yoga Sūtras is still one purchasable course; it shows as two
   cards, and the Yoga Sūtras card lands on the same course page. */
const sankhya = bySlug("sankhya-darshan");
const RECORDED: Course[] = [
  {
    ...sankhya,
    title: "Sānkhya Darśan",
    deva: "सांख्य दर्शन",
    excerpt:
      "The oldest enumerative philosophy of India: the twenty-five tattvas, Puruṣa and Prakṛti, and the three guṇas, studied at your own pace.",
  },
  {
    ...sankhya,
    slug: "yoga-sutras",
    title: "Yoga Sūtras of Patañjali",
    deva: "योगसूत्राणि",
    tradition: "Patañjali's Yoga",
    excerpt:
      "The 196 sūtras of Maharṣi Patañjali, from the nature of the mind to kaivalya, unfolded sūtra by sūtra in the traditional way.",
  },
  bySlug("ayurveda"),
  bySlug("buddhism"),
];

const sessions = (slug: string) => SESSION_COURSES.find((c) => c.slug === `1on1-${slug}`)!;
const PERSONAL = [
  sessions("pranayama"),
  sessions("asanas"),
  bySlug("meditation"),
  sessions("shatkarma"),
  bySlug("yoga-therapy"),
];

const CONSULTATION_TYPES = [
  ["Spiritual Consultation", "a private conversation with Guruji on questions of sādhanā, scripture, and life."],
  ["Jyotiṣa Consultation", "a reading of your birth chart as a mirror of tendencies and possibilities, not a fixed fate."],
  ["Pre- & Post-natal Consultation", "guidance in yogic practice, routine and Āyurvedic living during and after pregnancy, alongside your medical care."],
] as const;

function Grid({ courses }: { courses: Course[] }) {
  return (
    <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {courses.map((c, i) => (
        <CourseCard key={c.slug} course={c} index={i} />
      ))}
    </div>
  );
}

export default function ProgramsPage() {
  return (
    <main id="top" className="bg-paper">
      <Navbar variant="solid" />
      <PageHero
        eyebrow="Offerings · स्वाध्याय"
        deva="कार्यक्रम"
        title={
          <>
            Our <span className="italic text-saffron">offerings.</span>
          </>
        }
        description={
          <>
            Live courses with the Guru, recorded courses for self-study, personal classes,
            workshops and consultations, each held in the gurukulam rhythm.
          </>
        }
      />

      {/* Section tabs */}
      <nav
        aria-label="Offerings sections"
        className="sticky top-[60px] z-30 border-y border-ink/5 bg-paper/90 px-6 py-3 backdrop-blur-lg sm:top-[68px]"
      >
        <div className="mx-auto flex max-w-6xl gap-2 overflow-x-auto">
          {TABS.map((t) => (
            <a
              key={t.href}
              href={t.href}
              className="shrink-0 rounded-full border border-ink/10 px-4 py-1.5 text-xs font-semibold text-ink-soft transition-colors hover:border-saffron hover:text-saffron"
            >
              {t.label}
            </a>
          ))}
        </div>
      </nav>

      <section id="live" className="scroll-mt-32 px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <EditorialHeader
            eyebrow="Guru Mukha · गुरुमुख · Live courses"
            title={
              <>
                From the <span className="italic text-ink-soft">Guru&apos;s lips.</span>
              </>
            }
            subtitle="Studied together, live on Zoom, with the warmth and direct answers of the Guru-Śiṣya Paramparā."
          />
          <Grid courses={LIVE} />
        </div>
      </section>

      <section id="recorded" className="scroll-mt-32 bg-paper-warm px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <EditorialHeader
            eyebrow="Svādhyāya · स्वाध्याय · Recorded courses"
            title={
              <>
                Studied at your <span className="italic text-ink-soft">own pace.</span>
              </>
            }
            subtitle="Recorded classes for self-paced study. Each lesson opens as you complete the last."
          />
          <Grid courses={RECORDED} />
        </div>
      </section>

      <section id="personal" className="scroll-mt-32 px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <EditorialHeader
            eyebrow="Personal classes · one-on-one"
            title={
              <>
                One teacher, <span className="italic text-ink-soft">one student.</span>
              </>
            }
            subtitle="Some practices are best learned in the quiet attention of one teacher and one student. Personal classes are shaped around your body, your breath, and the stage of your sādhanā — online, or in person at the Kuṭīr."
          />
          <Grid courses={PERSONAL} />
        </div>
      </section>

      <section id="workshops" className="scroll-mt-32 bg-paper-warm px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <EditorialHeader
            eyebrow="Workshops & webinars"
            title={
              <>
                In rhythm with the <span className="italic text-ink-soft">Vedic calendar.</span>
              </>
            }
            subtitle="Held in rhythm with the Vedic calendar: on festivals, tithis and seasonal turning points, as short, focused gatherings around one text, practice, or observance."
          />
          {WORKSHOPS.length === 0 ? (
            <p className="mt-6 rounded-2xl border border-dashed border-ink/15 px-6 py-8 text-center text-sm text-ink-soft">
              The next gathering will be announced here. Join the mailing list to hear first.
            </p>
          ) : (
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {WORKSHOPS.map((w) => (
                <li key={w.title}>
                  <Link href={w.href} className="block h-full rounded-2xl border border-ink/[0.06] bg-paper p-6 hover:border-saffron/20">
                    <div className="flex items-center justify-between">
                      <span className="eyebrow">{w.date}</span>
                      <span className="rounded-full border border-saffron/25 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-saffron">
                        {w.mode}
                      </span>
                    </div>
                    <p className="display mt-4 text-xl text-ink">{w.title}</p>
                    <p className="mt-2 text-sm leading-relaxed text-ink-soft">{w.description}</p>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      <section id="consultations" className="scroll-mt-32 px-6 py-10">
        <div className="mx-auto max-w-6xl">
          <EditorialHeader
            eyebrow="Consultations · with Guruji"
            title={
              <>
                A private <span className="italic text-ink-soft">conversation.</span>
              </>
            }
            subtitle="Single sessions and multi-session packs, online or at the Kuṭīr."
          />
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {CONSULTATION_TYPES.map(([name, line]) => (
              <li key={name} className="rounded-2xl border border-ink/[0.06] bg-paper-warm p-5">
                <p className="display text-lg text-ink">{name}</p>
                <p className="mt-1 text-sm leading-relaxed text-ink-soft">{line}</p>
              </li>
            ))}
          </ul>
          <Link
            href="/consultation"
            className="mt-5 inline-block rounded-full bg-saffron px-6 py-2.5 text-sm font-semibold text-paper transition-transform hover:scale-[1.03]"
          >
            Book a consultation →
          </Link>
          <Grid courses={CONSULTATION_PRODUCTS} />
        </div>
      </section>

      {/* Booklist CTA */}
      <section className="px-6 pb-10">
        <div className="mx-auto max-w-6xl">
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="flex flex-col justify-center rounded-2xl border border-ink/[0.06] bg-paper-warm p-6 sm:p-8">
              <p className="eyebrow">Also in our offerings</p>
              <h2 className="display mt-3 text-xl text-ink sm:text-2xl">
                The Booklist, primary texts from the ashram
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                Three curated sets, Beginner, Intermediate, Advanced. Selected by
                Acharya Ji to support your sādhanā at every stage.
              </p>
              <Link
                href="/books"
                className="mt-4 w-fit rounded-full bg-saffron px-6 py-2.5 text-sm font-semibold text-paper transition-transform hover:scale-[1.03]"
              >
                Browse the booklist →
              </Link>
            </div>
            <div className="grid gap-3">
              {BOOK_SETS.map((b) => (
                <Link
                  key={b.slug}
                  href="/books"
                  className="group flex items-center justify-between rounded-xl border border-ink/[0.06] bg-paper p-4 transition-all hover:border-saffron/15"
                >
                  <div>
                    <p className="deva text-base text-ink">{b.deva}</p>
                    <p className="display text-base text-ink">{b.title}</p>
                  </div>
                  <span className="display text-lg text-ink">
                    ₹{b.priceINR.toLocaleString("en-IN")}
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
