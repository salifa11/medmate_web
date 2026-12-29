import Image from "next/image";
import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="relative flex min-h-dvh flex-col bg-white lg:h-dvh lg:overflow-hidden">
      {/* Brand, top-left */}
      <header className="flex items-center gap-3 px-6 pt-4 sm:px-10">
        <Image
          src="/logo.png"
          alt="MedMate logo"
          width={44}
          height={44}
          priority
          className="h-11 w-11 object-contain"
        />
        <div>
          <p className="text-2xl font-bold leading-none text-slate-950">MedMate</p>
          <p className="mt-0.5 text-xs text-slate-700">
            Your health, organized in one calm place.
          </p>
        </div>
      </header>

      <div className="grid min-h-0 flex-1 lg:grid-cols-2">
        {/* Illustration scales to the available height (desktop only) */}
        <div className="relative hidden min-h-0 lg:block">
          <Image
            src="/auth-illustration.png"
            alt=""
            fill
            priority
            sizes="50vw"
            className="object-contain object-left-bottom"
          />
        </div>

        {/* Form card: login / register / forget-password */}
        <main className="flex min-h-0 items-center justify-center px-6 py-4">
          <div className="w-full max-w-sm rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_20px_50px_-20px_rgba(22,119,242,0.35)]">
            {children}
          </div>
        </main>
      </div>

      <p className="px-6 pb-3 text-center text-xs text-slate-700 lg:absolute lg:bottom-3 lg:right-10 lg:p-0">
        © 2026 MedMate
      </p>
    </div>
  );
}