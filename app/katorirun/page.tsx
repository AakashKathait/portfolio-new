import type { Metadata } from "next";
import Link from "next/link";
import Walkthrough from "./Walkthrough";

export const metadata: Metadata = {
  title: "KatoriRun | Food ordering demo by Aakash Kathait",
  description: "Try a sample order in your browser and explore a React Native ordering and delivery project.",
};

// Set this only after verifying the Android application ID and signing certificate.
function apkLink() {
  const value = process.env.KATORIRUN_APK_URL;
  if (!value) return null;
  try {
    const url = new URL(value);
    if (url.origin === "https://expo.dev" && /^\/artifacts\/eas\/[a-zA-Z0-9_-]+\.apk$/.test(url.pathname)
      && !url.username && !url.password && !url.search && !url.hash) return url.href;
  } catch {
    return null;
  }
  return null;
}

export default function KatoriRun() {
  const apk = apkLink();
  return (
    <main className="min-h-screen bg-[#fcf5e8] text-[#322119]">
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <nav className="flex items-center justify-between gap-3 border-b border-[#322119]/15 py-6 text-sm font-semibold">
          <Link href="/#projects" className="underline-offset-4 hover:underline">← Aakash Kathait</Link>
          <a className="underline underline-offset-4" href="#android">Android release</a>
        </nav>
        <section className="grid items-center gap-10 py-10 md:grid-cols-[1.25fr_1fr] md:py-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#a1380c]">Food ordering demo</p>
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
          <div className="max-w-xl">
            <h2 className="font-display text-2xl font-bold">Android preview</h2>
            <p className="mt-2 leading-relaxed text-[#f1d6c2]">
              {apk ? "Install the APK on Android. Use only fictional details in the demo. On iPhone, use the walkthrough above."
                : "The APK isn’t available yet. You can try the walkthrough above on iPhone, Android or desktop."}
            </p>
          </div>
          {apk ? <a href={apk} className="rounded-full bg-[#ffbf76] px-6 py-4 font-bold text-[#322119]">Download Android APK</a>
            : <a href="#walkthrough" className="rounded-full bg-[#ffbf76] px-6 py-4 font-bold text-[#322119]">Try the walkthrough</a>}
        </section>
        <footer className="py-9 text-sm">A project by <Link href="/" className="font-semibold underline">Aakash Kathait</Link></footer>
      </div>
    </main>
  );
}
