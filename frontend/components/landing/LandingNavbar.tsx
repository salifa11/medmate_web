import Image from "next/image";
import Link from "next/link";

const links = [
  { href: "#features", label: "Features" },
  { href: "#how-it-works", label: "How it works" },
];

export default function LandingNavbar() {
  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 lg:px-12 py-3">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.png" alt="" width={36} height={36} priority className="h-9 w-9 object-contain" />
          <span className="text-xl font-bold text-slate-900">MedMate</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-slate-600 hover:text-[#1d5fd1]">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 text-sm font-semibold">
          <Link href="/login" className="text-slate-700 hover:text-[#1d5fd1]">
            Sign in
          </Link>
          <Link href="/register" className="rounded-lg bg-[#1d5fd1] px-4 py-2 text-white hover:bg-[#174ca8]">
            Get started
          </Link>
        </div>
      </div>
    </header>
  );
}