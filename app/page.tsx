import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-apex-black px-6 text-center">
      <div className="max-w-xl">
        <p className="text-sm uppercase tracking-[0.28em] text-trophy">
          Demo route
        </p>
        <h1 className="mt-4 text-4xl font-black text-white">
          World Cup Prediction Survival Challenge
        </h1>
        <Link
          href="/world-cup"
          className="mt-8 inline-flex rounded-full bg-apex-yellow px-6 py-3 text-sm font-black text-black shadow-apex-active"
        >
          Open /world-cup
        </Link>
      </div>
    </main>
  );
}
