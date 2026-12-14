import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import LineageTree from "@/components/LineageTree";
import SanskritVerse from "@/components/SanskritVerse";
import Divider from "@/components/Divider";
import Link from "next/link";
import GurujiFrame from "@/components/GurujiFrame";
import { SANSKRIT, SITE, TEAM } from "@/lib/constants";

export const metadata: Metadata = {
  title: "About Mind Mirage, Advaita Sadhana Kutir, Rishikesh",
  description:
    "Mind Mirage is a contemplative learning space at Advaita Sadhana Kutir, Rishikesh, teaching Advaita Vedanta, Yoga Sutras, Bhagavad Gita & Sanskrit in the living Guru Shishya tradition of Adi Shankaracharya.",
  keywords: [
    "Advaita Sadhana Kutir",
    "Rishikesh ashram",
    "Adi Shankaracharya lineage",
    "Acharya Bhagyashree Joshi",
    "Vedanta teacher Rishikesh",
    "Yoga philosophy India",
    "Guru Shishya Parampara",
  ],
  alternates: { canonical: "https://mindmirageindia.com/about-us" },
  openGraph: {
    title: "About Mind Mirage, Advaita Sadhana Kutir, Rishikesh",
    description: "A contemplative learning space rooted in the Advaita tradition of Adi Shankaracharya.",
    url: "https://mindmirageindia.com/about-us",
    siteName: "Mind Mirage",
    type: "website",
    images: [{ url: "https://mindmirageindia.com/og-about.jpg", width: 1200, height: 630 }],
  },
};

function Block({ id, eyebrow, children }: { id?: string; eyebrow: string; children: React.ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28 px-6 py-14 sm:py-16">
      <div className="mx-auto max-w-3xl">
        <div className="flex items-center gap-3">
          <div className="h-px w-10 bg-gold" />
          <p className="eyebrow text-saffron">{eyebrow}</p>
        </div>
        <div className="mt-6 space-y-5 text-lg leading-relaxed text-ink">{children}</div>
      </div>
    </section>
  );
}

