import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import Walkthrough from "./Walkthrough";
import KatoriScreens from "@/components/KatoriScreens";

export const metadata: Metadata = {
  icons: { icon: "/katorirun-icon.png" },
  title: "KatoriRun | Food ordering demo by Aakash Kathait",
  description: "Try a sample order in your browser and explore a React Native ordering and delivery project.",
};

function androidRelease() {
  try {
    const raw = readFileSync(join(process.cwd(), "public", "katorirun-release.json"), "utf8");
    const release = JSON.parse(raw) as { url: string; version: string; sha256: string; size: number } | null;
    if (!release || !/^[a-f0-9]{64}$/.test(release.sha256) || !/^\d+\.\d+\.\d+$/.test(release.version)) return null;
    const url = new URL(release.url);
    const path = `/android/KatoriRun-${release.version}-${release.sha256.slice(0, 16)}.apk`;
    if (url.protocol !== "https:" || !/^[a-z0-9-]+\.public\.blob\.vercel-storage\.com$/.test(url.hostname)
        || url.pathname !== path || url.port || url.username || url.password || url.hash
        || (url.search && url.search !== "?download=1") || !(release.size > 0)) return null;
    return release;
  } catch {
    return null;
  }
}

export default function KatoriRun() {
  const apk = androidRelease();
  return (
    <main className="min-h-screen bg-[#fcf5e8] text-[#322119]">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <nav className="flex items-center justify-between gap-3 border-b border-[#322119]/15 py-6 text-sm font-semibold">
          <Link href="/#projects" className="underline-offset-4 hover:underline">← Aakash Kathait</Link>
          <a className="underline underline-offset-4" href="#android">{apk ? "Get the APK ↓" : "Android release"}</a>
        </nav>
        <section className="grid items-center gap-10 py-10 md:grid-cols-[1.25fr_1fr] md:py-16">
          <div>
            <div className="flex items-center gap-3">
              <Image src="/katorirun-icon.png" alt="" width={44} height={44} unoptimized className="rounded-xl" />
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#a1380c]">Food ordering demo</p>
            </div>
            <h1 className="mt-3 font-display text-[clamp(3rem,8vw,6.2rem)] font-extrabold leading-none tracking-[-0.06em]">KatoriRun</h1>
            <p className="mt-5 max-w-lg text-xl font-semibold leading-snug sm:text-2xl">
              Follow an order from a customer’s cart to the kitchen and out for delivery.
            </p>
            <p className="mt-4 max-w-lg leading-relaxed">
              I built a React Native app for customers and drivers, a Next.js dashboard for staff and a shared FastAPI backend. Try the browser walkthrough to see how the three roles work together.
            </p>
            <p className="mt-5 max-w-lg text-sm text-[#725749]">
              This is a fictional store. The walkthrough runs on your device. No account, payment or delivery address needed.
            </p>
          </div>
          <Walkthrough />
        </section>
        <section id="android" className="flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-[#322119] p-7 text-[#fff7eb] sm:p-10">
          <div className="w-full min-w-0 max-w-xl">
            <h2 className="font-display text-2xl font-bold">Android preview</h2>
            <p className="mt-2 leading-relaxed text-[#f1d6c2]">
              {apk ? "Browse the menu, try pickup or delivery and track a sample order offline. No login or payment required. On iPhone, use the walkthrough above."
                : "The APK isn’t available yet. You can try the walkthrough above on iPhone, Android or desktop."}
            </p>
            {apk && (
              <div className="mt-4 min-w-0 text-sm text-[#ffdaa5]">
                <p>Android · v{apk.version} · {(apk.size / 1000000).toFixed(1)} MB</p>
                <details className="mt-2">
                  <summary className="cursor-pointer">Verify the download</summary>
                  <p className="mt-2 break-all">Package · com.aakashkathait.katorirun</p>
                  <p className="mt-1">SHA-256</p>
                  <code className="block break-all text-xs leading-5">{apk.sha256}</code>
                </details>
              </div>
            )}
          </div>
          {apk ? <a href={apk.url} className="rounded-full bg-[#ffbf76] px-5 py-4 text-center font-bold text-[#322119]">Download Android APK</a>
            : <a href="#walkthrough" className="rounded-full bg-[#ffbf76] px-5 py-4 text-center font-bold text-[#322119]">Try the walkthrough</a>}
        </section>
        <section aria-labelledby="app-screens" className="mt-12 border-b border-[#322119]/15 pb-8">
          <h2 id="app-screens" className="mb-4 font-display text-3xl font-bold tracking-tight">Inside KatoriRun</h2>
          <KatoriScreens />
        </section>
        <footer className="py-9 text-sm">A project by <Link href="/" className="font-semibold underline">Aakash Kathait</Link></footer>
      </div>
    </main>
  );
}
