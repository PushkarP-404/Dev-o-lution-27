import Image from "next/image";
import { Countdown } from "@/components/Countdown";
import { CursorGlow } from "@/components/CursorGlow";
import { EvolveWord } from "@/components/EvolveWord";
import { SocialLinks } from "@/components/SocialLinks";

export default function Home() {
  return (
    <div className="aurora grain relative flex h-dvh flex-col overflow-hidden text-white">
      <CursorGlow />
      <main className="relative z-10 flex flex-1 flex-col items-center justify-evenly px-4 py-4 text-center">
        <div className="flex w-full max-w-5xl items-center gap-4">
          <span className="h-0.5 flex-1 rounded-full bg-gradient-to-r from-transparent to-blue-500" />
          <p className="text-sm font-semibold tracking-wide text-blue-400 sm:text-lg">
            GDG DAU PRESENTS
          </p>
          <span className="h-0.5 flex-1 rounded-full bg-gradient-to-l from-transparent to-blue-500" />
        </div>

        <h1 className="float flex w-full max-w-4xl justify-center">
          <span className="sr-only">Dev-o-lution</span>
          <Image
            src="/dev_logo_cropped.png"
            alt=""
            width={1875}
            height={320}
            preload
            className="h-auto max-h-[16dvh] w-auto max-w-full invert drop-shadow-[0_0_30px_rgba(80,140,255,0.35)]"
          />
        </h1>

        <p className="text-4xl font-extrabold tracking-wider text-[#d8b52c] sm:text-6xl">
          2027
        </p>

        <span className="glass rounded-full px-8 py-2 text-xl font-bold uppercase tracking-[0.3em] sm:px-12 sm:py-3 sm:text-3xl">
          Coming Soon
        </span>

        <Countdown />

        <EvolveWord />

        <button
          type="button"
          disabled
          className="glass cursor-not-allowed rounded-full px-7 py-2 text-base font-medium text-white/90 sm:text-lg"
        >
          Registration Opening Soon
        </button>

        <SocialLinks />
      </main>
    </div>
  );
}