export default function AboutPage() {
  return (
    <main className="bg-paper">
      <Navbar variant="solid" />
      <PageHero
        eyebrow="About Mind Mirage"
        deva="मन का दर्पण"
        title={
          <>
            About <span className="italic text-saffron">Mind Mirage.</span>
          </>
        }
        description={<>मन का दर्पण — the mirror of the mind</>}
      />

      <Block eyebrow="What Mind Mirage stands for">
        <p>
          The name holds our purpose. The mind, the tradition teaches, is a mirror: when it is
          restless, it shows us a mirage — a world of fear, craving and confusion that seems real
          but is not the truth. When it is made still and clear through study, practice and grace,
          the same mirror reflects what has always been there: the Self.
        </p>
        <p>
          Mind Mirage exists to help that mirror become clear. We are a place of svādhyāya — of
          study, reflection and practice — rooted in the scriptures of Bhārata and the living
          transmission of Guru-Śiṣya Paramparā.
        </p>
      </Block>

      <div className="bg-paper-warm">
        <Block eyebrow="By women, for women">
          <p>
            Mind Mirage is an initiative by women, for women. It was founded by a woman, it is run
            by women sādhikās, and it is built for the woman who has long felt drawn to the
            scriptures but has not always found a place made for her within them.
          </p>
          <p>
            Our tradition remembers Gārgī, Maitreyī, Lopāmudrā and the Brahmavādinīs of the
            Upaniṣadic age — women who questioned, debated and taught the highest knowledge. Mind
            Mirage is an offering in their memory: a safe, respectful and serious space where women
            may study the śāstras, ask their questions without hesitation, and in time carry this
            knowledge forward as teachers themselves.
          </p>
        </Block>
      </div>

      <Block eyebrow="Making Bhāratīya scriptural knowledge accessible">
        <p>
          The wisdom of the Bhagavad Gītā, the Upaniṣads, the darśanas, Yoga and Āyurveda belongs
          to everyone who sincerely seeks it. Yet for many women, distance, language, time and
          circumstance have kept these texts out of reach.
        </p>
        <p>
          We teach the original texts, in their traditional framing, with every verse explained
          clearly in a language the student understands. Classes are offered live and recorded,
          online and at the Kuṭīr in Rishikesh, so that a woman can study from wherever her life
          has placed her. No prior Sanskrit is needed, and no seeker is turned away for where she
          begins. What is asked is sincerity.
        </p>
      </Block>

      <section className="bg-paper-warm px-6 py-14 sm:py-16">
        <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2">
          <div>
            <p className="eyebrow text-saffron">Our vision</p>
            <p className="display mt-4 text-2xl leading-snug text-ink sm:text-3xl">
              We envision a generation of women who know the scriptures of Bhārata first-hand — who
              have read them, contemplated them and lived them — and who carry that knowledge into
              their homes, their work and their communities.
            </p>
          </div>
          <div>
            <p className="eyebrow text-saffron">Our purpose</p>
            <ul className="mt-4 space-y-4 text-base leading-relaxed text-ink">
              {[
                "To preserve and transmit the scriptural and contemplative knowledge of Bhārata with fidelity to its classical sources.",
                "To make that knowledge accessible to women everywhere, whatever their background, language or stage of life.",
                "To nurture women as students, practitioners, and in time as teachers and scholars of the tradition.",
                "To keep learning rooted in practice, so that knowledge becomes sādhanā, and sādhanā becomes a way of living.",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rotate-45 bg-gold" />
                  {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ──────────  GURUJI  ────────── */}
      <section id="guruji" className="scroll-mt-28 px-6 py-14 sm:py-16">
        <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-[260px_1fr]">
          <GurujiFrame />
          <div>
            <p className="eyebrow text-saffron">Our Guru · गुरु</p>
            <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">{SITE.founder}</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              A teacher in the Advaita lineage of Adi Shankarācārya, weaving Yoga, Vedānta and
              Sanskrit into the contemporary sādhak&apos;s life, in the warmth of the Guru-Śiṣya
              Paramparā. She founded Mind Mirage at Advaita Sādhanā Kuṭīr, Rishikesh.
            </p>
            <Link
              href="/sit-with-guruji"
              className="mt-6 inline-block rounded-full bg-saffron px-7 py-3 text-sm font-semibold text-paper transition-transform hover:scale-[1.03]"
            >
              Sit with her →
            </Link>
          </div>
        </div>
      </section>

      {/* ──────────  TEAM  ────────── */}
      <section id="team" className="scroll-mt-28 bg-paper-warm px-6 py-14 sm:py-16">
        <div className="mx-auto max-w-5xl">
          <p className="eyebrow text-saffron">Team</p>
          <h2 className="display mt-3 text-3xl text-ink sm:text-4xl">
            The sādhikās who <span className="italic text-ink-soft">hold this space.</span>
          </h2>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-ink-soft">
            Mind Mirage is carried by a small circle of women — teachers, students and volunteers —
            each walking this path herself, each offering what she has received in her own area of
            depth.
          </p>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {TEAM.map((m) => (
              <li key={m.name} className="rounded-2xl border border-ink/[0.06] bg-paper p-6">
                {m.photo && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={m.photo} alt={m.name} className="mb-4 size-20 rounded-full object-cover" />
                )}
                <p className="display text-xl text-ink">{m.name}</p>
                <p className="text-xs font-semibold uppercase tracking-wider text-saffron">{m.role}</p>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">{m.contribution}</p>
                {m.bio && <p className="mt-2 text-sm leading-relaxed text-ink-soft">{m.bio}</p>}
                {m.quote && <p className="sanskrit-italic mt-3 text-sm text-ink">“{m.quote}”</p>}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ──────────  TRADITION  ────────── */}
      <section className="bg-paper-warm px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="flex items-center gap-3">
            <div className="h-px w-10 bg-saffron" />
            <p className="eyebrow text-saffron">Tradition</p>
          </div>
          <div className="mt-6">
            <SanskritVerse
              deva={SANSKRIT.shankara.deva}
              en={SANSKRIT.shankara.en}
              citation={SANSKRIT.shankara.ref}
              align="left"
            />
          </div>
          <p className="mt-6 text-base leading-relaxed text-ink sm:text-lg">
            {SITE.tradition}.
          </p>
        </div>
      </section>

      <Divider />

      {/* ──────────  PARAMPARĀ  ────────── */}
      <section className="bg-paper-warm border-y border-ink/[0.04] px-6 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl text-center">
          <p className="eyebrow">Paramparā · the unbroken line</p>
          <h2
            className="display mt-4 text-3xl text-ink sm:text-5xl lg:text-6xl"
            style={{ lineHeight: "1.0", letterSpacing: "-0.02em" }}
          >
            How the teaching reaches{" "}
            <span className="italic text-ink-soft">you.</span>
          </h2>
        </div>
        <div className="mx-auto mt-10 max-w-4xl rounded-2xl border border-ink/10 bg-paper p-6 sm:p-8">
          <LineageTree />
        </div>
      </section>

      <Footer />
    </main>
  );
}
