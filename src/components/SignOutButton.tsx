"use client";

import { useClerk } from "@clerk/nextjs";
import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { useState } from "react";

interface SignOutButtonProps {
  redirectTo?: string;
  variant?: "default" | "outline" | "ghost" | "destructive";
}

export function SignOutButton({
  redirectTo = "/sign-in",
  variant = "outline",
}: SignOutButtonProps) {
  const { signOut } = useClerk();
  const [loading, setLoading] = useState(false);

  const handleSignOut = async () => {
    try {
      setLoading(true);

      // 🔥 CLAVE: redirección controlada por TI
      await signOut({
        redirectUrl: redirectTo,
      });
    } catch (error) {
      console.error("Error al cerrar sesión:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Button
      variant={variant}
      onClick={handleSignOut}
      disabled={loading}
      className="flex items-center gap-2"
    >
      <LogOut size={18} />
      {loading ? "Cerrando..." : "Cerrar sesión"}
    </Button>
  );
}
