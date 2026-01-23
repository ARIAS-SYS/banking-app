"use server";

import prisma from "@/lib/prisma";

type CreateUserParams = {
  clerkId: string;
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  city: string;
  postalCode: string;
  dateOfBirth: string;
  ssn: string;
};

export async function createUserAction(data: CreateUserParams) {
  const {
    clerkId,
    email,
    firstName,
    lastName,
    address,
    city,
    postalCode,
    dateOfBirth,
    ssn,
  } = data;

  // Evitar duplicados
  const existing = await prisma.user.findUnique({
    where: { clerkId },
  });

  if (existing) {
    return existing;
  }

  const user = await prisma.user.create({
    data: {
      clerkId,
      email,
      firstName,
      lastName,
      address,
      city,
      postalCode,
      dateOfBirth,
      ssn,
    },
  });

  return user;
}
