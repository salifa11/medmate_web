"use client";

import "reflect-metadata";
import { useForm } from "react-hook-form";
import { classValidatorResolver } from "@hookform/resolvers/class-validator";
import { ForgetPasswordDto } from "@/lib/dto/forget-password.dto";
import FormField from "./FormField";
import { MailIcon } from "./icons";

const resolver = classValidatorResolver(ForgetPasswordDto);

export function ForgetPasswordForm() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ForgetPasswordDto>({ resolver, mode: "onTouched" });

  const onValid = (data: ForgetPasswordDto) => {
    console.log("Forget password payload:", data);
    alert("Ready to send to backend");
    reset();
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
      <button
        type="submit"
        disabled={isSubmitting}
        className="h-10 w-full rounded-xl bg-[#1677f2] text-sm font-semibold text-white shadow-md shadow-blue-500/30 transition hover:bg-[#0f63d6] disabled:opacity-60"
      >
        Send reset link
      </button>
    </form>
  );
}