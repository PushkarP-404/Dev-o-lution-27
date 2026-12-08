import Image from "next/image";

export default function Home() {
  return (
    <div className="aurora grain relative flex min-h-screen flex-1 flex-col overflow-hidden text-white">
      <main className="relative z-10 flex flex-1 flex-col items-center justify-center px-4 py-16 text-center">
        <div className="flex w-full max-w-5xl items-center gap-4">
          <span className="h-0.5 flex-1 rounded-full bg-gradient-to-r from-transparent to-blue-500" />
          <p className="text-sm font-semibold tracking-wide text-blue-400 sm:text-lg">
            GDG DAU PRESENTS
          </p>
          <span className="h-0.5 flex-1 rounded-full bg-gradient-to-l from-transparent to-blue-500" />
        </div>

        <h1 className="float mt-10 w-full max-w-4xl">
          <span className="sr-only">Dev-o-lution</span>
          <Image
            src="/dev_logo_cropped.png"
            alt=""
            width={1875}
            height={320}
            preload
            className="h-auto w-full invert drop-shadow-[0_0_30px_rgba(80,140,255,0.35)]"
          />
        </h1>

        <p className="mt-8 text-5xl font-extrabold tracking-wider text-[#d8b52c] sm:text-7xl">
          2027
        </p>

        <span className="glass mt-10 rounded-full px-8 py-3 text-2xl font-bold uppercase tracking-[0.3em] sm:px-12 sm:py-4 sm:text-4xl">
          Coming Soon
        </span>

        <button
          type="button"
          disabled
          className="glass mt-8 cursor-not-allowed rounded-full px-7 py-2.5 text-lg font-medium text-white/90"
        >
          Registration Opening Soon
        </button>
      </main>
    </div>
  );
}
