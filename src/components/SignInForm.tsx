"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { LoginFormData, loginFormSchema } from "@/lib/utils";

import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useSignIn } from "@clerk/nextjs";
import { CustomInput } from "./CustomInput";
import { toast } from "sonner";

export const SignInForm = () => {
  const { isLoaded, signIn, setActive } = useSignIn();

  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  // 1. Define your form.
  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginFormSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  // 2. Define a submit handler.
  const onSubmit = async (data: LoginFormData) => {
    if (!isLoaded) return;

    setIsLoading(true);

    try {
      const result = await signIn.create({
        identifier: data.email, // AHORA ES EMAIL
        password: data.password,
      });

      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });
        router.push("/");
      }
    } catch (err: any) {
      console.error("Error login:", err);
      toast.error(err.errors?.[0]?.message || "Credenciales incorrectas");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="flex min-h-screen w-full max-w-105 flex-col justify-center gap-5 py-10 md:gap-8">
      <header className="flex flex-col gap-5 md:gap-8">
        <Link href="/" className="cursor-pointer flex items-center gap-1">
          <Image
            src="/icons/logo.svg"
            width={34}
            height={34}
            alt="Horizon logo"
          />
          <h1 className="text-26 font-ibm-plex-serif font-bold text-black-1">
            Horizon
          </h1>
        </Link>

        <div className="flex flex-col gap-1 md:gap-3">
          <h1 className="text-24 lg:text-36 font-semibold text-gray-900">
            Sign In
            <p className="text-16 font-normal text-gray-600">
              Please enter your details
            </p>
          </h1>
        </div>
      </header>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <CustomInput
          control={form.control}
          name="email"
          label="Email"
          placeholder="Enter your email"
        />

        <CustomInput
          control={form.control}
          name="password"
          label="Password"
          placeholder="Enter your password"
        />

        <div className="flex flex-col gap-4">
          <Button
            type="submit"
            disabled={isLoading}
            className="text-16 rounded-lg border  bg-bank-gradient hover:bg-bank-gradient/90 font-semibold text-white shadow-form border-bank-gradient"
          >
            {isLoading ? (
              <>
                <Loader2 size={20} className="animate-spin" /> &nbsp; Loading...
              </>
            ) : (
              "Sign In"
            )}
          </Button>
        </div>
      </form>
      <footer className="flex justify-center gap-1">
        <p className="text-14 font-normal text-gray-600">
          Don't have an account?
        </p>
        <Link
          href={"/sign-up"}
          className="text-14 cursor-pointer font-medium text-bank-gradient"
        >
          Sign up
        </Link>
      </footer>
    </section>
  );
};
