import { Sidebar } from "@/components/Sidebar";
import { SignOutButton } from "@/components/SignOutButton";
import { IUser } from "@/types";
import Image from "next/image";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const loggedIn: IUser = {
    address1: "Av. Siempre Viva 123",
    city: "La Paz",
    dateOfBirth: "1998-05-12",
    dwollaCustomerId: "dwolla_demo_123",
    dwollaCustomerUrl: "https://api.dwolla.com/customers/demo",
    email: "demo@bankapp.com",
    firstName: "Juan",
    id: "clerk_test_user_123",
    lastName: "Perez",
    name: "Juan Perez",
    postalCode: "0000",
    ssn: "123-45-6789",
    state: "LP",
    userId: "clerk_test_user_123",
  };

  return (
    <main className="flex h-screen w-full font-inter">
      <Sidebar user={loggedIn} />
      <div className="flex size-full flex-col">
        <div className="root-layout shadow-credit-card">
          <Image src="/icons/logo.svg" width={30} height={30} alt="logo" />
          {/* <div>
            <MobileNav user={loggedIn} />
          </div> */}
          <SignOutButton />
        </div>
        {children}
      </div>
    </main>
  );
}
