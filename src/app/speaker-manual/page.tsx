import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CursorGlow } from "@/components/CursorGlow";
import { SocialLinks } from "@/components/SocialLinks";

export const metadata: Metadata = {
  title: "Speaker Manual | Dev-o-lution 2027",
  description:
    "Session formats, conference tracks and speaker benefits for Dev-o-lution 2027 by GDG DAU.",
};

const BLUE = "#4285f4";
const RED = "#ea4335";
const YELLOW = "#fbbc05";
const GREEN = "#34a853";
const GOOGLE = [BLUE, RED, YELLOW, GREEN];

const NAV = [
  { label: "Formats", href: "#formats" },
  { label: "Tracks", href: "#tracks" },
  { label: "Benefits", href: "#benefits" },
];

const AUDIENCE = [
  "Aspiring Developers & Engineers",
  "Tech Innovators & Designers",
  "ML/AI Enthusiasts",
  "Data Scientists & Analysts",
  "Startup Founders & Entrepreneurs",
  "Technology Leaders",
];

// Length of the time axis the session bars are drawn on, in minutes
const AXIS = 120;
const TICKS = [0, 30, 60, 90, 120];

const FORMATS = [
  {
    name: "Keynote Talks",
    min: 30,
    max: 45,
    color: BLUE,
    text: "Share your groundbreaking work and vision with the community.",
  },
  {
    name: "Technical Workshops",
    min: 90,
    max: 120,
    color: GREEN,
    text: "Lead an immersive, hands-on session sharing your specialized expertise.",
  },
];

const TRACKS = [
  { name: "AI/ML & GenAI", about: "Artificial Intelligence & Machine Learning" },
  { name: "Web3 & Blockchain", about: "Decentralized Technologies" },
  { name: "Cloud & DevOps", about: "Infrastructure & Operations" },
  { name: "Mobile & Web", about: "Application Development" },
  { name: "Data Engineering", about: "Data Architecture & Analytics" },
  { name: "Cyber Security", about: "Security & Privacy" },
  { name: "Startup & Innovation", about: "Entrepreneurship & Product Development" },
];

const BENEFITS = [
  {
    title: "Industry Recognition",
    text: "Position yourself as a thought leader in your domain and expand your professional influence.",
  },
  {
    title: "Elite Network Access",
    text: "Connect with top-tier speakers, innovators, and decision-makers from leading organizations.",
  },
  {
    title: "Platform Amplification",
    text: "Leverage our extensive community reach to amplify your message and personal brand.",
  },
];

const H2 = "text-3xl font-extrabold tracking-tight sm:text-4xl";

