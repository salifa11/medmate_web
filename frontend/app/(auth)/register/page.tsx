import type { Metadata } from "next";
import Link from "next/link";
import AuthHeading from "@/components/auth/AuthHeading";
import { RegisterForm } from "@/components/auth/RegisterForm";

export const metadata: Metadata = { title: "Create account | MedMate" };

export default function RegisterPage() {
  return (
    <>
      <AuthHeading title="Create your account" subtitle="Sign up to continue to MedMate" />

      <RegisterForm />

      <p className="mt-5 text-center text-xs text-slate-900">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-[#1677f2] hover:underline">
          Sign in
        </Link>
      </p>
    </>
  );
}