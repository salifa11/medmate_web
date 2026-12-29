import type { Metadata } from "next";
import Link from "next/link";
import AuthHeading from "@/components/auth/AuthHeading";
import { ForgetPasswordForm } from "@/components/auth/ForgetPasswordForm";

export const metadata: Metadata = { title: "Reset password | MedMate" };

export default function ForgetPasswordPage() {
  return (
    <>
      <AuthHeading
        title="Forgot your password?"
        subtitle="Enter your email and we'll send you a reset link"
      />

      <ForgetPasswordForm />

      <p className="mt-5 text-center text-xs text-slate-900">
        Remembered it?{" "}
        <Link href="/login" className="font-medium text-[#1677f2] hover:underline">
          Back to sign in
        </Link>
      </p>
    </>
  );
}