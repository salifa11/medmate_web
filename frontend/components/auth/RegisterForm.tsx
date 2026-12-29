"use client";

import "reflect-metadata";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { RegisterDto } from "@/lib/dto/register.dto";
import FormField from "./FormField";
import { LockIcon, MailIcon } from "./icons";

const resolver = classValidatorResolver(RegisterDto);

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RegisterDto>({ resolver, mode: "onTouched" });

  const onValid = (data: RegisterDto) => {
    console.log("Register payload:", { ...data, password: "(hidden)" });
    alert("Ready to send to backend");
    reset();
  };

  return (
    <form onSubmit={handleSubmit(onValid)} className="space-y-3" noValidate>
      <FormField
        label="Full Name"
        autoComplete="name"
        error={errors.fullName?.message}
        {...register("fullName")}
      />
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
        autoComplete="new-password"
        icon={<LockIcon />}
        error={errors.password?.message}
        {...register("password")}
      />
      <button
        type="submit"
        disabled={isSubmitting}
        className="mt-1 h-10 w-full rounded-xl bg-[#1677f2] text-sm font-semibold text-white shadow-md shadow-blue-500/30 transition hover:bg-[#0f63d6] disabled:opacity-60"
      >
        Sign Up
      </button>
    </form>
  );
}