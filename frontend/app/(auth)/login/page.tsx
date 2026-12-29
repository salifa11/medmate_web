import type { Metadata } from "next";
import Link from "next/link";
import AuthHeading from "@/components/auth/AuthHeading";
import { LoginForm } from "@/components/auth/LoginForm";

export const metadata: Metadata = { title: "Sign in | MedMate" };

export default function LoginPage() {
  return (
    <>
      <AuthHeading title="Welcome back" subtitle="Sign in to continue to MedMate" />

      <LoginForm />

      <p className="mt-3 text-center text-xs text-slate-900">
        New here?{" "}
        <Link href="/register" className="font-medium text-[#1677f2] hover:underline">
          Sign up
        </Link>
      </p>

      <div className="mt-4 rounded-xl bg-[#eaeff6] p-3">
        <p className="mb-1 text-xs font-semibold text-slate-950">Demo accounts</p>
        <p className="text-[11px] text-slate-700">User: salifa@medmate.com / password123</p>
        <p className="text-[11px] text-slate-700">Admin: admin@medmate.com / admin123</p>
      </div>
    </>
  );
}