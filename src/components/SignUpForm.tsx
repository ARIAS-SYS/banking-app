"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useState } from "react";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
// import {
//   Form,
//   FormControl,
//   FormDescription,
//   FormField,
//   FormItem,
//   FormLabel,
//   FormMessage,
// } from "@/components/ui/form"
// import { Input } from "@/components/ui/input"
// import CustomInput from './CustomInput';
import { RegisterFormData, registerFormSchema } from "@/lib/utils";

import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import {
  InputGroup,
  InputGroupAddon,
  InputGroupText,
  InputGroupTextarea,
} from "@/components/ui/input-group";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { CustomInput } from "./CustomInput";
import { useSignUp } from "@clerk/nextjs";
import { createUserAction } from "@/actions/user.actions";
import { toast } from "sonner";
// import { getLoggedInUser, signIn, signUp } from '@/lib/actions/user.actions';
// import PlaidLink from './PlaidLink';

export const SignUpForm = () => {
  const { isLoaded, signUp, setActive } = useSignUp();

  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  // 1. Define your form.
  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      email: "",
      password: "",
      address: "",
      city: "",
      postalCode: "",
      dateOfBirth: "",
      ssn: "",
      firstName: "",
      lastName: "",
    },
  });

  // 2. Define a submit handler.
  const onSubmit = async (data: RegisterFormData) => {
    if (!isLoaded) return;

    setIsLoading(true);

    try {
      // 1️⃣ Crear usuario en Clerk
      const result = await signUp.create({
        emailAddress: data.email,
        password: data.password,
      });

      // 2️⃣ Activar sesión
      await setActive({ session: result.createdSessionId });

      // 3️⃣ Crear usuario en Prisma vía Server Action (DIRECTO)
      await createUserAction({
        clerkId: result.createdUserId!,
        email: data.email,
        firstName: data.firstName,
        lastName: data.lastName,
        address: data.address,
        city: data.city,
        postalCode: data.postalCode,
        dateOfBirth: data.dateOfBirth,
        ssn: data.ssn,
      });

      // 4️⃣ Redirect final
      router.push("/");
    } catch (error: any) {
      console.error("Error en registro:", error);

      toast.error(error.errors?.[0]?.message || "Credenciales incorrectas");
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
            Sign Up
            <p className="text-16 font-normal text-gray-600">
              Please enter your details
            </p>
          </h1>
        </div>
      </header>

      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <div className="flex gap-4">
          <CustomInput
            control={form.control}
            name="firstName"
            label="First Name"
            placeholder="Enter your first name"
          />
          <CustomInput
            control={form.control}
            name="lastName"
            label="Last Name"
            placeholder="Enter your first name"
          />
        </div>
        <CustomInput
          control={form.control}
          name="address"
          label="Address"
          placeholder="Enter your specific address"
        />
        <div className="flex gap-4">
          <CustomInput
            control={form.control}
            name="city"
            label="State"
            placeholder="Example: NY"
          />
          <CustomInput
            control={form.control}
            name="postalCode"
            label="Postal Code"
            placeholder="Example: 11101"
          />
        </div>
        <div className="flex gap-4">
          <CustomInput
            control={form.control}
            name="dateOfBirth"
            label="Date of Birth"
            placeholder="YYYY-MM-DD"
          />
          <CustomInput
            control={form.control}
            name="ssn"
            label="SSN"
            placeholder="Example: 1234"
          />
        </div>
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
              "Sign Up"
            )}
          </Button>
        </div>
      </form>
      <footer className="flex justify-center gap-1">
        <p className="text-14 font-normal text-gray-600">
          Already have an account?
        </p>
        <Link
          href={"/sign-in"}
          className="text-14 cursor-pointer font-medium text-bank-gradient"
        >
          Sign in
        </Link>
      </footer>
    </section>
  );
};
