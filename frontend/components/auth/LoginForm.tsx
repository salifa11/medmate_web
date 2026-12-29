"use client";

import "reflect-metadata";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { LoginDto } from "@/lib/dto/login.dto";
import FormField from "./FormField";
import { LockIcon, MailIcon } from "./icons";

const resolver = classValidatorResolver(LoginDto);

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginDto>({ resolver, mode: "onTouched" });

  const onValid = (data: LoginDto) => {
    console.log("Login payload:", { ...data, password: "(hidden)" });
    alert("Ready to send to backend");
  };

  return (
    <form onSubmit={handleSubmit(onValid)} className="space-y-3" noValidate>
      <FormField
        label="Email"
        type="email"
        placeholder="you@example.com"
        autoComplete="email"
        icon={<MailIcon />}
        error={errors.email?.message}
        {...register("email")}
      />
      <FormField
        label="Password"
        type="password"
        placeholder="••••••••"
        autoComplete="current-password"
        icon={<LockIcon />}
        error={errors.password?.message}
        {...register("password")}
      />
      <div className="text-right">
        <Link href="/forget-password" className="text-xs font-medium text-[#1677f2] hover:underline">
          Forgot password?
        </Link>
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="h-10 w-full rounded-xl bg-[#1677f2] text-sm font-semibold text-white shadow-md shadow-blue-500/30 transition hover:bg-[#0f63d6] disabled:opacity-60"
      >
        Sign in
      </button>
    </form>
  );
}