export default function SpeakerManual() {
  return (
    <div className="relative isolate flex-1 text-white">
      {/* fixed backdrop, so the glass has colour behind it at every scroll position */}
      <div aria-hidden className="aurora grain fixed inset-0 -z-10 overflow-hidden">
        <CursorGlow />
      </div>

      <header className="sticky top-0 z-20 px-4 pt-4">
        <nav
          aria-label="Speaker manual"
          className="liquid mx-auto flex h-14 max-w-5xl items-center justify-between rounded-full pl-5 pr-2"
        >
          <Link href="/" aria-label="Dev-o-lution home">
            <Image
              src="/dev_logo_cropped.png"
              alt=""
              width={1875}
              height={320}
              className="h-5 w-auto invert sm:h-6"
            />
          </Link>
          <ul className="flex text-sm font-medium sm:text-base">
            {NAV.map(({ label, href }) => (
              <li key={href} className="max-sm:hidden">
                <a
                  href={href}
                  className="block rounded-full px-4 py-2 text-white/85 transition-colors hover:bg-white/10 hover:text-white"
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="mx-auto flex max-w-5xl flex-col gap-24 px-4 pb-20 sm:gap-32">
        <section className="flex min-h-[70dvh] flex-col items-center justify-center pt-12 text-center">
          <h1 className="max-w-4xl text-balance text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">
            Share your expertise at Dev-o-lution
          </h1>
          <p className="mt-5 text-4xl font-extrabold tracking-wider text-[#d8b52c] sm:text-5xl">
            2027
          </p>
          <p className="mt-6 max-w-xl text-balance text-lg text-white/85 sm:text-2xl">
            Inspire 500+ developers and shape the future of technology
          </p>
        </section>

        <section className="liquid grid gap-6 rounded-[2rem] p-6 sm:p-10 md:grid-cols-[2fr_3fr] md:gap-12">
          <h2 className={H2}>Your expertise matters</h2>
          <div className="space-y-4 text-lg leading-relaxed text-white/85">
            <p>
              Dev-o-lution 2027 is seeking exceptional speakers like you to inspire,
              educate, and lead our community of 500+ developers and technologists.
            </p>
            <p>
              As an industry expert, your unique insights and experiences will shape
              the future of technology in Gandhinagar and beyond. We invite you to
              share your groundbreaking work, innovative solutions, and vision for
              the tech landscape.
            </p>
          </div>
        </section>

        <section className="text-center">
          <h2 className={H2}>Your audience</h2>
          <p className="mt-3 text-lg text-white/80">
            You&apos;ll be presenting to an eager audience of passionate
            technologists, including:
          </p>
          <ul className="mx-auto mt-8 flex max-w-3xl flex-wrap justify-center gap-3">
            {AUDIENCE.map((who, i) => (
              <li
                key={who}
                className="liquid flex items-center gap-3 rounded-full px-5 py-3 font-medium sm:text-lg"
              >
                <span
                  aria-hidden
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ background: GOOGLE[i % GOOGLE.length] }}
                />
                {who}
              </li>
            ))}
          </ul>
        </section>

        <section id="formats" className="scroll-mt-24">
          <h2 className={H2}>Session formats</h2>
          <div className="liquid mt-8 rounded-[2rem] p-6 sm:p-10">
            <ul className="space-y-10">
              {FORMATS.map(({ name, min, max, color, text }) => (
                <li key={name}>
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                    <h3 className="text-2xl font-bold">{name}</h3>
                    <p className="text-lg font-semibold tabular-nums">
                      <span className="sr-only">Duration: </span>
                      {min}–{max} minutes
                    </p>
                  </div>
                  <p className="mt-1 text-white/80">{text}</p>
                  {/* solid up to the minimum length, faded up to the maximum */}
                  <div aria-hidden className="relative mt-4 h-4 rounded-full bg-white/10">
                    <div
                      className="absolute inset-y-0 left-0 rounded-full opacity-35"
                      style={{ width: `${(max / AXIS) * 100}%`, background: color }}
                    />
                    <div
                      className="absolute inset-y-0 left-0 rounded-full"
                      style={{ width: `${(min / AXIS) * 100}%`, background: color }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <div aria-hidden className="relative mt-3 h-5 text-sm tabular-nums text-white/60">
              {TICKS.map((t) => (
                <span
                  key={t}
                  className="absolute whitespace-nowrap"
                  style={{
                    left: `${(t / AXIS) * 100}%`,
                    transform: `translateX(-${(t / AXIS) * 100}%)`,
                  }}
                >
                  {t === AXIS ? `${t} min` : t}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="tracks" className="scroll-mt-24">
          <h2 className={H2}>Conference tracks</h2>
          <p className="mt-3 max-w-2xl text-lg text-white/80">
            Choose the track that aligns with your expertise. We welcome innovative
            topics and fresh perspectives within these domains:
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2">
            {TRACKS.map(({ name, about }, i) => (
              <li
                key={name}
                className="liquid flex items-stretch gap-4 rounded-2xl p-5 sm:last:odd:col-span-2"
              >
                <span
                  aria-hidden
                  className="w-1.5 shrink-0 rounded-full"
                  style={{ background: GOOGLE[i % GOOGLE.length] }}
                />
                <div>
                  <h3 className="text-xl font-bold">{name}</h3>
                  <p className="text-white/75">{about}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section id="benefits" className="scroll-mt-24">
          <h2 className={H2}>Speaker benefits</h2>
          <ul className="liquid mt-8 grid divide-y divide-white/15 rounded-[2rem] md:grid-cols-3 md:divide-x md:divide-y-0">
            {BENEFITS.map(({ title, text }) => (
              <li key={title} className="p-6 sm:p-8">
                <h3 className="text-xl font-bold text-[#d8b52c]">{title}</h3>
                <p className="mt-3 leading-relaxed text-white/85">{text}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="flex flex-col items-center gap-4 px-4 pb-10">
        <p className="font-medium text-white/80">GDG DAU</p>
        <SocialLinks />
      </footer>
    </div>
  );
}
