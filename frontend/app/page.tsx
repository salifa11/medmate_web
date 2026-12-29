import Image from "next/image";
import Link from "next/link";
import FeatureIcon from "@/components/landing/FeatureIcon";
import LandingNavbar from "@/components/landing/LandingNavbar";
import { features, steps } from "@/lib/landing-data";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white text-slate-900">
      <LandingNavbar />

      <main>
        <section className="mx-auto grid max-w-[1440px] items-center gap-10 px-6 py-12 lg:px-12 lg:grid-cols-[1fr_1.35fr] lg:py-16">
          <div>
            <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
              Keep your medicines, visits and reports in one place
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-600">
              MedMate reminds you when a dose is due, shows your next appointment
              and saves your lab reports where you can find them.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                href="/register"
                className="rounded-lg bg-[#1d5fd1] px-6 py-3 font-semibold text-white hover:bg-[#174ca8]"
              >
                Create free account
              </Link>
              <Link href="/login" className="font-semibold text-[#1d5fd1] hover:underline">
                Sign in
              </Link>
            </div>

          </div>

          {/* The frame trims the white margins built into landing.png */}
          <div className="relative aspect-[1459/986] w-full overflow-hidden">
            <Image
              src="/landing.png"
              alt="A patient talking with a doctor while a nurse stands beside her"
              width={1920}
              height={1232}
              sizes="(min-width: 1024px) 820px, 132vw"
              priority
              className="absolute bottom-0 left-[-15.8%] h-auto w-[131.6%] max-w-none"
            />
          </div>
        </section>

        <section id="features" className="scroll-mt-20 border-t border-slate-200">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-16">
            <h2 className="text-3xl font-bold">What you can do</h2>
            <div className="mt-10 grid gap-x-16 gap-y-10 md:grid-cols-2">
              {features.map((f) => (
                <div key={f.title} className="flex gap-4">
                  <span className="mt-0.5 text-[#1d5fd1]">
                    <FeatureIcon name={f.icon} />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold">{f.title}</h3>
                    <p className="mt-1 max-w-sm leading-relaxed text-slate-600">{f.text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="scroll-mt-20 border-t border-slate-200">
          <div className="mx-auto max-w-[1440px] px-6 lg:px-12 py-16">
            <h2 className="text-3xl font-bold">How it works</h2>
            <ol className="mt-10 grid gap-10 md:grid-cols-3">
              {steps.map((s, i) => (
                <li key={s.title} className="border-t-2 border-[#1d5fd1] pt-4">
                  <h3 className="text-lg font-semibold">
                    {i + 1}. {s.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-slate-600">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-[#1d5fd1] text-white">
          <div className="mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-6 px-6 lg:px-12 py-12">
            <h2 className="text-2xl font-bold">Start with your first medicine reminder.</h2>
            <Link
              href="/register"
              className="rounded-lg bg-white px-6 py-3 font-semibold text-[#1d5fd1] hover:bg-slate-100"
            >
              Create free account
            </Link>
          </div>
        </section>
      </main>

      <footer className="mx-auto max-w-[1440px] px-6 lg:px-12 py-8 text-sm text-slate-600">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="" width={24} height={24} className="h-6 w-6 object-contain" />
            <span>© 2026 MedMate</span>
          </div>
          <nav className="flex flex-wrap gap-5">
            <Link href="/login" className="hover:underline">Sign in</Link>
            <Link href="/register" className="hover:underline">Register</Link>
            <Link href="/forget-password" className="hover:underline">Reset password</Link>
            
          </nav>
        </div>
        <p className="mt-4 text-xs">
          MedMate AI offers general information, not a diagnosis. For medical advice, contact your healthcare provider.
        </p>
      </footer>
    </div>
  );
}