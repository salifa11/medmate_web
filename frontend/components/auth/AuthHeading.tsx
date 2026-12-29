import Image from "next/image";

type AuthHeadingProps = { title: string; subtitle: string };

export default function AuthHeading({ title, subtitle }: AuthHeadingProps) {
  return (
    <div className="mb-5 text-center">
      <Image
        src="/logo.png"
        alt="MedMate logo"
        width={48}
        height={48}
        className="mx-auto mb-3 h-12 w-12 object-contain"
      />
      <h1 className="text-2xl font-bold text-slate-950">{title}</h1>
      <p className="mt-1 text-sm text-slate-600">{subtitle}</p>
    </div>
  );
}